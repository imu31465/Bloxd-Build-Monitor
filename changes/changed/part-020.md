# Changed — Bundle Modifications Report (Part 020 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `20 / 79` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (486 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 100. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L670-L671` → after: `L1187-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1187-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1187-L1189) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L670-L671)

```diff
-       get stencilState() {
-         return this._stencilState
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.radius = this.radius, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
```

#### 101. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L673-L674` → after: `L1191-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1191-L1192) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L673-L674)

```diff
-       get stencilStateComposer() {
-         return this._stencilStateComposer
+       parse(UU) {
+         this.radius = UU.radius, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
```

#### 102. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L676-L681` → after: `L1194-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1194-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1194-L1230) · [Before (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L676-L681)

```diff
-       _getGlobalDefines(rr) {
-         if (rr) return this.isNDCHalfZRange ? rr.IS_NDC_HALF_ZRANGE = "" : delete rr.IS_NDC_HALF_ZRANGE, this.GKr ? rr.USE_REVERSE_DEPTHBUFFER = "" : delete rr.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? rr.USE_EXACT_SRGB_CONVERSIONS = "" : delete rr.USE_EXACT_SR … [truncated]
-         {
-           let rr = "";
-           return this.isNDCHalfZRange && (rr += "#define IS_NDC_HALF_ZRANGE"), this.GKr && (rr && (rr += "\n"), rr += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (rr && (rr += "\n"), rr += "#define USE_EXACT_SRGB_CONVERSIONS"), rr
-         }
+     }
+     class CU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = UU, this.radiusRange = oU, this.directionRandomizer = yU
+       }
+       startDirectionFunction(UU, oU, yU, qU) {
+         const RU = yU.position.subtract(UU.getTranslation()).normalize(),
+           VU = (0, PU.RandomRange)(0, this.directionRandomizer),
+           kU = (0, PU.RandomRange)(0, this.directionRandomizer),
+           MU = (0, PU.RandomRange)(0, this.directionRandomizer);
+         RU.x += VU, RU.y += kU, RU.z += MU, RU.normalize(), qU ? oU.Av(RU) : DU.q.TransformNormalFromFloatsToRef(RU.x, RU.y, RU.z, UU, oU)
+       }
+       startPositionFunction(UU, oU, yU, qU) {
+ ... (21 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L683-L685` → after: `L1232-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1232-L1233) · [Before (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L683-L685)

```diff
-       _rebuildInternalTextures() {
-         const rr = this._internalTexturesCache.slice();
-         for (const Lr of rr) Lr._rebuild()
+       getClassName() {
+         return "SphereParticleEmitter"
```

#### 104. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L687-L689` → after: `L1235-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1235-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1235-L1237) · [Before (L687-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L687-L689)

```diff
-       _rebuildRenderTargetWrappers() {
-         const rr = this._renderTargetWrapperCache.slice();
-         for (const Lr of rr) Lr.textures?.some((rr => 15 === rr.source)) || Lr._rebuild()
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.radius = this.radius, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
```

#### 105. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L691-L696` → after: `L1239-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1239-L1240) · [Before (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L691-L696)

```diff
-       _rebuildEffects() {
-         for (const rr in this._compiledEffects) {
-           const Lr = this._compiledEffects[rr];
-           Lr._pipelineContext = null, Lr._prepareEffect()
-         }
-         sr.b.ResetCache()
+       parse(UU) {
+         this.radius = UU.radius, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
```

#### 106. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L698-L699` → after: `L1242-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1242-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1242-L1248) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L698-L699)

```diff
-       _rebuildGraphicsResources() {
-         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
+     }
+     class wU extends CU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new DU.q(0, 1, 0),
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new DU.q(0, 1, 0);
+         super(UU), this.direction1 = oU, this.direction2 = yU
```

#### 107. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L701-L702` → after: `L1250-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1250-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1250-L1254) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L701-L702)

```diff
-       _flagContextRestored() {
-         Cr.b.Warn(this.name + " context successfully restored."), this.VB.notifyObservers(this), this._contextWasLost = !1
+       startDirectionFunction(UU, oU, yU, qU) {
+         const RU = (0, PU.RandomRange)(this.direction1.x, this.direction2.x),
+           VU = (0, PU.RandomRange)(this.direction1.y, this.direction2.y),
+           kU = (0, PU.RandomRange)(this.direction1.z, this.direction2.z);
+         qU ? oU.KqU(RU, VU, kU) : DU.q.TransformNormalFromFloatsToRef(RU, VU, kU, UU, oU)
```

#### 108. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L704-L712` → after: `L1256-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1256-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1256-L1258) · [Before (L704-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L704-L712)

```diff
-       _restoreEngineAfterContextLost(rr) {
-         setTimeout((() => {
-           this._clearEmptyResources();
-           const Lr = this._depthCullingState.depthTest,
-             tr = this._depthCullingState.depthFunc,
-             pr = this._depthCullingState.depthMask,
-             sr = this._stencilState.stencilTest;
-           rr(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Lr, this._depthCullingState.depthFunc = tr, this._depthCullingState.depthMask = pr, this._stencilState.stencilTest = sr, this._flagContextRestored()
-         }), 0)
+       clone() {
+         const UU = new wU(this.radius, this.direction1, this.direction2);
+         return hU.e.DeepCopy(this, UU), UU
```

#### 109. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L714-L715` → after: `L1260-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1260-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1260-L1261) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L714-L715)

```diff
-       get fn() {
-         return this._isDisposed
+       applyToShader(UU) {
+         UU.setFloat("radius", this.radius), UU.setFloat("radiusRange", this.radiusRange), UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
```

#### 110. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L717-L718` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1263-L1264) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L717-L718)

```diff
-       get snapshotRendering() {
-         return !1
+       buildUniformLayout(UU) {
+         UU.addUniform("radius", 1), UU.addUniform("radiusRange", 1), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
```

#### 111. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L720-L722` → after: `L1266-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1266-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1266-L1267) · [Before (L720-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L720-L722)

```diff
-       set snapshotRendering(rr) {}
-       get snapshotRenderingMode() {
-         return 0
+       getEffectDefines() {
+         return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
```

#### 112. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L726-L732` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1270) · [Before (L726-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L726-L732)

```diff
-         return "AbstractEngine"
-       }
-       get emptyTexture() {
-         return this._emptyTexture || (this._emptyTexture = this.createRawTexture(new Uint8Array(4), 1, 1, 5, !1, !1, 1)), this._emptyTexture
-       }
-       get emptyTexture3D() {
-         return this._emptyTexture3D || (this._emptyTexture3D = this.createRawTexture3D(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture3D
+         return "SphereDirectedParticleEmitter"
```

#### 113. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L734-L735` → after: `L1272-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1272-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1272-L1274) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L734-L735)

```diff
-       get emptyTexture2DArray() {
-         return this._emptyTexture2DArray || (this._emptyTexture2DArray = this.createRawTexture2DArray(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture2DArray
+       serialize() {
+         const UU = super.serialize();
+         return UU.direction1 = this.direction1.LVU(), UU.direction2 = this.direction2.LVU(), UU
```

#### 114. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L737-L743` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1276-L1277) · [Before (L737-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L737-L743)

```diff
-       get emptyCubeTexture() {
-         if (!this._emptyCubeTexture) {
-           const rr = new Uint8Array(4),
-             Lr = [rr, rr, rr, rr, rr, rr];
-           this._emptyCubeTexture = this.createRawCubeTexture(Lr, 1, 5, 0, !1, !1, 1)
-         }
-         return this._emptyCubeTexture
+       parse(UU) {
+         super.parse(UU), DU.q.FromArrayToRef(UU.direction1, 0, this.direction1), DU.q.FromArrayToRef(UU.direction2, 0, this.direction2)
```

#### 115. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L745-L746` → after: `L1279-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1279-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1279-L1283) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L745-L746)

```diff
-       set framebufferDimensionsObject(rr) {
-         this._framebufferDimensionsObject = rr
+     }
+     var KU = yU(41669);
+     class FU {
+       get radius() {
+         return this._radius
```

#### 116. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L748-L749` → after: `L1285-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1285-L1286) · [Before (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L748-L749)

```diff
-       get activeRenderLoops() {
-         return this._activeRenderLoops
+       set radius(UU) {
+         this._radius = UU, this._buildHeight()
```

#### 117. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L751-L754` → after: `L1288-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1288-L1289) · [Before (L751-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L751-L754)

```diff
-       stopRenderLoop(rr) {
-         if (!rr) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const Lr = this._activeRenderLoops.indexOf(rr);
-         Lr >= 0 && (this._activeRenderLoops.splice(Lr, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       get angle() {
+         return this._angle
```

#### 118. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L756-L774` → after: `L1291-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1291-L1292) · [Before (L756-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L756-L774)

```diff
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
-             this._frameHandler = 0;
-             const {
-               cancelAnimationFrame: rr
-             } = this.customAnimationFrameRequester;
-             rr && rr(this.customAnimationFrameRequester.La), delete this.customAnimationFrameRequester.La
-           }
-         } else if (0 !== this._frameHandler) {
-           const rr = this._frameHandler;
-           if (this._frameHandler = 0, (0, ar.n)()) {
-             const {
-               cancelAnimationFrame: Lr
-             } = this.getHostWindow() || window;
-             if ("function" === typeof Lr) return Lr(rr)
- ... (3 more removed lines; see GitHub link above)
+       set angle(UU) {
+         this._angle = UU, this._buildHeight()
```

#### 119. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L776-L777` → after: `L1294-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1294-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1294-L1295) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L776-L777)

```diff
-       EY() {
-         this.onBeginFrameObservable.notifyObservers(this)
+       _buildHeight() {
+         0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
```

#### 120. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L779-L780` → after: `L1297-L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1297-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1297-L1301) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L779-L780)

```diff
-       TN() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.directionRandomizer = yU, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = oU, this.radius = UU
```

#### 121. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L782-L783` → after: `L1303-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1303-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1303-L1308) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L782-L783)

```diff
-       get maxFPS() {
-         return this._maxFPS
+       startDirectionFunction(UU, oU, yU, qU) {
+         const RU = yU.position.subtract(UU.getTranslation()).normalize(),
+           VU = (0, PU.RandomRange)(0, this.directionRandomizer),
+           kU = (0, PU.RandomRange)(0, this.directionRandomizer),
+           MU = (0, PU.RandomRange)(0, this.directionRandomizer);
+         RU.x += VU, RU.y += kU, RU.z += MU, RU.normalize(), qU ? oU.Av(RU) : DU.q.TransformNormalFromFloatsToRef(RU.x, RU.y, RU.z, UU, oU)
```

#### 122. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L785-L786` → after: `L1310-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1310-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1310-L1320) · [Before (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L785-L786)

```diff
-       set maxFPS(rr) {
-         this._maxFPS = rr, void 0 !== rr && (this._minFrameTime = rr <= 0 ? Number.MAX_VALUE : 1e3 / rr)
+       startPositionFunction(UU, oU, yU, qU) {
+         const RU = (0, PU.RandomRange)(0, 2 * Math.PI);
+         let VU;
+         this.emitFromSpawnPointOnly ? VU = 1e-4 : (VU = (0, PU.RandomRange)(0, this.heightRange), VU = 1 - VU * VU);
+         let kU = this._radius - (0, PU.RandomRange)(0, this._radius * this.radiusRange);
+         kU *= VU;
+         const MU = kU * Math.sin(RU),
+           ZU = kU * Math.cos(RU),
+           nU = VU * this._height;
+         if (qU) return oU.x = MU, oU.y = nU, void(oU.z = ZU);
+         DU.q.TransformCoordinatesFromFloatsToRef(MU, nU, ZU, UU, oU)
```

#### 123. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L788-L791` → after: `L1322-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1322-L1324) · [Before (L788-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L788-L791)

```diff
-       _isOverFrameTime(rr) {
-         if (!rr || void 0 === this._maxFPS) return !1;
-         const Lr = rr - this._lastFrameTime;
-         return this._lastFrameTime = rr, this._renderAccumulator += Lr, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
+       clone() {
+         const UU = new FU(this._radius, this._angle, this.directionRandomizer);
+         return hU.e.DeepCopy(this, UU), UU
```

#### 124. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L793-L797` → after: `L1326-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1326-L1327) · [Before (L793-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L793-L797)

```diff
-       _processFrame(rr) {
-         if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(rr)) {
-           let rr = !0;
-           (this.fn || !this.renderEvenInBackground && this._windowIsBackground) && (rr = !1), rr && (this.EY(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.TN())
-         }
+       applyToShader(UU) {
+         UU.setFloat2("radius", this._radius, this.radiusRange), UU.setFloat("coneAngle", this._angle), UU.setFloat2("height", this._height, this.heightRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
```

#### 125. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L799-L800` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1329-L1330) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L799-L800)

```diff
-       _renderLoop(rr) {
-         this._processFrame(rr), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       buildUniformLayout(UU) {
+         UU.addUniform("radius", 2), UU.addUniform("coneAngle", 1), UU.addUniform("height", 2), UU.addUniform("directionRandomizer", 1)
```

#### 126. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L802-L805` → after: `L1332-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1332-L1334) · [Before (L802-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L802-L805)

```diff
-       _renderFrame() {
-         for (let rr = 0; rr < this._activeRenderLoops.length; rr++) {
-           (0, this._activeRenderLoops[rr])()
-         }
+       getEffectDefines() {
+         let UU = "#define CONEEMITTER";
+         return this.emitFromSpawnPointOnly && (UU += "\n#define CONEEMITTERSPAWNPOINT"), UU
```

#### 127. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L807-L808` → after: `L1336-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1336-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1336-L1337) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L807-L808)

```diff
-       _renderViews() {
-         return !1
+       getClassName() {
+         return "ConeParticleEmitter"
```

#### 128. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L810-L811` → after: `L1339-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1339-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1339-L1341) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L810-L811)

```diff
-       _queueNewFrame(rr, Lr) {
-         return Zr(rr, Lr)
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.radius = this._radius, UU.angle = this._angle, UU.directionRandomizer = this.directionRandomizer, UU.radiusRange = this.radiusRange, UU.heightRange = this.heightRange, UU.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, UU
```

#### 129. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L813-L814` → after: `L1343-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1343-L1344) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L813-L814)

```diff
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.La = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.L … [truncated]
+       parse(UU) {
+         this.radius = UU.radius, this.angle = UU.angle, this.directionRandomizer = UU.directionRandomizer, this.radiusRange = void 0 !== UU.radiusRange ? UU.radiusRange : 1, this.heightRange = void 0 !== UU.heightRange ? UU.heightRange : 1, this.emitFromSpawnPointOnly = void 0 != … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L816-L817` → after: `L1346-L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1346-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1346-L1353) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L816-L817)

```diff
-       runRenderLoop(rr) {
-         -1 === this._activeRenderLoops.indexOf(rr) && (this._activeRenderLoops.push(rr), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+     }
+     class eU extends FU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new DU.q(0, 1, 0),
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new DU.q(0, 1, 0);
+         super(UU, oU), this.direction1 = yU, this.direction2 = qU
```

#### 131. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L819-L820` → after: `L1355-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1355-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1355-L1359) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L819-L820)

```diff
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
+       startDirectionFunction(UU, oU, yU, qU) {
+         const RU = (0, PU.RandomRange)(this.direction1.x, this.direction2.x),
+           VU = (0, PU.RandomRange)(this.direction1.y, this.direction2.y),
+           kU = (0, PU.RandomRange)(this.direction1.z, this.direction2.z);
+         qU ? oU.KqU(RU, VU, kU) : DU.q.TransformNormalFromFloatsToRef(RU, VU, kU, UU, oU)
```

#### 132. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L822-L823` → after: `L1361-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1361-L1363) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L822-L823)

```diff
-       setDepthBuffer(rr) {
-         this._depthCullingState.depthTest = rr
+       clone() {
+         const UU = new eU(this.radius, this.angle, this.direction1, this.direction2);
+         return hU.e.DeepCopy(this, UU), UU
```

#### 133. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L825-L826` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1365-L1366) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L825-L826)

```diff
-       setZOffset(rr) {
-         this._depthCullingState.zOffset = this.GKr ? -rr : rr
+       applyToShader(UU) {
+         super.applyToShader(UU), UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
```

#### 134. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L828-L830` → after: `L1368-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1368-L1369) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L828-L830)

```diff
-       getZOffset() {
-         const rr = this._depthCullingState.zOffset;
-         return this.GKr ? -rr : rr
+       buildUniformLayout(UU) {
+         super.buildUniformLayout(UU), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
```

#### 135. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L832-L833` → after: `L1371-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1371-L1372) · [Before (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L832-L833)

```diff
-       setZOffsetUnits(rr) {
-         this._depthCullingState.zOffsetUnits = this.GKr ? -rr : rr
+       getEffectDefines() {
+         return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
```

#### 136. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L835-L837` → after: `L1374-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1374-L1375) · [Before (L835-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L835-L837)

```diff
-       getZOffsetUnits() {
-         const rr = this._depthCullingState.zOffsetUnits;
-         return this.GKr ? -rr : rr
+       getClassName() {
+         return "ConeDirectedParticleEmitter"
```

#### 137. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L839-L840` → after: `L1377-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1377-L1379) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L839-L840)

```diff
-       getHostWindow() {
-         return (0, ar.n)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
+       serialize() {
+         const UU = super.serialize();
+         return UU.direction1 = this.direction1.LVU(), UU.direction2 = this.direction2.LVU(), UU
```

#### 138. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L842-L843` → after: `L1381-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1381-L1382) · [Before (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L842-L843)

```diff
-       get compatibilityMode() {
-         return this._compatibilityMode
+       parse(UU) {
+         super.parse(UU), DU.q.FromArrayToRef(UU.direction1, 0, this.direction1), DU.q.FromArrayToRef(UU.direction2, 0, this.direction2)
```

#### 139. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L845-L846` → after: `L1384-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1384-L1387) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L845-L846)

```diff
-       set compatibilityMode(rr) {
-         this._compatibilityMode = !0
+     }
+     class lU {
+       get mesh() {
+         return this._mesh
```

#### 140. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L848-L850` → after: `L1389-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1389-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1389-L1390) · [Before (L848-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L848-L850)

```diff
-       _rebuildTextures() {
-         for (const rr of this.scenes) rr._rebuildTextures();
-         for (const rr of this._virtualScenes) rr._rebuildTextures()
+       set mesh(UU) {
+         this._mesh !== UU && (this._mesh = UU, UU ? (this._indices = UU.IVU(), this._positions = UU.getVerticesData(VU.n.PositionKind), this._normals = UU.getVerticesData(VU.n.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
```

#### 141. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L852-L853` → after: `L1392-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1392-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1392-L1429) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L852-L853)

```diff
-       _releaseRenderTargetWrapper(rr) {
-         const Lr = this._renderTargetWrapperCache.indexOf(rr); - 1 !== Lr && this._renderTargetWrapperCache.splice(Lr, 1)
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this._indices = null, this._positions = null, this._normals = null, this._storedNormal = DU.q.Zero(), this._mesh = null, this.direction1 = new DU.q(0, 1, 0), this.direction2 = new DU.q(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = UU
+       }
+       startDirectionFunction(UU, oU, yU, qU) {
+         if (this.useMeshNormalsForDirection && this._normals) return void DU.q.TransformNormalToRef(this._storedNormal, UU, oU);
+         const RU = (0, PU.RandomRange)(this.direction1.x, this.direction2.x),
+           VU = (0, PU.RandomRange)(this.direction1.y, this.direction2.y),
+           kU = (0, PU.RandomRange)(this.direction1.z, this.direction2.z);
+         qU ? oU.KqU(RU, VU, kU) : DU.q.TransformNormalFromFloatsToRef(RU, VU, kU, UU, oU)
+       }
+       startPositionFunction(UU, oU, yU, qU) {
+         if (!this._indices || !this._positions) return;
+         const RU = 3 * (Math.random() * (this._indices.length / 3) | 0),
+           VU = Math.random(),
+           kU = Math.random() * (1 - VU),
+ ... (22 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L855-L856` → after: `L1431-L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1431-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1431-L1432) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L855-L856)

```diff
-       get currentViewport() {
-         return this._cachedViewport
+       getClassName() {
+         return "MeshParticleEmitter"
```

#### 143. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L858-L863` → after: `L1434-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1434-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1434-L1436) · [Before (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L858-L863)

```diff
-       setViewport(rr, Lr, tr) {
-         const pr = Lr || this.getRenderWidth(),
-           sr = tr || this.getRenderHeight(),
-           Kr = rr.x || 0,
-           Cr = rr.y || 0;
-         this._cachedViewport = rr, this._viewport(Kr * pr, Cr * sr, pr * rr.width, sr * rr.height)
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.direction1 = this.direction1.LVU(), UU.direction2 = this.direction2.LVU(), UU.meshId = this.mesh?.id, UU.useMeshNormalsForDirection = this.useMeshNormalsForDirection, UU
```

#### 144. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L865-L866` → after: `L1438-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1438-L1439) · [Before (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L865-L866)

```diff
-       createCanvasImage() {
-         return document.createElement("img")
+       parse(UU, oU) {
+         DU.q.FromArrayToRef(UU.direction1, 0, this.direction1), DU.q.FromArrayToRef(UU.direction2, 0, this.direction2), UU.meshId && oU && (this.mesh = oU.getLastMeshById(UU.meshId)), this.useMeshNormalsForDirection = UU.useMeshNormalsForDirection
```

#### 145. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L868-L869` → after: `L1441-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1441-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1441-L1444) · [Before (L868-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L868-L869)

```diff
-       createCanvasPath2D(rr) {
-         return new Path2D(rr)
+     }
+     class sU {
+       get targetStopDuration() {
+         return this._targetStopDuration
```

#### 146. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L871-L873` → after: `L1446-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1446-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1446-L1447) · [Before (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L871-L873)

```diff
-       get description() {
-         let rr = this.name + this.version;
-         return this._caps.parallelShaderCompile && (rr += " - Parallel shader compilation"), rr
+       set targetStopDuration(UU) {
+         this._targetStopDuration !== UU && (this._targetStopDuration = UU)
```

#### 147. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L875-L945` → after: `L1449-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1449-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1449-L1450) · [Before (L875-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L875-L945)

```diff
-       _createTextureBase(rr, Lr, tr, pr) {
-         let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           br = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           kr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           Sr = arguments.length > 7 ? arguments[7] : void 0,
-           Rr = arguments.length > 8 ? arguments[8] : void 0,
-           Nr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           yr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           qr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
-           ar = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
-           er = arguments.length > 13 ? arguments[13] : void 0,
-           Zr = arguments.length > 14 ? arguments[14] : void 0,
-           wr = arguments.length > 15 ? arguments[15] : void 0;
-         const xr = "data:" === (rr = rr || "").substring(0, 5),
-           jr = "blob:" === rr.substring(0, 5),
-           gr = xr && -1 !== rr.indexOf(";base64,"),
- ... (55 more removed lines; see GitHub link above)
+       get isNodeGenerated() {
+         return !1
```

#### 148. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L947-L948` → after: `L1452-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1452-L1453) · [Before (L947-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L947-L948)

```diff
-       _rebuildBuffers() {
-         for (const rr of this._uniformBuffers) rr._rebuildAfterContextLost()
+       get noiseTexture() {
+         return this._noiseTexture
```

#### 149. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L950-L951` → after: `L1455-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1455-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1455-L1456) · [Before (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L950-L951)

```diff
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
+       set noiseTexture(UU) {
+         this._noiseTexture !== UU && (this._noiseTexture = UU, this._reset())
```

#### 150. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L953-L954` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1458-L1459) · [Before (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L953-L954)

```diff
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, ar.h)() ? document : null
+       get attractors() {
+         return this._attractors.slice(0)
```

#### 151. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L956-L957` → after: `L1461-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1461-L1462) · [Before (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L956-L957)

```diff
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
+       addAttractor(UU) {
+         this._attractors.push(UU)
```

#### 152. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L959-L960` → after: `L1464-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1464-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1464-L1465) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L959-L960)

```diff
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
+       removeAttractor(UU) {
+         const oU = this._attractors.indexOf(UU); - 1 !== oU && this._attractors.splice(oU, 1)
```

#### 153. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L962-L963` → after: `L1467-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1467-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1467-L1468) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L962-L963)

```diff
-       getCaps() {
-         return this._caps
+       get _isAnimationSheetEnabled() {
+         return this._animationSheetEnabled
```

#### 154. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L965-L967` → after: `L1470-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1470-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1470-L1471) · [Before (L965-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L965-L967)

```diff
-       resetTextureCache() {
-         for (const rr in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, rr) && (this._boundTexturesCache[rr] = null);
-         this._currentTextureChannel = -1
+       set _isAnimationSheetEnabled(UU) {
+         this._animationSheetEnabled !== UU && (this._animationSheetEnabled = UU)
```

#### 155. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L969-L970` → after: `L1473-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1473-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1473-L1474) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L969-L970)

```diff
-       get name() {
-         return this._name
+       get isAnimationSheetEnabled() {
+         return this._isAnimationSheetEnabled
```

#### 156. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L972-L973` → after: `L1476-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1476-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1476-L1477) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L972-L973)

```diff
-       set name(rr) {
-         this._name = rr
+       set isAnimationSheetEnabled(UU) {
+         this._isAnimationSheetEnabled != UU && (this._isAnimationSheetEnabled = UU, this._reset())
```

#### 157. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L975-L976` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1479-L1480) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L975-L976)

```diff
-       static get NpmPackage() {
-         return "babylonjs@9.28.0"
+       get useLogarithmicDepth() {
+         return this._useLogarithmicDepth
```

#### 158. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L978-L979` → after: `L1482-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1482-L1483) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L978-L979)

```diff
-       static get Version() {
-         return "9.28.0"
+       set useLogarithmicDepth(UU) {
+         this._useLogarithmicDepth = UU && this.iW().Ep().getCaps().fragmentDepthSupported
```

#### 159. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L981-L982` → after: `L1485-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1485-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1485-L1486) · [Before (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L981-L982)

```diff
-       getRenderingCanvas() {
-         return this._renderingCanvas
+       iW() {
+         return this._scene
```

#### 160. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L984-L985` → after: `L1488-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1488-L1489) · [Before (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L984-L985)

```diff
-       getAudioContext() {
-         return this._audioContext
+       _hasTargetStopDurationDependantGradient() {
+         return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
```

#### 161. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L987-L988` → after: `L1491-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1491-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1491-L1510) · [Before (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L987-L988)

```diff
-       getAudioDestination() {
-         return this._audioDestination
+       _setEngineBasedOnBlendMode(UU) {
+         switch (UU) {
+           case sU.BLENDMODE_MULTIPLYADD:
+             return;
+           case sU.BLENDMODE_ADD:
+             UU = 1;
+             break;
+           case sU.BLENDMODE_ONEONE:
+             UU = 6;
+             break;
+           case sU.BLENDMODE_STANDARD:
+             UU = 2;
+             break;
+           case sU.BLENDMODE_MULTIPLY:
+             UU = 4;
+             break;
+ ... (4 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L990-L991` → after: `L1512-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1512-L1513) · [Before (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L990-L991)

```diff
-       setHardwareScalingLevel(rr) {
-         this._hardwareScalingLevel = rr, this.resize()
+       getDragGradients() {
+         return this._dragGradients
```

#### 163. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L993-L994` → after: `L1515-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1515-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1515-L1516) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L993-L994)

```diff
-       getHardwareScalingLevel() {
-         return this._hardwareScalingLevel
+       getLimitVelocityGradients() {
+         return this._limitVelocityGradients
```

#### 164. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L996-L997` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1518-L1519) · [Before (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L996-L997)

```diff
-       get doNotHandleContextLost() {
-         return this._doNotHandleContextLost
+       getColorGradients() {
+         return this._colorGradients
```

#### 165. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L999-L1000` → after: `L1521-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1521-L1522) · [Before (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L999-L1000)

```diff
-       set doNotHandleContextLost(rr) {
-         this._doNotHandleContextLost = rr
+       getSizeGradients() {
+         return this._sizeGradients
```

#### 166. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1002-L1003` → after: `L1524-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1524-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1524-L1525) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1002-L1003)

```diff
-       get isStencilEnable() {
-         return this._isStencilEnable
+       getColorRemapGradients() {
+         return this._colorRemapGradients
```

#### 167. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1005-L1006` → after: `L1527-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1527-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1527-L1528) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1005-L1006)

```diff
-       getCreationOptions() {
-         return this._creationOptions
+       getAlphaRemapGradients() {
+         return this._alphaRemapGradients
```

#### 168. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1008-L1049` → after: `L1530-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1530-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1530-L1531) · [Before (L1008-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1008-L1049)

```diff
-       constructor(rr, Lr, tr) {
-         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Sr, this._stencilStateComposer = new Rr, this._stencilState = new Nr, this._alphaState = new yr.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
-           x: 0,
-           y: 0,
-           z: 0,
-           w: 0
-         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new pr.c, this.onCanvasFocusObservable = new pr.c, this.onNewSceneAddedObservable = new pr.c, this.onResizeObservable = new pr.c, this.onCanvasPointerOutObservable = new pr.c, this.onE … [truncated]
-           isMobile: !1
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
-         const sr = (0, ar.n)() && window.devicePixelRatio || 1,
-           Cr = Lr.limitDeviceRatio || sr;
-         tr = tr || Lr.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = tr, this._hardwareScalingLevel = tr ? 1 / Math.min(Cr, sr) : 1, this._lastDevicePixelRatio = sr, this._creationOptions = Lr
-       }
-       resize() {
-         let rr, Lr, tr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.adaptToDeviceRatio) {
- ... (26 more removed lines; see GitHub link above)
+       getLifeTimeGradients() {
+         return this._lifeTimeGradients
```

#### 169. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1051-L1052` → after: `L1533-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1533-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1533-L1534) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1051-L1052)

```diff
-       createRawTexture(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr) {
-         throw (0, qr.k)("engine.rawTexture")
+       getAngularSpeedGradients() {
+         return this._angularSpeedGradients
```

#### 170. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1054-L1055` → after: `L1536-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1536-L1537) · [Before (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1054-L1055)

```diff
-       createRawCubeTexture(rr, Lr, tr, pr, sr, Kr, Cr, br) {
-         throw (0, qr.k)("engine.rawTexture")
+       getVelocityGradients() {
+         return this._velocityGradients
```

#### 171. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1057-L1058` → after: `L1539-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1539-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1539-L1540) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1057-L1058)

```diff
-       createRawTexture3D(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
-         throw (0, qr.k)("engine.rawTexture")
+       getStartSizeGradients() {
+         return this._startSizeGradients
```

#### 172. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1060-L1061` → after: `L1542-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1542-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1542-L1543) · [Before (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1060-L1061)

```diff
-       createRawTexture2DArray(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr) {
-         throw (0, qr.k)("engine.rawTexture")
+       getEmitRateGradients() {
+         return this._emitRateGradients
```

#### 173. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1063-L1064` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1545-L1546) · [Before (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1063-L1064)

```diff
-       _sharedInit(rr) {
-         this._renderingCanvas = rr
+       addEmitRateGradient(UU, oU, yU) {
+         return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, UU, oU, yU), this
```

#### 174. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1066-L1070` → after: `L1548-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1548-L1549) · [Before (L1066-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1066-L1070)

```diff
-       _setupMobileChecks() {
-         navigator && navigator.userAgent && (this._checkForMobile = () => {
-           const rr = navigator.userAgent;
-           this.hostInformation.isMobile = -1 !== rr.indexOf("Mobile") || -1 !== rr.indexOf("Mac") && (0, ar.h)() && "ontouchend" in document
-         }, this._checkForMobile(), (0, ar.n)() && window.addEventListener("resize", this._checkForMobile))
+       removeEmitRateGradient(UU) {
+         return this._removeFactorGradient(this._emitRateGradients, UU), this
```

#### 175. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1072-L1073` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1551-L1552) · [Before (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1072-L1073)

```diff
-       createVideoElement(rr) {
-         return document.createElement("video")
+       get direction1() {
+         return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : DU.q.Zero()
```

#### 176. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1075-L1077` → after: `L1554-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1554-L1555) · [Before (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1075-L1077)

```diff
-       _reportDrawCall() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         this._drawCalls?.addCount(rr, !1)
+       set direction1(UU) {
+         this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = UU)
```

#### 177. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1079-L1080` → after: `L1557-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1557-L1558) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1079-L1080)

```diff
-       getFps() {
-         return this._fps
+       get direction2() {
+         return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : DU.q.Zero()
```

#### 178. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1082-L1083` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1560-L1561) · [Before (L1082-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1082-L1083)

```diff
-       getDeltaTime() {
-         return this._deltaTime
+       set direction2(UU) {
+         this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = UU)
```

#### 179. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1085-L1086` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1563-L1564) · [Before (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1085-L1086)

```diff
-       isDeterministicLockStep() {
-         return this._deterministicLockstep
+       get minEmitBox() {
+         return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : DU.q.Zero()
```

#### 180. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1088-L1089` → after: `L1566-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1566-L1567) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1088-L1089)

```diff
-       getLockstepMaxSteps() {
-         return this._lockstepMaxSteps
+       set minEmitBox(UU) {
+         this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = UU)
```

#### 181. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1091-L1092` → after: `L1569-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1569-L1570) · [Before (L1091-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1091-L1092)

```diff
-       getTimeStep() {
-         return 1e3 * this._timeStep
+       get maxEmitBox() {
+         return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : DU.q.Zero()
```

#### 182. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1094-L1095` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1572-L1573) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1094-L1095)

```diff
-       _createImageBitmapFromSource(rr, Lr) {
-         throw new Error("createImageBitmapFromSource is not implemented")
+       set maxEmitBox(UU) {
+         this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = UU)
```

#### 183. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1097-L1098` → after: `L1575-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1575-L1576) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1097-L1098)

```diff
-       createImageBitmap(rr, Lr) {
-         return createImageBitmap(rr, Lr)
+       get billboardMode() {
+         return this._billboardMode
```

#### 184. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1100-L1101` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1578-L1579) · [Before (L1100-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1100-L1101)

```diff
-       resizeImageBitmap(rr, Lr, tr) {
-         throw new Error("resizeImageBitmap is not implemented")
+       set billboardMode(UU) {
+         this._billboardMode !== UU && (this._billboardMode = UU, this._reset())
```

#### 185. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1103-L1104` → after: `L1581-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1581-L1582) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1103-L1104)

```diff
-       getFontOffset(rr) {
-         throw new Error("getFontOffset is not implemented")
+       get isBillboardBased() {
+         return this._isBillboardBased
```

#### 186. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1106-L1109` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1584-L1585) · [Before (L1106-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1106-L1109)

```diff
-       static _CreateCanvas(rr, Lr) {
-         if ("undefined" === typeof document) return new OffscreenCanvas(rr, Lr);
-         const tr = document.createElement("canvas");
-         return tr.width = rr, tr.height = Lr, tr
+       set isBillboardBased(UU) {
+         this._isBillboardBased !== UU && (this._isBillboardBased = UU, this._reset())
```

#### 187. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1111-L1112` → after: `L1587-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1587-L1588) · [Before (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1111-L1112)

```diff
-       createCanvas(rr, Lr) {
-         return vr._CreateCanvas(rr, Lr)
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
```

#### 188. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1114-L1116` → after: `L1590-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1590-L1591) · [Before (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1114-L1116)

```diff
-       static _FileToolsLoadImage(rr, Lr, tr, pr, sr, Kr, Cr) {
-         if (!er.c.loadImage) throw (0, qr.k)("FileTools");
-         return er.c.loadImage(rr, Lr, tr, pr, sr, Kr, Cr)
+       set imageProcessingConfiguration(UU) {
+         this._attachImageProcessingConfiguration(UU)
```

#### 189. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1118-L1122` → after: `L1593-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1593-L1594) · [Before (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1118-L1122)

```diff
-       _loadFile(rr, Lr, tr, pr, sr, Kr) {
-         const Cr = (0, er.n)(rr, Lr, tr, pr, sr, Kr);
-         return this._activeRequests.push(Cr), Cr.onCompleteObservable.add((() => {
-           const rr = this._activeRequests.indexOf(Cr); - 1 !== rr && this._activeRequests.splice(rr, 1)
-         })), Cr
+       _attachImageProcessingConfiguration(UU) {
+         UU !== this._imageProcessingConfiguration && (!UU && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = UU)
```

#### 190. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1124-L1126` → after: `L1596-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1596-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1596-L1599) · [Before (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1124-L1126)

```diff
-       static _FileToolsLoadFile(rr, Lr, tr, pr, sr, Kr) {
-         if (er.c.loadFile) return er.c.loadFile(rr, Lr, tr, pr, sr, Kr);
-         throw (0, qr.k)("FileTools")
+       _reset() {}
+       _addFactorGradient(UU, oU, yU, RU) {
+         const DU = new qU.h(oU, yU, RU);
+         UU.push(DU), UU.sort(((UU, oU) => UU.gradient < oU.gradient ? -1 : UU.gradient > oU.gradient ? 1 : 0))
```

#### 191. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1128-L1144` → after: `L1601-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1601-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1601-L1609) · [Before (L1128-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1128-L1144)

```diff
-       dispose() {
-         for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null),  … [truncated]
-         for (; this.scenes.length;) this.scenes[0].dispose();
-         for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
-         this.releaseComputeEffects?.(), sr.b.ResetCache();
-         for (const Lr of this._activeRequests) Lr.abort();
-         this._boundRenderFunction = null, this.pM.notifyObservers(this), this.pM.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
-         const rr = Kr.c.Instances.indexOf(this);
-         rr >= 0 && Kr.c.Instances.splice(rr, 1), Kr.c.Instances.length || (Kr.c.OnEnginesDisposedObservable.notifyObservers(this), Kr.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
-       }
-       static DefaultLoadingScreenFactory(rr) {
-         throw (0, qr.k)("LoadingScreen")
-       }
-       static MarkAllMaterialsAsDirty(rr, Lr) {
-         for (let tr = 0; tr < Kr.c.Instances.length; tr++) {
-           const pr = Kr.c.Instances[tr];
- ... (1 more removed lines; see GitHub link above)
+       _removeFactorGradient(UU, oU) {
+         if (!UU) return;
+         let yU = 0;
+         for (const qU of UU) {
+           if (qU.gradient === oU) {
+             UU.splice(yU, 1);
+             break
+           }
+           yU++
```

#### 192. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1147-L1148` → after: `L1612-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1612-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1612-L1622) · [Before (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1147-L1148)

```diff
-       static GetCompatibleTextureLoader(rr, Lr) {
-         return null
+       _removeGradientAndTexture(UU, oU, yU) {
+         if (!oU) return this;
+         let qU = 0;
+         for (const RU of oU) {
+           if (RU.gradient === UU) {
+             oU.splice(qU, 1);
+             break
+           }
+           qU++
+         }
+         return yU && yU.dispose(), this
```

#### 193. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1150-L1159` → after: `L1624-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1624-L1625) · [Before (L1150-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1150-L1159)

```diff
-     }
-     vr._RenderPassIdCounter = 0, vr._RescalePostProcessFactory = null, vr.CollisionsEpsilon = .001, vr.QueueNewFrame = Zr
-   },
-   42634: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
-     });
-     class pr {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersRepository : pr.ShadersRepositoryWGSL
+       constructor(UU) {
+         this.animations = [], this.renderingGroupId = 0, this.emitter = DU.q.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, t … [truncated]
```

#### 194. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1161-L1162` → after: `L1627-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1627-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1627-L1708) · [Before (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1161-L1162)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersStore : pr.ShadersStoreWGSL
+       createPointEmitter(UU, oU) {
+         const yU = function(UU, oU) {
+           const yU = new pU;
+           return yU.direction1 = UU, yU.direction2 = oU, yU
+         }(UU, oU);
+         return this.particleEmitterType = yU, yU
+       }
+       createHemisphericEmitter() {
+         const UU = function() {
+           return new mU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
+         return this.particleEmitterType = UU, UU
+       }
+       createSphereEmitter() {
+         const UU = function() {
+           return new CU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
+ ... (66 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1164-L1165` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1710-L1711) · [Before (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1164-L1165)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.IncludesShadersStore : pr.IncludesShadersStoreWGSL
+       reset() {
+         this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoor … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1185-L1186` → after: `L1715-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1715-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1715-L1716) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1185-L1186)

```diff
-       constructor() {
-         this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
+       constructor(UU) {
+         this.particleSystem = UU, this.position = DU.q.Zero(), this.direction = DU.q.Zero(), this.color = new nU.e(0, 0, 0, 0), this.colorStep = new nU.e(0, 0, 0, 0), this.initialColor = new nU.e(0, 0, 0, 0), this.colorDead = new nU.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, … [truncated]
```

#### 197. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1188-L1189` → after: `L1718-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1718-L1719) · [Before (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1188-L1189)

```diff
-       get isAsync() {
-         return this.isParallelCompiled
+       _updateCellInfoFromSystem() {
+         this.cellIndex = this.particleSystem.startSpriteCellID
```

#### 198. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1191-L1192` → after: `L1721-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1721-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1721-L1727) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1191-L1192)

```diff
-       get isReady() {
-         return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
+       updateCellIndex() {
+         let UU = this.age,
+           oU = this.particleSystem.spriteCellChangeSpeed;
+         this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === oU ? (oU = 1, UU = this._properties.randomCellOffset) : UU += this._properties.randomCellOffset);
+         const yU = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
+         let qU;
+         qU = this._properties.initialSpriteCellLoop ? (0, PU.Clamp)(UU * oU % this.lifeTime / this.lifeTime) : (0, PU.Clamp)(UU * oU / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + qU * yU | 0
```

#### 199. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1194-L1195` → after: `L1729-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1729-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1729-L1739) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1194-L1195)

```diff
-       _handlesSpectorRebuildCallback(rr) {
-         rr && this.program && rr(this.program)
+       _inheritParticleInfoToSubEmitter(UU) {
+         if (UU.particleSystem.emitter.position) {
+           const oU = UU.particleSystem.emitter;
+           if (oU.position.Av(this.position), UU.inheritDirection) {
+             const UU = DU.l.cp[0];
+             this.direction.normalizeToRef(UU), oU.setDirection(UU, 0, Math.PI / 2)
+           }
+         } else {
+           UU.particleSystem.emitter.Av(this.position)
+         }
+         this.direction.scaleToRef(UU.inheritedVelocityAmount / 2, DU.l.cp[0]), UU.particleSystem._inheritedVelocityOffset.Av(DU.l.cp[0])
```

#### 200. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1197-L1198` → after: `L1741-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1741-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1741-L1743) · [Before (L1197-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1197-L1198)

```diff
-       setEngine(rr) {
-         this.engine = rr
+       _inheritParticleInfoToSubEmitters() {
+         if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
+           for (const UU of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(UU)
```

#### 201. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1200-L1213` → after: `L1745-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1745-L1746) · [Before (L1200-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1200-L1213)

```diff
-       _fillEffectInformation(rr, Lr, tr, pr, sr, Kr, Cr, br) {
-         const kr = this.engine;
-         if (kr.supportsUniformBuffers)
-           for (const Rr in Lr) rr.bindUniformBlock(Rr, Lr[Rr]);
-         let Sr;
-         for (this.engine.getUniforms(this, tr).forEach(((rr, Lr) => {
-             pr[tr[Lr]] = rr
-           })), this._uniforms = pr, Sr = 0; Sr < sr.length; Sr++) {
-           null == rr.getUniform(sr[Sr]) && (sr.splice(Sr, 1), Sr--)
-         }
-         sr.forEach(((rr, Lr) => {
-           Kr[rr] = Lr
-         }));
-         for (const Rr of kr.getAttributes(this, Cr)) br.push(Rr)
+       _reset() {
+         this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = aU._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
```

#### 202. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1215-L1232` → after: `L1748-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1748-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1748-L1749) · [Before (L1215-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1215-L1232)

```diff
-       dispose() {
-         this._uniforms = {}, this._isDisposed = !0
-       }
-       _cacheMatrix(rr, Lr) {
-         const tr = this._valueCache[rr],
-           pr = Lr.updateFlag;
-         if (void 0 !== tr && tr === pr) return !1;
-         const sr = Lr.VKr();
-         let Kr = this._matrixValueCache[rr];
-         if (void 0 !== tr && null !== tr && void 0 !== Kr) {
-           let Lr = !0;
-           for (let rr = 15; rr >= 0; rr--)
-             if (Kr[rr] !== sr[rr]) {
-               Lr = !1;
-               break
-             } if (Lr) return this._valueCache[rr] = pr, !1
- ... (2 more removed lines; see GitHub link above)
+       copyTo(UU) {
+         UU.position.Av(this.position), this._properties.initialDirection ? UU._properties.initialDirection ? UU._properties.initialDirection.Av(this._properties.initialDirection) : UU._properties.initialDirection = this._properties.initialDirection.clone() : UU._properties.initia … [truncated]
```

#### 203. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1234-L1238` → after: `L1751-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1751-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1751-L1756) · [Before (L1234-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1234-L1238)

```diff
-       _cacheFloat2(rr, Lr, tr) {
-         let pr = this._valueCache[rr];
-         if (!pr || 2 !== pr.length) return pr = [Lr, tr], this._valueCache[rr] = pr, !0;
-         let sr = !1;
-         return pr[0] !== Lr && (pr[0] = Lr, sr = !0), pr[1] !== tr && (pr[1] = tr, sr = !0), sr
+     }
+     aU._Count = 0;
+     var OU = yU(44460);
+     class JU {
+       get currentFrame() {
+         return this._currentFrame
```

#### 204. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1240-L1244` → after: `L1758-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1758-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1758-L1759) · [Before (L1240-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1240-L1244)

```diff
-       _cacheFloat3(rr, Lr, tr, pr) {
-         let sr = this._valueCache[rr];
-         if (!sr || 3 !== sr.length) return sr = [Lr, tr, pr], this._valueCache[rr] = sr, !0;
-         let Kr = !1;
-         return sr[0] !== Lr && (sr[0] = Lr, Kr = !0), sr[1] !== tr && (sr[1] = tr, Kr = !0), sr[2] !== pr && (sr[2] = pr, Kr = !0), Kr
+       get _evaluatedFrom() {
+         return this._playbackFrom
```

#### 205. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1246-L1250` → after: `L1761-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1761-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1761-L1762) · [Before (L1246-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1246-L1250)

```diff
-       _cacheFloat4(rr, Lr, tr, pr, sr) {
-         let Kr = this._valueCache[rr];
-         if (!Kr || 4 !== Kr.length) return Kr = [Lr, tr, pr, sr], this._valueCache[rr] = Kr, !0;
-         let Cr = !1;
-         return Kr[0] !== Lr && (Kr[0] = Lr, Cr = !0), Kr[1] !== tr && (Kr[1] = tr, Cr = !0), Kr[2] !== pr && (Kr[2] = pr, Cr = !0), Kr[3] !== sr && (Kr[3] = sr, Cr = !0), Cr
+       get _evaluatedTo() {
+         return this._playbackTo
```

#### 206. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1252-L1254` → after: `L1764-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1764-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1764-L1765) · [Before (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1252-L1254)

```diff
-       setInt(rr, Lr) {
-         const tr = this._valueCache[rr];
-         void 0 !== tr && tr === Lr || this.engine.setInt(this._uniforms[rr], Lr) && (this._valueCache[rr] = Lr)
+       get _evaluatedProgress() {
+         return this._playbackProgress
```

#### 207. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1256-L1257` → after: `L1767-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1767-L1768) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1256-L1257)

```diff
-       setInt2(rr, Lr, tr) {
-         this._cacheFloat2(rr, Lr, tr) && (this.engine.setInt2(this._uniforms[rr], Lr, tr) || (this._valueCache[rr] = null))
+       get _evaluatedSyncRoot() {
+         return this._playbackSyncRoot
```

#### 208. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1259-L1260` → after: `L1770-L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1770-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1770-L1771) · [Before (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1259-L1260)

```diff
-       setInt3(rr, Lr, tr, pr) {
-         this._cacheFloat3(rr, Lr, tr, pr) && (this.engine.setInt3(this._uniforms[rr], Lr, tr, pr) || (this._valueCache[rr] = null))
+       get _evaluatedJump() {
+         return this._playbackJumped
```

#### 209. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1262-L1263` → after: `L1773-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1773-L1774) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1262-L1263)

```diff
-       setInt4(rr, Lr, tr, pr, sr) {
-         this._cacheFloat4(rr, Lr, tr, pr, sr) && (this.engine.setInt4(this._uniforms[rr], Lr, tr, pr, sr) || (this._valueCache[rr] = null))
+       get weight() {
+         return this._weight
```

#### 210. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1265-L1266` → after: `L1776-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1776-L1777) · [Before (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1265-L1266)

```diff
-       setIntArray(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setIntArray(this._uniforms[rr], Lr)
+       get currentValue() {
+         return this._currentValue
```

#### 211. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1268-L1269` → after: `L1779-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1779-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1779-L1780) · [Before (L1268-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1268-L1269)

```diff
-       setIntArray2(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setIntArray2(this._uniforms[rr], Lr)
+       get targetPath() {
+         return this._targetPath
```

#### 212. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1271-L1272` → after: `L1782-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1782-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1782-L1783) · [Before (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1271-L1272)

```diff
-       setIntArray3(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setIntArray3(this._uniforms[rr], Lr)
+       get target() {
+         return this._currentActiveTarget
```

#### 213. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1274-L1275` → after: `L1785-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1785-L1786) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1274-L1275)

```diff
-       setIntArray4(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setIntArray4(this._uniforms[rr], Lr)
+       get isAdditive() {
+         return this._host && this._host.isAdditive
```

#### 214. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1277-L1279` → after: `L1788-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1788-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1788-L1821) · [Before (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1277-L1279)

```diff
-       setUInt(rr, Lr) {
-         const tr = this._valueCache[rr];
-         void 0 !== tr && tr === Lr || this.engine.setUInt(this._uniforms[rr], Lr) && (this._valueCache[rr] = Lr)
+       constructor(UU, oU, yU, qU) {
+         if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget  … [truncated]
+             key: 0,
+             repeatCount: 0,
+             Uo: this._getCorrectLoopMode()
+           }, this._animation.dataType === OU.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = DU.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
+           const UU = {
+             frame: 0,
+             value: this._keys[0].value
+           };
+           this._keys.splice(0, 0, UU)
+         }
+         if (this.zT instanceof Array) {
+           let UU = 0;
+           for (const oU of this.zT) this._preparePath(oU, UU), this._getOriginalValues(UU), UU++;
+           this._targetIsArray = !0
+ ... (18 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1281-L1282` → after: `L1823-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1823-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1823-L1824) · [Before (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1281-L1282)

```diff
-       setUInt2(rr, Lr, tr) {
-         this._cacheFloat2(rr, Lr, tr) && (this.engine.setUInt2(this._uniforms[rr], Lr, tr) || (this._valueCache[rr] = null))
+       get animation() {
+         return this._animation
```

#### 216. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1284-L1285` → after: `L1826-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1826-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1826-L1833) · [Before (L1284-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1284-L1285)

```diff
-       setUInt3(rr, Lr, tr, pr) {
-         this._cacheFloat3(rr, Lr, tr, pr) && (this.engine.setUInt3(this._uniforms[rr], Lr, tr, pr) || (this._valueCache[rr] = null))
+       reset() {
+         if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
+           if (this.zT instanceof Array) {
+             let UU = 0;
+             for (const oU of this.zT) void 0 !== this._originalValue[UU] && this._setValue(oU, this._activeTargets[UU], this._originalValue[UU], -1, UU), UU++
+           } else void 0 !== this._originalValue[0] && this._setValue(this.zT, this._directTarget, this._originalValue[0], -1, 0);
+         this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
+         for (let UU = 0; UU < this._events.length; UU++) this._events[UU].isDone = !1
```

#### 217. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1287-L1288` → after: `L1835-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1835-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1835-L1836) · [Before (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1287-L1288)

```diff
-       setUInt4(rr, Lr, tr, pr, sr) {
-         this._cacheFloat4(rr, Lr, tr, pr, sr) && (this.engine.setUInt4(this._uniforms[rr], Lr, tr, pr, sr) || (this._valueCache[rr] = null))
+       isStopped() {
+         return this._stopped
```

#### 218. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1290-L1291` → after: `L1838-L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1838-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1838-L2024) · [Before (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1290-L1291)

```diff
-       setUIntArray(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setUIntArray(this._uniforms[rr], Lr)
+       dispose() {
+         const UU = this._animation.runtimeAnimations.indexOf(this);
+         UU > -1 && this._animation.runtimeAnimations.splice(UU, 1)
+       }
+       setValue(UU, oU) {
+         if (this._targetIsArray)
+           for (let yU = 0; yU < this.zT.length; yU++) {
+             const qU = this.zT[yU];
+             this._setValue(qU, this._activeTargets[yU], UU, oU, yU)
+           } else this._setValue(this.zT, this._directTarget, UU, oU, 0)
+       }
+       _getOriginalValues() {
+         let UU, oU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         const yU = this._activeTargets[oU];
+         if (OU.d.InheritOriginalValueFromActiveAnimations) {
+           const UU = this._scene._activeAnimatables;
+ ... (171 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1293-L1294` → after: `L2026-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2026-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2026-L2030) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1293-L1294)

```diff
-       setUIntArray2(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setUIntArray2(this._uniforms[rr], Lr)
+     }
+     var GU = yU(43290);
+     class YU {
+       get syncRoot() {
+         return this._syncRoot
```

#### 220. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1296-L1297` → after: `L2032-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2032-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2032-L2033) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1296-L1297)

```diff
-       setUIntArray3(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setUIntArray3(this._uniforms[rr], Lr)
+       get masterFrame() {
+         return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
```

#### 221. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1299-L1300` → after: `L2035-L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2035-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2035-L2036) · [Before (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1299-L1300)

```diff
-       setUIntArray4(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setUIntArray4(this._uniforms[rr], Lr)
+       get weight() {
+         return this._weight
```

#### 222. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1302-L1303` → after: `L2038-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2038-L2039) · [Before (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1302-L1303)

```diff
-       setArray(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setArray(this._uniforms[rr], Lr)
+       set weight(UU) {
+         this._weight = -1 !== UU ? Math.min(Math.max(UU, 0), 1) : -1
```

#### 223. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1305-L1306` → after: `L2041-L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2041-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2041-L2042) · [Before (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1305-L1306)

```diff
-       setArray2(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setArray2(this._uniforms[rr], Lr)
+       get speedRatio() {
+         return this._speedRatio
```

#### 224. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1308-L1309` → after: `L2044-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2044-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2044-L2048) · [Before (L1308-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1308-L1309)

```diff
-       setArray3(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setArray3(this._uniforms[rr], Lr)
+       set speedRatio(UU) {
+         for (let oU = 0; oU < this._runtimeAnimations.length; oU++) {
+           this._runtimeAnimations[oU]._prepareForSpeedRatioChange(UU)
+         }
+         this._speedRatio = UU, null !== this._goToFrame && this.goToFrame(this._goToFrame)
```

#### 225. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1311-L1312` → after: `L2050-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2050-L2051) · [Before (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1311-L1312)

```diff
-       setArray4(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setArray4(this._uniforms[rr], Lr)
+       get elapsedTime() {
+         return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
```

#### 226. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1314-L1315` → after: `L2053-L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2053-L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2053-L2063) · [Before (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1314-L1315)

```diff
-       setMatrices(rr, Lr) {
-         Lr && (this._valueCache[rr] = null, this.engine.setMatrices(this._uniforms[rr], Lr))
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
+           DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
+           kU = arguments.length > 6 ? arguments[6] : void 0,
+           MU = arguments.length > 7 ? arguments[7] : void 0,
+           ZU = arguments.length > 8 ? arguments[8] : void 0,
+           nU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+           TU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
+         this.target = oU, this.fromFrame = yU, this.toFrame = qU, this.loopAnimation = DU, this.onAnimationEnd = kU, this.onAnimationLoop = ZU, this.isAdditive = nU, this.playOrder = TU, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._ … [truncated]
```

#### 227. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1317-L1318` → after: `L2065-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2065-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2065-L2070) · [Before (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1317-L1318)

```diff
-       setMatrix(rr, Lr) {
-         this._cacheMatrix(rr, Lr) && (this.engine.setMatrices(this._uniforms[rr], Lr.VKr()) || (this._valueCache[rr] = null))
+       syncWith(UU) {
+         if (this._syncRoot = UU, UU) {
+           const UU = this._scene._activeAnimatables.indexOf(this);
+           UU > -1 && (this._scene._activeAnimatables.splice(UU, 1), this._scene._activeAnimatables.push(this))
+         }
+         return this
```

#### 228. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1320-L1321` → after: `L2072-L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2072-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2072-L2073) · [Before (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1320-L1321)

```diff
-       setMatrix3x3(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setMatrix3x3(this._uniforms[rr], Lr)
+       getAnimations() {
+         return this._runtimeAnimations
```

#### 229. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1323-L1324` → after: `L2075-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2075-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2075-L2082) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1323-L1324)

```diff
-       setMatrix2x2(rr, Lr) {
-         this._valueCache[rr] = null, this.engine.setMatrix2x2(this._uniforms[rr], Lr)
+       appendAnimations(UU, oU) {
+         for (let yU = 0; yU < oU.length; yU++) {
+           const qU = oU[yU],
+             RU = new JU(UU, qU, this._scene, this);
+           RU._onLoop = () => {
+             this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
+           }, this._runtimeAnimations.push(RU)
+         }
```

#### 230. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1326-L1328` → after: `L2084-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2084-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2084-L2088) · [Before (L1326-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1326-L1328)

```diff
-       setFloat(rr, Lr) {
-         const tr = this._valueCache[rr];
-         void 0 !== tr && tr === Lr || this.engine.setFloat(this._uniforms[rr], Lr) && (this._valueCache[rr] = Lr)
+       getAnimationByTargetProperty(UU) {
+         const oU = this._runtimeAnimations;
+         for (let yU = 0; yU < oU.length; yU++)
+           if (oU[yU].animation.targetProperty === UU) return oU[yU].animation;
+         return null
```

#### 231. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1330-L1331` → after: `L2090-L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2090-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2090-L2094) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1330-L1331)

```diff
-       setVector2(rr, Lr) {
-         this._cacheFloat2(rr, Lr.x, Lr.y) && (this.engine.setFloat2(this._uniforms[rr], Lr.x, Lr.y) || (this._valueCache[rr] = null))
+       getRuntimeAnimationByTargetProperty(UU) {
+         const oU = this._runtimeAnimations;
+         for (let yU = 0; yU < oU.length; yU++)
+           if (oU[yU].animation.targetProperty === UU) return oU[yU];
+         return null
```

#### 232. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1333-L1334` → after: `L2096-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2096-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2096-L2099) · [Before (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1333-L1334)

```diff
-       setFloat2(rr, Lr, tr) {
-         this._cacheFloat2(rr, Lr, tr) && (this.engine.setFloat2(this._uniforms[rr], Lr, tr) || (this._valueCache[rr] = null))
+       reset() {
+         const UU = this._runtimeAnimations;
+         for (let oU = 0; oU < UU.length; oU++) UU[oU].reset(!0);
+         this._localDelayOffset = null, this._pausedDelay = null
```

#### 233. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1336-L1337` → after: `L2101-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2101-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2101-L2103) · [Before (L1336-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1336-L1337)

```diff
-       setVector3(rr, Lr) {
-         this._cacheFloat3(rr, Lr.x, Lr.y, Lr.z) && (this.engine.setFloat3(this._uniforms[rr], Lr.x, Lr.y, Lr.z) || (this._valueCache[rr] = null))
+       enableBlending(UU) {
+         const oU = this._runtimeAnimations;
+         for (let yU = 0; yU < oU.length; yU++) oU[yU].animation.enableBlending = !0, oU[yU].animation.blendingSpeed = UU
```

#### 234. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1339-L1340` → after: `L2105-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2105-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2105-L2107) · [Before (L1339-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1339-L1340)

```diff
-       setFloat3(rr, Lr, tr, pr) {
-         this._cacheFloat3(rr, Lr, tr, pr) && (this.engine.setFloat3(this._uniforms[rr], Lr, tr, pr) || (this._valueCache[rr] = null))
+       disableBlending() {
+         const UU = this._runtimeAnimations;
+         for (let oU = 0; oU < UU.length; oU++) UU[oU].animation.enableBlending = !1
```

#### 235. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1342-L1343` → after: `L2109-L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2109-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2109-L2119) · [Before (L1342-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1342-L1343)

```diff
-       setVector4(rr, Lr) {
-         this._cacheFloat4(rr, Lr.x, Lr.y, Lr.z, Lr.w) && (this.engine.setFloat4(this._uniforms[rr], Lr.x, Lr.y, Lr.z, Lr.w) || (this._valueCache[rr] = null))
+       goToFrame(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const yU = this._runtimeAnimations;
+         if (yU[0]) {
+           const oU = yU[0].animation.framePerSecond;
+           this._frameToSyncFromJump = this._frameToSyncFromJump ?? yU[0].currentFrame;
+           const qU = 0 === this.speedRatio ? 0 : (UU - this._frameToSyncFromJump) / oU * 1e3 / this.speedRatio;
+           this._manualJumpDelay = -qU
+         }
+         for (let qU = 0; qU < yU.length; qU++) yU[qU].goToFrame(UU, oU ? this._weight : -1);
+         this._goToFrame = UU
```

#### 236. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1345-L1346` → after: `L2121-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2121-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2121-L2122) · [Before (L1345-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1345-L1346)

```diff
-       setQuaternion(rr, Lr) {
-         this._cacheFloat4(rr, Lr.x, Lr.y, Lr.z, Lr.w) && (this.engine.setFloat4(this._uniforms[rr], Lr.x, Lr.y, Lr.z, Lr.w) || (this._valueCache[rr] = null))
+       get paused() {
+         return this.xT
```

#### 237. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1348-L1349` → after: `L2124-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2124-L2125) · [Before (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1348-L1349)

```diff
-       setFloat4(rr, Lr, tr, pr, sr) {
-         this._cacheFloat4(rr, Lr, tr, pr, sr) && (this.engine.setFloat4(this._uniforms[rr], Lr, tr, pr, sr) || (this._valueCache[rr] = null))
+       pause() {
+         this.xT || (this.xT = !0)
```

#### 238. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1351-L1352` → after: `L2127-L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2127-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2127-L2128) · [Before (L1351-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1351-L1352)

```diff
-       setColor3(rr, Lr) {
-         this._cacheFloat3(rr, Lr.r, Lr.g, Lr.b) && (this.engine.setFloat3(this._uniforms[rr], Lr.r, Lr.g, Lr.b) || (this._valueCache[rr] = null))
+       restart() {
+         this.xT = !1
```

#### 239. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1354-L1355` → after: `L2130-L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2130-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2130-L2131) · [Before (L1354-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1354-L1355)

```diff
-       setColor4(rr, Lr, tr) {
-         this._cacheFloat4(rr, Lr.r, Lr.g, Lr.b, tr) && (this.engine.setFloat4(this._uniforms[rr], Lr.r, Lr.g, Lr.b, tr) || (this._valueCache[rr] = null))
+       _raiseOnAnimationEnd() {
+         this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
```

#### 240. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1357-L1358` → after: `L2133-L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2133-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2133-L2154) · [Before (L1357-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1357-L1358)

```diff
-       setDirectColor4(rr, Lr) {
-         this._cacheFloat4(rr, Lr.r, Lr.g, Lr.b, Lr.a) && (this.engine.setFloat4(this._uniforms[rr], Lr.r, Lr.g, Lr.b, Lr.a) || (this._valueCache[rr] = null))
+       stop(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (UU || oU) {
+           const RU = this._scene._activeAnimatables.indexOf(this);
+           if (RU > -1) {
+             const DU = this._runtimeAnimations;
+             for (let yU = DU.length - 1; yU >= 0; yU--) {
+               const qU = DU[yU];
+               UU && qU.animation.name != UU || (oU && !oU(qU.target) || (qU.dispose(), DU.splice(yU, 1)))
+             }
+             0 == DU.length && (yU || this._scene._activeAnimatables.splice(RU, 1), qU || this._raiseOnAnimationEnd())
+           }
+         } else {
+           const UU = this._scene._activeAnimatables.indexOf(this);
+           if (UU > -1) {
+ ... (6 more added lines; see GitHub link above)
```

#### 241. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1360-L1361` → after: `L2156-L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2156-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2156-L2161) · [Before (L1360-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1360-L1361)

```diff
-       _getVertexShaderCode() {
-         return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
+       async waitAsync() {
+         return await new Promise((UU => {
+           this.onAnimationEndObservable.add((() => {
+             UU(this)
+           }), void 0, void 0, this, !0)
+         }))
```

#### 242. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1363-L1364` → after: `L2163-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2163-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2163-L2179) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1363-L1364)

```diff
-       _getFragmentShaderCode() {
-         return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
+       _animate(UU) {
+         if (this.xT) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = UU), !0;
+         if (null === this._localDelayOffset ? (this._localDelayOffset = UU, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += UU - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.sp … [truncated]
+         this._previousWeight = this._weight;
+         let oU = !1;
+         const yU = this._runtimeAnimations;
+         let qU;
+         for (qU = 0; qU < yU.length; qU++) {
+           const RU = yU[qU].animate(UU - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
+           oU = oU || RU
+         }
+         if (this.animationStarted = oU, !oU) {
+           if (this.disposeOnEnd)
+             for (qU = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(qU, 1), qU = 0; qU < yU.length; qU++) yU[qU].dispose();
+           this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1375-L1383` → after: `L2184-L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2184-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2184-L2199) · [Before (L1375-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1375-L1383)

```diff
-       let Lr = Kr.get(rr);
-       if (!Lr) {
-         if (!rr) return Cr;
-         Lr = {
-           _webGLVersion: rr.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: rr,
-           parallelShaderCompile: rr.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, Kr.set(rr, Lr)
+       if (0 === UU.totalWeight && 0 === UU.totalAdditiveWeight) return UU.originalValue;
+       let oU = 1;
+       const yU = DU.l.cp[0],
+         qU = DU.l.cp[1],
+         RU = DU.l.Quaternion[0];
+       let VU = 0;
+       const kU = UU.animations[0],
+         MU = UU.originalValue;
+       let ZU, nU = !1;
+       if (UU.totalWeight < 1) ZU = 1 - UU.totalWeight, MU.decompose(qU, RU, yU);
+       else {
+         if (VU = 1, oU = UU.totalWeight, ZU = kU.weight / oU, 1 == ZU) {
+           if (!UU.totalAdditiveWeight) return kU.currentValue;
+           nU = !0
+         }
+         kU.currentValue.decompose(qU, RU, yU)
```

#### 244. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1385-L1404` → after: `L2201-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2201-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2201-L2223) · [Before (L1385-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1385-L1404)

```diff
-       return Lr
-     }
- 
-     function kr(rr) {
-       Kr.delete(rr)
-     }
- 
-     function Sr(rr, Lr, tr, pr, sr, Kr) {
-       const Cr = br(pr);
-       Kr || (Kr = Cr._createShaderProgramInjection ?? yr);
-       return Kr(rr, Zr(Lr, "vertex", pr, Cr._contextWasLost), Zr(tr, "fragment", pr, Cr._contextWasLost), pr, sr, Cr.validateShaderPrograms)
-     }
- 
-     function Rr(rr, Lr, tr, pr, sr) {
-       let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Cr = arguments.length > 6 ? arguments[6] : void 0;
- ... (4 more removed lines; see GitHub link above)
+       if (!nU) {
+         qU.scaleInPlace(ZU), yU.scaleInPlace(ZU), RU.scaleInPlace(ZU);
+         for (let kU = VU; kU < UU.animations.length; kU++) {
+           const VU = UU.animations[kU];
+           if (0 === VU.weight) continue;
+           ZU = VU.weight / oU;
+           const MU = DU.l.cp[2],
+             nU = DU.l.cp[3],
+             TU = DU.l.Quaternion[1];
+           VU.currentValue.decompose(nU, TU, MU), nU.scaleAndAddToRef(ZU, qU), TU.scaleAndAddToRef(DU.h.Dot(RU, TU) > 0 ? ZU : -ZU, RU), MU.scaleAndAddToRef(ZU, yU)
+         }
+         RU.normalize()
+       }
+       for (let hU = 0; hU < UU.additiveAnimations.length; hU++) {
+         const oU = UU.additiveAnimations[hU];
+         if (0 === oU.weight) continue;
+ ... (7 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1408-L1439` → after: `L2227-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2227-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2227-L2241) · [Before (L1408-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1408-L1439)

```diff
-       const tr = new pr,
-         sr = br(rr);
-       return sr.parallelShaderCompile && !sr.disableParallelShaderCompile && (tr.isParallelCompiled = !0), tr.context = sr._context, tr
-     }
- 
-     function yr(rr, Lr, tr, pr) {
-       let sr = arguments.length > 5 ? arguments[5] : void 0;
-       const Kr = pr.createProgram();
-       if (rr.program = Kr, !Kr) throw new Error("Unable to create program");
-       return pr.attachShader(Kr, Lr), pr.attachShader(Kr, tr), pr.linkProgram(Kr), rr.context = pr, rr.vertexShader = Lr, rr.fragmentShader = tr, rr.isParallelCompiled || Br(rr, pr, sr), Kr
-     }
- 
-     function qr(rr, Lr, tr) {
-       const pr = rr;
-       if (pr._isDisposed) return !1;
-       const sr = br(Lr);
- ... (16 more removed lines; see GitHub link above)
+       if (0 === UU.totalWeight && 0 === UU.totalAdditiveWeight) return oU;
+       const yU = UU.animations[0],
+         qU = UU.originalValue;
+       let RU = oU;
+       if (0 === UU.totalWeight && UU.totalAdditiveWeight > 0) RU.Av(qU);
+       else if (1 === UU.animations.length) {
+         if (DU.h.SlerpToRef(qU, yU.currentValue, Math.min(1, UU.totalWeight), RU), 0 === UU.totalAdditiveWeight) return RU
+       } else if (UU.animations.length > 1) {
+         let yU, VU, kU = 1;
+         if (UU.totalWeight < 1) {
+           const oU = 1 - UU.totalWeight;
+           yU = [], VU = [], yU.push(qU), VU.push(oU)
+         } else {
+           if (2 === UU.animations.length && (DU.h.SlerpToRef(UU.animations[0].currentValue, UU.animations[1].currentValue, UU.animations[1].weight / UU.totalWeight, oU), 0 === UU.totalAdditiveWeight)) return oU;
+           yU = [], VU = [], kU = UU.totalWeight
```

#### 246. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1441-L1448` → after: `L2243-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2243-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2243-L2245) · [Before (L1441-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1441-L1448)

```diff
-         const tr = pr.getProgramInfoLog(Cr);
-         if (tr) throw rr.programLinkError = tr, new Error(tr)
-       }
-       if (tr) {
-         pr.validateProgram(Cr);
-         if (!pr.getProgramParameter(Cr, pr.VALIDATE_STATUS)) {
-           const Lr = pr.getProgramInfoLog(Cr);
-           if (Lr) throw rr.programValidationError = Lr, new Error(Lr)
+         for (let oU = 0; oU < UU.animations.length; oU++) {
+           const qU = UU.animations[oU];
+           yU.push(qU.currentValue), VU.push(qU.weight / kU)
```

#### 247. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1451-L1474` → after: `L2250-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2250-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2250-L2252) · [Before (L1451-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1451-L1474)

```diff
-       pr.deleteShader(sr), pr.deleteShader(Kr), rr.vertexShader = void 0, rr.fragmentShader = void 0, rr.onCompiled && (rr.onCompiled(), rr.onCompiled = void 0)
-     }
- 
-     function ar(rr, Lr, tr, pr, sr, Kr, Cr, kr, Nr) {
-       let yr = arguments.length > 10 ? arguments[10] : void 0,
-         qr = arguments.length > 11 ? arguments[11] : void 0,
-         Br = arguments.length > 12 ? arguments[12] : void 0;
-       const ar = br(rr.context);
-       qr || (qr = ar.createRawShaderProgramInjection ?? Sr), Br || (Br = ar.createShaderProgramInjection ?? Rr);
-       const er = rr;
-       er.program = pr ? qr(er, Lr, tr, er.context, Nr) : Br(er, Lr, tr, kr, er.context, Nr), er.program.__SPECTOR_rebuildProgram = Cr, yr()
-     }
- 
-     function er(rr, Lr, tr, pr, Kr, Cr) {
-       return Zr((0, sr.f)(rr, tr, pr), Lr, Kr, Cr)
-     }
- ... (8 more removed lines; see GitHub link above)
+       for (let VU = 0; VU < UU.additiveAnimations.length; VU++) {
+         const oU = UU.additiveAnimations[VU];
+         0 !== oU.weight && (RU.multiplyToRef(oU.currentValue, DU.l.Quaternion[0]), DU.h.SlerpToRef(RU, DU.l.Quaternion[0], oU.weight, RU))
```

#### 248. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1476` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2254) · [Before (L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1476)

```diff
-       return tr.shaderSource(sr, rr), tr.compileShader(sr), sr
+       return RU
```

#### 249. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1480` → after: `L2258-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2258-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2258-L2424) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1480)

```diff
-       Lr.useProgram(rr)
+       oU && (oU.prototype.copyAnimationRange = function(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         0 === this.animations.length && (this.animations.push(new OU.d(this.name, "_matrix", UU.animations[0].framePerSecond, OU.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
+         const DU = UU.animations[0].getRange(oU);
+         if (!DU) return !1;
+         const VU = DU.from,
+           kU = DU.to,
+           MU = UU.animations[0].getKeys(),
+           ZU = UU.length,
+           nU = UU.getParent(),
+           TU = this.getParent(),
+           hU = qU && nU && ZU && this.length && ZU !== this.length,
+           PU = hU && TU && nU ? TU.length / nU.length : 1,
+           pU = qU && !TU && RU && (1 !== RU.x || 1 !== RU.y || 1 !== RU.z),
+           mU = this.animations[0].getKeys();
+ ... (151 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1482-L1488` → after: `L2426-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2426-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2426-L2432) · [Before (L1482-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1482-L1488)

```diff
- 
-     function wr(rr, Lr) {
-       const tr = rr;
-       if (!tr.isParallelCompiled) return void Lr(rr);
-       const pr = tr.onCompiled;
-       tr.onCompiled = () => {
-         pr?.(), Lr(rr)
+     YU.ProcessPausedAnimatables = !1;
+     var bU, xU = yU(39985),
+       NU = yU(43595),
+       zU = yU(43262);
+     class vU extends NU.b {
+       get _matrix() {
+         return this._compose(), this._localMatrix
```

#### 251. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1490-L1504` → after: `L2434-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2434-L2435) · [Before (L1490-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1490-L1504)

```diff
-     }
-   },
-   42622: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       ThinEngine: () => jr
-     });
-     var pr = tr(42631),
-       sr = tr(42656),
-       Kr = tr(42680),
-       Cr = tr(42690),
-       br = tr(41029),
-       kr = tr(42648);
-     class Sr {
-       constructor() {
-         this.shaderLanguage = 0
+       set _matrix(UU) {
+         (UU.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Av(UU), this._markAsDirtyAndDecompose())
```

#### 252. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1506-L1511` → after: `L2437-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2437-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2437-L2443) · [Before (L1506-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1506-L1511)

```diff
-       postProcessor(rr, Lr, tr, pr, sr) {
-         if (sr.drawBuffersExtensionDisabled) {
-           const Lr = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
-           rr = rr.replace(Lr, "")
-         }
-         return rr
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           kU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
+         super(UU, oU.iW(), !1), this.name = UU, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTr … [truncated]
```

#### 253. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1513-L1517` → after: `L2445-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2445-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2445-L2446) · [Before (L1513-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1513-L1517)

```diff
-     }
-     const Rr = /(flat\s)?\s*varying\s*.*/;
-     class Nr {
-       constructor() {
-         this.shaderLanguage = 0
+       getClassName() {
+         return "Bone"
```

#### 254. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1519-L1520` → after: `L2448-L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2448-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2448-L2449) · [Before (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1519-L1520)

```diff
-       attributeProcessor(rr) {
-         return rr.replace("attribute", "in")
+       getSkeleton() {
+         return this._skeleton
```

#### 255. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1522-L1523` → after: `L2451-L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2451-L2452) · [Before (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1522-L1523)

```diff
-       varyingCheck(rr, Lr) {
-         return Rr.test(rr)
+       get parent() {
+         return this._parentNode
```

#### 256. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1525-L1526` → after: `L2454-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2454-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2454-L2455) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1525-L1526)

```diff
-       varyingProcessor(rr, Lr) {
-         return rr.replace("varying", Lr ? "in" : "out")
+       getParent() {
+         return this.parent
```

#### 257. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1528-L1539` → after: `L2457-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2457-L2458) · [Before (L1528-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1528-L1539)

```diff
-       postProcessor(rr, Lr, tr) {
-         const pr = -1 !== rr.search(/#extension.+GL_EXT_draw_buffers.+require/);
-         if (rr = (rr = rr.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), tr) {
-           const tr = -1 !== rr.search(/layout *\(location *= *0\) *out/g),
-             sr = -1 !== Lr.indexOf("#define DUAL_SOURCE_BLENDING"),
-             Kr = sr ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           sr && (rr = "#extension GL_EXT_blend_func_extended : require\n" + rr), rr = (rr = (rr = (rr = (rr = (rr = (rr = rr.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
-         } else {
-           Lr.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (rr = "invariant gl_Position;\n" + rr);
-           if (-1 !== Lr.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + rr
-         }
-         return rr
+       getChildren() {
+         return this.children
```

#### 258. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1541-L1574` → after: `L2460-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2460-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2460-L2461) · [Before (L1541-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1541-L1574)

```diff
-     }
-     var yr = tr(42697),
-       qr = tr(42704),
-       Br = tr(42710),
-       ar = tr(42611),
-       er = tr(42664),
-       Zr = tr(42642),
-       vr = tr(42717),
-       wr = tr(42686);
-     class xr {}
-     class jr extends Kr.e {
-       get name() {
-         return this._name
-       }
-       set name(rr) {
-         this._name = rr
- ... (18 more removed lines; see GitHub link above)
+       getIndex() {
+         return null === this._index ? this.getSkeleton().bones.indexOf(this) : this._index
```

#### 259. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1576-L1577` → after: `L2463-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2463-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2463-L2464) · [Before (L1576-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1576-L1577)

```diff
-       snapshotRenderingReset() {
-         this.snapshotRendering = !1
+       set parent(UU) {
+         this.setParent(UU)
```

#### 260. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1579-L1631` → after: `L2466-L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2466-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2466-L2470) · [Before (L1579-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1579-L1631)

```diff
-       constructor(rr, Lr, tr, pr) {
-         if (tr = tr || {}, super(Lr ?? tr.antialias, tr, pr), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
-         let Kr;
-         if (rr.getContext) {
-           if (Kr = rr, void 0 === tr.preserveDrawingBuffer && (tr.preserveDrawingBuffer = !1), void 0 === tr.xrCompatible && (tr.xrCompatible = !1), navigator && navigator.userAgent) {
-             this._setupMobileChecks();
-             const rr = navigator.userAgent;
-             for (const Lr of jr.ExceptionList) {
-               const pr = Lr.key,
-                 sr = Lr.targets;
-               if (new RegExp(pr).test(rr)) {
-                 if (Lr.capture && Lr.captureConstraint) {
-                   const tr = Lr.capture,
-                     pr = Lr.captureConstraint,
-                     sr = new RegExp(tr).exec(rr);
-                   if (sr && sr.length > 0) {
- ... (37 more removed lines; see GitHub link above)
+       setParent(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (this.parent !== UU) {
+           if (this.parent) {
+             const UU = this.parent.children.indexOf(this); - 1 !== UU && this.parent.children.splice(UU, 1)
```

#### 261. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1633-L1637` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2472) · [Before (L1633-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1633-L1637)

```diff
-           if (!this._gl) throw new Error("WebGL not supported")
-         } else {
-           this._gl = rr, Kr = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
-           const Lr = this._gl.getContextAttributes();
-           Lr && (tr.stencil = Lr.stencil)
+           this._parentNode = UU, this.parent && this.parent.children.push(this), oU && this._updateAbsoluteBindMatrices(), this.VDU()
```

#### 262. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1653-L1657` → after: `L2475-L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2475-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2475-L2476) · [Before (L1653-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1653-L1657)

```diff
-       areAllEffectsReady() {
-         for (const rr in this._compiledEffects) {
-           if (!this._compiledEffects[rr].isReady()) return !1
-         }
-         return !0
+       getLocalMatrix() {
+         return this._compose(), this._localMatrix
```

#### 263. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1659-L1817` → after: `L2478-L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2478-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2478-L2479) · [Before (L1659-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1659-L1817)

```diff
-       _initGLContext() {
-         this._caps = {
-           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
-           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
-           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
-           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
-           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
-           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
-           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
-           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
-           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
-           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
-           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
-           shaderFloatPrecision: 0,
-           parallelShaderCompile: this._gl.getExtension("KHR_parallel_shader_compile") || void 0,
-           standardDerivatives: this._webGLVersion > 1 || null !== this._gl.getExtension("OES_standard_derivatives"),
- ... (143 more removed lines; see GitHub link above)
+       getBindMatrix() {
+         return this._bindMatrix
```

#### 264. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1819-L1820` → after: `L2481-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2481-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2481-L2482) · [Before (L1819-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1819-L1820)

```diff
-       get Ea() {
-         return this._webGLVersion
+       getBaseMatrix() {
+         return this.getBindMatrix()
```

#### 265. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1822-L1823` → after: `L2484-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2484-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2484-L2485) · [Before (L1822-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1822-L1823)

```diff
-       getClassName() {
-         return "ThinEngine"
+       getRestMatrix() {
+         return this._restMatrix
```

#### 266. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1825-L1829` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2487-L2488) · [Before (L1825-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1825-L1829)

```diff
-       _prepareWorkingCanvas() {
-         if (this._workingCanvas) return;
-         this._workingCanvas = this.createCanvas(1, 1);
-         const rr = this._workingCanvas.getContext("2d");
-         rr && (this._workingContext = rr)
+       getRestPose() {
+         return this.getRestMatrix()
```

#### 267. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1831-L1832` → after: `L2490-L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2490-L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2490-L2491) · [Before (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1831-L1832)

```diff
-       getInfo() {
-         return this.getGlInfo()
+       setRestMatrix(UU) {
+         this._restMatrix.Av(UU)
```

#### 268. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1834-L1839` → after: `L2493-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2493-L2494) · [Before (L1834-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1834-L1839)

```diff
-       getGlInfo() {
-         return {
-           vendor: this._glVendor,
-           renderer: this._glRenderer,
-           version: this._glVersion
-         }
+       setRestPose(UU) {
+         this.setRestMatrix(UU)
```

#### 269. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1841-L1843` → after: `L2496-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2496-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2496-L2497) · [Before (L1841-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1841-L1843)

```diff
-       extractDriverInfo() {
-         const rr = this.getGlInfo();
-         return rr && rr.renderer ? rr.renderer : ""
+       getBindPose() {
+         return this.getBindMatrix()
```

#### 270. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1845-L1846` → after: `L2499-L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2499-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2499-L2500) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1845-L1846)

```diff
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
+       setBindMatrix(UU) {
+         this.RqU(UU)
```

#### 271. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1848-L1849` → after: `L2502-L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2502-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2502-L2503) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1848-L1849)

```diff
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
+       setBindPose(UU) {
+         this.setBindMatrix(UU)
```

#### 272. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1851-L1868` → after: `L2505-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2505-L2506) · [Before (L1851-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1851-L1868)

```diff
-       clear(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Kr = this.stencilStateComposer.useStencilGlobalOnly;
-         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Kr;
-         let Cr = 0;
-         if (Lr && rr) {
-           let Lr = !0;
-           if (this._currentRenderTarget) {
-             const tr = this._currentRenderTarget.texture?.format;
-             if (void 0 !== tr && (0, vr.h)(tr)) {
-               const tr = this._currentRenderTarget.texture?.type;
-               void 0 !== tr && (0, vr.j)(tr) ? (jr._TempClearColorUint32[0] = 255 * rr.r, jr._TempClearColorUint32[1] = 255 * rr.g, jr._TempClearColorUint32[2] = 255 * rr.b, jr._TempClearColorUint32[3] = 255 * rr.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, jr._TempClearColorUin … [truncated]
-             }
-           }
-           Lr && (this._gl.clearColor(rr.r, rr.g, rr.b, void 0 !== rr.a ? rr.a : 1), Cr |= this._gl.COLOR_BUFFER_BIT)
- ... (2 more removed lines; see GitHub link above)
+       getFinalMatrix() {
+         return this._finalMatrix
```

#### 273. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1870-L1876` → after: `L2508-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2508-L2509) · [Before (L1870-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1870-L1876)

```diff
-       _clearColorAttachment(rr, Lr, tr, pr) {
-         if ((0, vr.h)(tr)) {
-           const tr = (0, vr.j)(pr),
-             sr = tr ? jr._TempClearColorUint32 : jr._TempClearColorInt32;
-           return sr[0] = Lr.r, sr[1] = Lr.g, sr[2] = Lr.b, sr[3] = Lr.a, void(tr ? this._gl.clearBufferuiv(this._gl.COLOR, rr, sr) : this._gl.clearBufferiv(this._gl.COLOR, rr, sr))
-         }
-         jr._TempClearColorFloat32[0] = Lr.r, jr._TempClearColorFloat32[1] = Lr.g, jr._TempClearColorFloat32[2] = Lr.b, jr._TempClearColorFloat32[3] = Lr.a, this._gl.clearBufferfv(this._gl.COLOR, rr, jr._TempClearColorFloat32)
+       getWorldMatrix() {
+         return this.getFinalMatrix()
```

#### 274. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1878-L1879` → after: `L2511-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2511-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2511-L2517) · [Before (L1878-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1878-L1879)

```diff
-       _viewport(rr, Lr, tr, pr) {
-         rr === this._viewportCached.x && Lr === this._viewportCached.y && tr === this._viewportCached.z && pr === this._viewportCached.w || (this._viewportCached.x = rr, this._viewportCached.y = Lr, this._viewportCached.z = tr, this._viewportCached.w = pr, this._gl.viewport(rr, L … [truncated]
+       returnToRest() {
+         if (this._linkedTransformNode) {
+           const UU = DU.l.cp[0],
+             oU = DU.l.Quaternion[0],
+             yU = DU.l.cp[1];
+           this.getRestMatrix().decompose(UU, oU, yU), this._linkedTransformNode.position.Av(yU), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? DU.h.Identity(), this._linkedTransformNode.rotationQuaternion.Av(oU), this._linkedTransf … [truncated]
+         } else this._matrix = this._restMatrix
```

#### 275. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1881-L1882` → after: `L2519-L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2519-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2519-L2520) · [Before (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1881-L1882)

```diff
-       TN() {
-         super.TN(), this._badOS && this.flushFramebuffer()
+       getAbsoluteInverseBindMatrix() {
+         return this._absoluteInverseBindMatrix
```

#### 276. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1884-L1885` → after: `L2522-L2523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2522-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2522-L2523) · [Before (L1884-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1884-L1885)

```diff
-       get performanceMonitor() {
-         throw new Error("Not Supported by ThinEngine")
+       getInvertedAbsoluteTransform() {
+         return this.getAbsoluteInverseBindMatrix()
```

#### 277. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1887-L1904` → after: `L2525-L2526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2525-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2525-L2526) · [Before (L1887-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1887-L1904)

```diff
-       bindFramebuffer(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           tr = arguments.length > 2 ? arguments[2] : void 0,
-           pr = arguments.length > 3 ? arguments[3] : void 0,
-           sr = arguments.length > 4 ? arguments[4] : void 0,
-           Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const kr = rr;
-         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = rr, this._integerMRTAttachmentsMask = !rr.isMulti && rr.texture && (0, vr.h)(rr.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(kr._frameb … [truncated]
-         const Sr = this._gl;
-         rr.isMulti || (rr.is2DArray || rr.is3D ? (Sr.framebufferTextureLayer(Sr.FRAMEBUFFER, Sr.COLOR_ATTACHMENT0, rr.texture._hardwareTexture?.underlyingResource, Kr, Cr), kr._currentLOD = Kr) : rr.isCube ? Sr.framebufferTexture2D(Sr.FRAMEBUFFER, Sr.COLOR_ATTACHMENT0, Sr.TEXTURE … [truncated]
-         const Rr = rr._depthStencilTexture;
-         if (Rr) {
-           rr.is3D && (rr.texture.width === Rr.width && rr.texture.height === Rr.height && rr.texture.depth === Rr.depth || br.b.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
-           const tr = rr._depthStencilTextureWithStencil ? Sr.DEPTH_STENCIL_ATTACHMENT : Sr.DEPTH_ATTACHMENT;
-           rr.is2DArray || rr.is3D ? Sr.framebufferTextureLayer(Sr.FRAMEBUFFER, tr, Rr._hardwareTexture?.underlyingResource, Kr, Cr) : rr.isCube ? Sr.framebufferTexture2D(Sr.FRAMEBUFFER, tr, Sr.TEXTURE_CUBE_MAP_POSITIVE_X + Lr, Rr._hardwareTexture?.underlyingResource, Kr) : Sr.fra … [truncated]
- ... (2 more removed lines; see GitHub link above)
+       getAbsoluteMatrix() {
+         return this._skeleton.computeAbsoluteMatrices(), this._absoluteMatrix
```

#### 278. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1906-L1908` → after: `L2528-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2528-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2528-L2529) · [Before (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1906-L1908)

```diff
-       setStateCullFaceType(rr, Lr) {
-         const tr = this.cullBackFaces ?? rr ?? 1 ? this._gl.BACK : this._gl.FRONT;
-         (this._depthCullingState.cullFace !== tr || Lr) && (this._depthCullingState.cullFace = tr)
+       getAbsoluteTransform() {
+         return this.getAbsoluteMatrix()
```

#### 279. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1910-L1919` → after: `L2531-L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2531-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2531-L2532) · [Before (L1910-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1910-L1919)

```diff
-       setState(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           tr = arguments.length > 2 ? arguments[2] : void 0,
-           pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           sr = arguments.length > 4 ? arguments[4] : void 0,
-           Kr = arguments.length > 5 ? arguments[5] : void 0,
-           Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         (this._depthCullingState.cull !== rr || tr) && (this._depthCullingState.cull = rr), this.setStateCullFaceType(sr, tr), this.setZOffset(Lr), this.setZOffsetUnits(Cr);
-         const br = pr ? this._gl.CW : this._gl.CCW;
-         (this._depthCullingState.frontFace !== br || tr) && (this._depthCullingState.frontFace = br), this._stencilStateComposer.stencilMaterial = Kr
+       linkTransformNode(UU) {
+         this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = UU, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
```

#### 280. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1921-L1923` → after: `L2534-L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2534-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2534-L2535) · [Before (L1921-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1921-L1923)

```diff
-       _resolveAndGenerateMipMapsFramebuffer(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         rr.disableAutomaticMSAAResolve || (rr.isMulti ? this.resolveMultiFramebuffer(rr) : this.resolveFramebuffer(rr)), Lr || (rr.isMulti ? this.generateMipMapsMultiFramebuffer(rr) : this.generateMipMapsFramebuffer(rr))
+       getTransformNode() {
+         return this._linkedTransformNode
```

#### 281. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1925-L1926` → after: `L2537-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2537-L2538) · [Before (L1925-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1925-L1926)

```diff
-       _bindUnboundFramebuffer(rr) {
-         this._currentFramebuffer !== rr && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, rr), this._currentFramebuffer = rr)
+       get position() {
+         return this._decompose(), this.FRU
```

#### 282. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1928-L1929` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2540-L2541) · [Before (L1928-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1928-L1929)

```diff
-       _currentFrameBufferIsDefaultFrameBuffer() {
-         return null === this._currentFramebuffer
+       set position(UU) {
+         this._decompose(), this.FRU.Av(UU), this._markAsDirtyAndCompose()
```

#### 283. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1931-L1933` → after: `L2543-L2544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2543-L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2543-L2544) · [Before (L1931-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1931-L1933)

```diff
-       generateMipmaps(rr) {
-         const Lr = this._getTextureTarget(rr);
-         this._bindTextureDirectly(Lr, rr, !0), this._gl.generateMipmap(Lr), this._bindTextureDirectly(Lr, null)
+       get rotation() {
+         return this.getRotation()
```

#### 284. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1935-L1937` → after: `L2546-L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2546-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2546-L2547) · [Before (L1935-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1935-L1937)

```diff
-       unBindFramebuffer(rr, Lr, tr) {
-         const pr = rr;
-         this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(rr, Lr), tr && (pr._MSAAFramebuffer && this._bindUnboundFramebuffer(pr._framebuffer), tr()), this._bindUnboundFramebuffer(null)
+       set rotation(UU) {
+         this.setRotation(UU)
```

#### 285. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1939-L1940` → after: `L2549-L2550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2549-L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2549-L2550) · [Before (L1939-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1939-L1940)

```diff
-       generateMipMapsFramebuffer(rr) {
-         rr.isMulti || !rr.texture?.generateMipMaps || rr.isCube || this.generateMipmaps(rr.texture)
+       get rotationQuaternion() {
+         return this._decompose(), this._localRotation
```

#### 286. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1942-L1989` → after: `L2552-L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2552-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2552-L2553) · [Before (L1942-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1942-L1989)

```diff
-       resolveFramebuffer(rr) {
-         const Lr = rr,
-           tr = this._gl;
-         if (!Lr._MSAAFramebuffer || Lr.isMulti) return;
-         let pr = Lr.resolveMSAAColors ? tr.COLOR_BUFFER_BIT : 0;
-         pr |= Lr._generateDepthBuffer && Lr.resolveMSAADepth ? tr.DEPTH_BUFFER_BIT : 0, pr |= Lr._generateStencilBuffer && Lr.resolveMSAAStencil ? tr.STENCIL_BUFFER_BIT : 0, tr.bindFramebuffer(tr.READ_FRAMEBUFFER, Lr._MSAAFramebuffer), tr.bindFramebuffer(tr.DRAW_FRAMEBUFFER, Lr._ … [truncated]
-       }
-       flushFramebuffer() {
-         this._gl.flush()
-       }
-       restoreDefaultFramebuffer() {
-         this._currentRenderTarget ? this.unBindFramebuffer(this._currentRenderTarget) : this._bindUnboundFramebuffer(null), this._cachedViewport && this.setViewport(this._cachedViewport), this.wipeCaches()
-       }
-       _resetVertexBufferBinding() {
-         this.bindArrayBuffer(null), this._cachedVertexBuffers = null
-       }
- ... (32 more removed lines; see GitHub link above)
+       set rotationQuaternion(UU) {
+         this.setRotationQuaternion(UU)
```

#### 287. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1991-L1992` → after: `L2555-L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2555-L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2555-L2556) · [Before (L1991-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1991-L1992)

```diff
-       bindArrayBuffer(rr) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(rr, this._gl.ARRAY_BUFFER)
+       get AT() {
+         return this.getScale()
```

#### 288. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1994-L1997` → after: `L2558-L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2558-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2558-L2559) · [Before (L1994-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1994-L1997)

```diff
-       bindUniformBlock(rr, Lr, tr) {
-         const pr = rr.program,
-           sr = this._gl.getUniformBlockIndex(pr, Lr);
-         this._gl.uniformBlockBinding(pr, sr, tr)
+       set AT(UU) {
+         this.setScale(UU)
```

#### 289. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1999-L2000` → after: `L2561-L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2561-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2561-L2562) · [Before (L1999-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L1999-L2000)

```diff
-       bindIndexBuffer(rr) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(rr, this._gl.ELEMENT_ARRAY_BUFFER)
+       get animationPropertiesOverride() {
+         return this._skeleton.animationPropertiesOverride
```

#### 290. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2002-L2003` → after: `L2564-L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2564-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2564-L2565) · [Before (L2002-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2002-L2003)

```diff
-       _bindBuffer(rr, Lr) {
-         (this._vaoRecordInProgress || this._currentBoundBuffer[Lr] !== rr) && (this._gl.bindBuffer(Lr, rr ? rr.underlyingResource : null), this._currentBoundBuffer[Lr] = rr)
+       _decompose() {
+         this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = DU.q.Zero(), this._localRotation = DU.h.Zero(), this.FRU = DU.q.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.FRU))
```

#### 291. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2005-L2006` → after: `L2567-L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2567-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2567-L2568) · [Before (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2005-L2006)

```diff
-       updateArrayBuffer(rr) {
-         this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, rr)
+       _compose() {
+         this._needToCompose && (this._localScaling ? (this._needToCompose = !1, DU.e.ComposeToRef(this._localScaling, this._localRotation, this.FRU, this._localMatrix)) : this._needToCompose = !1)
```

#### 292. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2008-L2012` → after: `L2570-L2573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2570-L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2570-L2573) · [Before (L2008-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2008-L2012)

```diff
-       _vertexAttribPointer(rr, Lr, tr, pr, sr, Kr, Cr) {
-         const br = this._currentBufferPointers[Lr];
-         if (!br) return;
-         let kr = !1;
-         br.active ? (br.buffer !== rr && (br.buffer = rr, kr = !0), br.size !== tr && (br.size = tr, kr = !0), br.type !== pr && (br.type = pr, kr = !0), br.normalized !== sr && (br.normalized = sr, kr = !0), br.stride !== Kr && (br.stride = Kr, kr = !0), br.offset !== Cr && (br. … [truncated]
+       RqU(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._bindMatrix.Av(UU), oU && this._updateAbsoluteBindMatrices(), yU ? this._matrix = UU : this.VDU()
```

#### 293. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2014-L2015` → after: `L2575-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2575-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2575-L2579) · [Before (L2014-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2014-L2015)

```diff
-       _bindIndexBufferWithCache(rr) {
-         null != rr && this._cachedIndexBuffer !== rr && (this._cachedIndexBuffer = rr, this.bindIndexBuffer(rr), this._uintIndicesCurrentlySet = rr.is32Bits)
+       _updateAbsoluteBindMatrices(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (UU || (UU = this._bindMatrix), this.parent ? UU.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Av(UU), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), oU)
+           for (let yU = 0; yU < this.children.length; yU++) this.children[yU]._updateAbsoluteBindMatrices();
+         this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
```

#### 294. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2017-L2030` → after: `L2581-L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2581-L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2581-L2582) · [Before (L2017-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2017-L2030)

```diff
-       _bindVertexBuffersAttributes(rr, Lr, tr) {
-         const pr = Lr.getAttributesNames();
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
-         for (let sr = 0; sr < pr.length; sr++) {
-           const Kr = Lr.getAttributeLocation(sr);
-           if (Kr >= 0) {
-             const Lr = pr[sr];
-             let Cr = null;
-             if (tr && (Cr = tr[Lr]), Cr || (Cr = rr[Lr]), !Cr) continue;
-             this._gl.enableVertexAttribArray(Kr), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Kr] = !0);
-             const br = Cr.getBuffer();
-             br && (this._vertexAttribPointer(br, Kr, Cr.getSize(), Cr.type, Cr.normalized, Cr.byteStride, Cr.byteOffset), Cr.getIsInstanced() && (this._gl.vertexAttribDivisor(Kr, Cr.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Kr), this … [truncated]
-           }
-         }
+       VDU() {
+         return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
```

#### 295. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2032-L2035` → after: `L2584-L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2584-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2584-L2585) · [Before (L2032-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2032-L2035)

```diff
-       recordVertexArrayObject(rr, Lr, tr, pr) {
-         const sr = this._gl.createVertexArray();
-         if (!sr) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(sr), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(rr, tr, pr), this.bindIndexBuffer(Lr), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), sr
+       _markAsDirtyAndCompose() {
+         this.VDU(), this._needToCompose = !0
```

#### 296. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2037-L2038` → after: `L2587-L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2587-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2587-L2588) · [Before (L2037-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2037-L2038)

```diff
-       bindVertexArrayObject(rr, Lr) {
-         this._cachedVertexArrayObject !== rr && (this._cachedVertexArrayObject = rr, this._gl.bindVertexArray(rr), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Lr && Lr.is32Bits, this._mustWipeVertexAttributes = !0)
+       _markAsDirtyAndDecompose() {
+         this.VDU(), this._needToDecompose = !0
```

#### 297. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2040-L2050` → after: `L2590-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2590-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2590-L2599) · [Before (L2040-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2040-L2050)

```diff
-       bindBuffersDirectly(rr, Lr, tr, pr, sr) {
-         if (this._cachedVertexBuffers !== rr || this._cachedEffectForVertexBuffers !== sr) {
-           this._cachedVertexBuffers = rr, this._cachedEffectForVertexBuffers = sr;
-           const Lr = sr.getAttributesCount();
-           this._unbindVertexArrayObject(), this.unbindAllAttributes();
-           let Kr = 0;
-           for (let Cr = 0; Cr < Lr; Cr++)
-             if (Cr < tr.length) {
-               const Lr = sr.getAttributeLocation(Cr);
-               Lr >= 0 && (this._gl.enableVertexAttribArray(Lr), this._vertexAttribArraysEnabled[Lr] = !0, this._vertexAttribPointer(rr, Lr, tr[Cr], this._gl.FLOAT, !1, pr, Kr)), Kr += 4 * tr[Cr]
-             }
+       _updatePosition(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const RU = this.getLocalMatrix();
+         if (0 == oU) qU ? (RU.addAtIndex(12, UU.x), RU.addAtIndex(13, UU.y), RU.addAtIndex(14, UU.z)) : RU.setTranslationFromFloats(UU.x, UU.y, UU.z);
+         else {
+           const oU = vU._TmpMats[0],
+             VU = vU._TmpVecs[0];
+           this.parent ? (oU.Av(this.parent.getAbsoluteMatrix()), yU && oU.multiplyToRef(yU.getWorldMatrix(), oU)) : DU.e.IdentityToRef(oU), qU && oU.setTranslationFromFloats(0, 0, 0), oU.invert(), DU.q.TransformCoordinatesToRef(UU, oU, VU), qU ? (RU.addAtIndex(12, VU.x), RU.addAt … [truncated]
```

#### 298. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2052` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2601) · [Before (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2052)

```diff
-         this._bindIndexBufferWithCache(Lr)
+         this._markAsDirtyAndDecompose()
```

#### 299. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2054-L2055` → after: `L2603-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2603-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2603-L2611) · [Before (L2054-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2054-L2055)

```diff
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       translate(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         this._updatePosition(UU, oU, yU, !0)
+       }
+       setPosition(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         this._updatePosition(UU, oU, yU, !1)
```

#### 300. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2057-L2058` → after: `L2613-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2613-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2613-L2614) · [Before (L2057-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2057-L2058)

```diff
-       bindBuffers(rr, Lr, tr, pr) {
-         this._cachedVertexBuffers === rr && this._cachedEffectForVertexBuffers === tr || (this._cachedVertexBuffers = rr, this._cachedEffectForVertexBuffers = tr, this._bindVertexBuffersAttributes(rr, tr, pr)), this._bindIndexBufferWithCache(Lr)
+       setAbsolutePosition(UU, oU) {
+         this.setPosition(UU, 1, oU)
```

#### 301. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2060-L2066` → after: `L2616-L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2616-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2616-L2623) · [Before (L2060-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2060-L2066)

```diff
-       unbindInstanceAttributes() {
-         let rr;
-         for (let Lr = 0, tr = this._currentInstanceLocations.length; Lr < tr; Lr++) {
-           const tr = this._currentInstanceBuffers[Lr];
-           rr != tr && tr.references && (rr = tr, this.bindArrayBuffer(tr));
-           const pr = this._currentInstanceLocations[Lr];
-           this._gl.vertexAttribDivisor(pr, 0)
+       scale(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const RU = this.getLocalMatrix(),
+           VU = vU._TmpMats[0];
+         DU.e.ScalingToRef(UU, oU, yU, VU), VU.multiplyToRef(RU, RU), VU.invert();
+         for (const DU of this.children) {
+           const qU = DU.getLocalMatrix();
+           qU.multiplyToRef(VU, qU), qU.multiplyAtIndex(12, UU), qU.multiplyAtIndex(13, oU), qU.multiplyAtIndex(14, yU), DU._markAsDirtyAndDecompose()
```

#### 302. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2068` → after: `L2625-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2625-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2625-L2626) · [Before (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2068)

```diff
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
+         if (this._markAsDirtyAndDecompose(), qU)
+           for (const DU of this.children) DU.scale(UU, oU, yU, qU)
```

#### 303. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2070-L2071` → after: `L2628-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2628-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2628-L2629) · [Before (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2070-L2071)

```diff
-       releaseVertexArrayObject(rr) {
-         this._gl.deleteVertexArray(rr)
+       setScale(UU) {
+         this._decompose(), this._localScaling.Av(UU), this._markAsDirtyAndCompose()
```

#### 304. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2073-L2074` → after: `L2631-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2631-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2631-L2632) · [Before (L2073-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2073-L2074)

```diff
-       _releaseBuffer(rr) {
-         return rr.references--, 0 === rr.references && (this._deleteBuffer(rr), !0)
+       getScale() {
+         return this._decompose(), this._localScaling
```

#### 305. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2076-L2077` → after: `L2634-L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2634-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2634-L2635) · [Before (L2076-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2076-L2077)

```diff
-       _deleteBuffer(rr) {
-         this._gl.deleteBuffer(rr.underlyingResource)
+       getScaleToRef(UU) {
+         this._decompose(), UU.Av(this._localScaling)
```

#### 306. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2079-L2085` → after: `L2637-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2637-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2637-L2647) · [Before (L2079-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2079-L2085)

```diff
-       updateAndBindInstancesBuffer(rr, Lr, tr) {
-         if (this.bindArrayBuffer(rr), Lr && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Lr), void 0 !== tr[0].index) this.bindInstancesBuffer(rr, tr, !0);
-         else
-           for (let pr = 0; pr < 4; pr++) {
-             const Lr = tr[pr];
-             this._vertexAttribArraysEnabled[Lr] || (this._gl.enableVertexAttribArray(Lr), this._vertexAttribArraysEnabled[Lr] = !0), this._vertexAttribPointer(rr, Lr, 4, this._gl.FLOAT, !1, 64, 16 * pr), this._gl.vertexAttribDivisor(Lr, 1), this._currentInstanceLocations.push(Lr) … [truncated]
-           }
+       setYawPitchRoll(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           RU = arguments.length > 4 ? arguments[4] : void 0;
+         if (0 === qU) {
+           const VU = vU._TmpQuat;
+           return DU.h.RotationYawPitchRollToRef(UU, oU, yU, VU), void this.setRotationQuaternion(VU, qU, RU)
+         }
+         const VU = vU._TmpMats[0];
+         if (!this._getAbsoluteInverseMatrixUnscaledToRef(VU, RU)) return;
+         const kU = vU._TmpMats[1];
+         DU.e.RotationYawPitchRollToRef(UU, oU, yU, kU), VU.multiplyToRef(kU, kU), this._rotateWithMatrix(kU, qU, RU)
```

#### 307. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2087-L2097` → after: `L2649-L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2649-L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2649-L2660) · [Before (L2087-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2087-L2097)

```diff
-       bindInstancesBuffer(rr, Lr) {
-         let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this.bindArrayBuffer(rr);
-         let pr = 0;
-         if (tr)
-           for (let sr = 0; sr < Lr.length; sr++) {
-             pr += 4 * Lr[sr].attributeSize
-           }
-         for (let sr = 0; sr < Lr.length; sr++) {
-           const tr = Lr[sr];
-           void 0 === tr.index && (tr.index = this._currentEffect.getAttributeLocationByName(tr.attributeName)), tr.index < 0 || (this._vertexAttribArraysEnabled[tr.index] || (this._gl.enableVertexAttribArray(tr.index), this._vertexAttribArraysEnabled[tr.index] = !0), this._vertex … [truncated]
+       rotate(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           qU = arguments.length > 3 ? arguments[3] : void 0;
+         const RU = vU._TmpMats[0];
+         RU.setTranslationFromFloats(0, 0, 0), DU.e.RotationAxisToRef(UU, oU, RU), this._rotateWithMatrix(RU, yU, qU)
+       }
+       setAxisAngle(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           qU = arguments.length > 3 ? arguments[3] : void 0;
+         if (0 === yU) {
+           const RU = vU._TmpQuat;
+           return DU.h.RotationAxisToRef(UU, oU, RU), void this.setRotationQuaternion(RU, yU, qU)
```

#### 308. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2100-L2103` → after: `L2667-L2670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2667-L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2667-L2670) · [Before (L2100-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2100-L2103)

```diff
-       disableInstanceAttributeByName(rr) {
-         if (!this._currentEffect) return;
-         const Lr = this._currentEffect.getAttributeLocationByName(rr);
-         this.disableInstanceAttribute(Lr)
+       setRotation(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         this.setYawPitchRoll(UU.y, UU.x, UU.z, oU, yU)
```

#### 309. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2105-L2108` → after: `L2672-L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2672-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2672-L2691) · [Before (L2105-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2105-L2108)

```diff
-       disableInstanceAttribute(rr) {
-         let Lr, tr = !1;
-         for (; - 1 !== (Lr = this._currentInstanceLocations.indexOf(rr));) this._currentInstanceLocations.splice(Lr, 1), this._currentInstanceBuffers.splice(Lr, 1), tr = !0;
-         tr && (this._gl.vertexAttribDivisor(rr, 0), this.disableAttributeByIndex(rr))
+       setRotationQuaternion(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         if (0 === oU) return this._decompose(), this._localRotation.Av(UU), void this._markAsDirtyAndCompose();
+         const qU = vU._TmpMats[0];
+         if (!this._getAbsoluteInverseMatrixUnscaledToRef(qU, yU)) return;
+         const RU = vU._TmpMats[1];
+         DU.e.FromQuaternionToRef(UU, RU), qU.multiplyToRef(RU, RU), this._rotateWithMatrix(RU, oU, yU)
+       }
+       setRotationMatrix(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         if (0 === oU) {
+           const qU = vU._TmpQuat;
+           return DU.h.FromRotationMatrixToRef(UU, qU), void this.setRotationQuaternion(qU, oU, yU)
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 310. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2110-L2111` → after: `L2693-L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2693-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2693-L2707) · [Before (L2110-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2110-L2111)

```diff
-       disableAttributeByIndex(rr) {
-         this._gl.disableVertexAttribArray(rr), this._vertexAttribArraysEnabled[rr] = !1, this._currentBufferPointers[rr].active = !1
+       _rotateWithMatrix(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         const qU = this.getLocalMatrix(),
+           RU = qU.m[12],
+           DU = qU.m[13],
+           VU = qU.m[14],
+           kU = this.getParent(),
+           MU = vU._TmpMats[3],
+           ZU = vU._TmpMats[4];
+         kU && 1 == oU ? (yU ? (MU.Av(yU.getWorldMatrix()), kU.getAbsoluteMatrix().multiplyToRef(MU, MU)) : MU.Av(kU.getAbsoluteMatrix()), ZU.Av(MU), ZU.invert(), qU.multiplyToRef(MU, qU), qU.multiplyToRef(UU, qU), qU.multiplyToRef(ZU, qU)) : 1 == oU && yU ? (MU.Av(yU.getWorldMatr … [truncated]
+       }
+       _getAbsoluteInverseMatrixUnscaledToRef(UU, oU) {
+         const yU = vU._TmpMats[2];
+         return UU.Av(this.getAbsoluteMatrix()), oU ? (UU.multiplyToRef(oU.getWorldMatrix(), UU), DU.e.ScalingToRef(oU.AT.x, oU.AT.y, oU.AT.z, yU)) : DU.e.IdentityToRef(yU), UU.invert(), !isNaN(UU.m[0]) && (yU.multiplyAtIndex(0, this._scalingDeterminant), UU.multiplyToRef(yU, UU), … [truncated]
```

#### 311. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2113-L2114` → after: `L2709-L2724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2709-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2709-L2724) · [Before (L2113-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2113-L2114)

```diff
-       draw(rr, Lr, tr, pr) {
-         this.drawElementsType(rr ? 0 : 1, Lr, tr, pr)
+       SF() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const yU = DU.q.Zero();
+         return this.getPositionToRef(UU, oU, yU), yU
+       }
+       getPositionToRef() {
+         let UU = arguments.length > 1 ? arguments[1] : void 0,
+           oU = arguments.length > 2 ? arguments[2] : void 0;
+         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
+           const UU = this.getLocalMatrix();
+           oU.x = UU.m[12], oU.y = UU.m[13], oU.z = UU.m[14]
+         } else {
+           const yU = vU._TmpMats[0].Av(this.getAbsoluteMatrix());
+           UU && yU.multiplyToRef(UU.getWorldMatrix(), yU), oU.x = yU.m[12], oU.y = yU.m[13], oU.z = yU.m[14]
+         }
```

#### 312. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2116-L2117` → after: `L2726-L2729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2726-L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2726-L2729) · [Before (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2116-L2117)

```diff
-       drawPointClouds(rr, Lr, tr) {
-         this.drawArraysType(2, rr, Lr, tr)
+       getAbsolutePosition() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         const oU = DU.q.Zero();
+         return this.getPositionToRef(1, UU, oU), oU
```

#### 313. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2119-L2120` → after: `L2731-L2732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2731-L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2731-L2732) · [Before (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2119-L2120)

```diff
-       drawUnIndexed(rr, Lr, tr, pr) {
-         this.drawArraysType(rr ? 0 : 1, Lr, tr, pr)
+       getAbsolutePositionToRef(UU, oU) {
+         this.getPositionToRef(1, UU, oU)
```

#### 314. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2122-L2127` → after: `L2734-L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2734-L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2734-L2743) · [Before (L2122-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2122-L2127)

```diff
-       drawElementsType(rr, Lr, tr, pr) {
-         this.applyStates(), this._reportDrawCall();
-         const sr = this._drawMode(rr),
-           Kr = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
-           Cr = this._uintIndicesCurrentlySet ? 4 : 2;
-         pr ? this._gl.drawElementsInstanced(sr, tr, Kr, Lr * Cr, pr) : this._gl.drawElements(sr, tr, Kr, Lr * Cr)
+       computeAbsoluteMatrices() {
+         if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
+         else {
+           this._absoluteMatrix.Av(this._localMatrix);
+           const UU = this._skeleton.getPoseMatrix();
+           UU && this._absoluteMatrix.multiplyToRef(UU, this._absoluteMatrix)
+         }
+         const UU = this.children,
+           oU = UU.length;
+         for (let yU = 0; yU < oU; yU++) UU[yU].computeAbsoluteMatrices()
```

#### 315. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2129-L2132` → after: `L2745-L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2745-L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2745-L2746) · [Before (L2129-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2129-L2132)

```diff
-       drawArraysType(rr, Lr, tr, pr) {
-         this.applyStates(), this._reportDrawCall();
-         const sr = this._drawMode(rr);
-         pr ? this._gl.drawArraysInstanced(sr, Lr, tr, pr) : this._gl.drawArrays(sr, Lr, tr)
+       computeAbsoluteTransforms() {
+         this.computeAbsoluteMatrices()
```

#### 316. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2134-L2152` → after: `L2748-L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2748-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2748-L2785) · [Before (L2134-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2134-L2152)

```diff
-       _drawMode(rr) {
-         switch (rr) {
-           case 0:
-           default:
-             return this._gl.TRIANGLES;
-           case 2:
-           case 3:
-             return this._gl.POINTS;
-           case 1:
-           case 4:
-             return this._gl.LINES;
-           case 5:
-             return this._gl.LINE_LOOP;
-           case 6:
-             return this._gl.LINE_STRIP;
-           case 7:
- ... (3 more removed lines; see GitHub link above)
+       roU(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const yU = DU.q.Zero();
+         return this.getDirectionToRef(UU, oU, yU), yU
+       }
+       getDirectionToRef(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         const qU = vU._TmpMats[0].Av(this.getAbsoluteMatrix());
+         oU && qU.multiplyToRef(oU.getWorldMatrix(), qU), DU.q.TransformNormalToRef(UU, qU, yU), yU.normalize()
+       }
+       getRotation() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const yU = DU.q.Zero();
+         return this.getRotationToRef(UU, oU, yU), yU
+ ... (22 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2155-L2179` → after: `L2788-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2788-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2788-L2801) · [Before (L2155-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2155-L2179)

```diff
-       _releaseEffect(rr) {
-         this._compiledEffects[rr._key] && delete this._compiledEffects[rr._key];
-         const Lr = rr.getPipelineContext();
-         Lr && this._deletePipelineContext(Lr)
-       }
-       _deletePipelineContext(rr) {
-         const Lr = rr;
-         Lr && Lr.program && (Lr.program.__SPECTOR_rebuildProgram = null, (0, Zr.m)(Lr), this._gl && (this._currentProgram === Lr.program && this._setProgram(null), this._gl.deleteProgram(Lr.program)))
-       }
-       _getGlobalDefines(rr) {
-         return (0, er.j)(rr, this.isNDCHalfZRange, this.GKr, this.useExactSrgbConversions)
-       }
-       createEffect(rr, Lr, tr, Kr, Cr, br, kr, Sr, Rr) {
-         let Nr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           yr = arguments.length > 10 ? arguments[10] : void 0;
-         const qr = "string" === typeof rr ? rr : rr.vertexToken || rr.vertexSource || rr.vertexElement || rr.vertex,
- ... (9 more removed lines; see GitHub link above)
+       getRotationMatrix() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 ? arguments[1] : void 0;
+         const yU = DU.e.Identity();
+         return this.getRotationMatrixToRef(UU, oU, yU), yU
+       }
+       getRotationMatrixToRef() {
+         let UU = arguments.length > 1 ? arguments[1] : void 0,
+           oU = arguments.length > 2 ? arguments[2] : void 0;
+         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(oU);
+         else {
+           const yU = vU._TmpMats[0],
+             qU = this.getAbsoluteMatrix();
+           UU ? qU.multiplyToRef(UU.getWorldMatrix(), yU) : yU.Av(qU), yU.multiplyAtIndex(0, this._scalingDeterminant), yU.multiplyAtIndex(1, this._scalingDeterminant), yU.multiplyAtIndex(2, this._scalingDeterminant), yU.getRotationMatrixToRef(oU)
```

#### 318. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2185-L2186` → after: `L2804-L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2804-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2804-L2813) · [Before (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2185-L2186)

```diff
-       _getShaderSource(rr) {
-         return this._gl.getShaderSource(rr)
+       getAbsolutePositionFromLocal(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const yU = DU.q.Zero();
+         return this.getAbsolutePositionFromLocalToRef(UU, oU, yU), yU
+       }
+       getAbsolutePositionFromLocalToRef(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         const qU = vU._TmpMats[0].Av(this.getAbsoluteMatrix());
+         oU && qU.multiplyToRef(oU.getWorldMatrix(), qU), DU.q.TransformCoordinatesToRef(UU, qU, yU)
```

#### 319. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2188-L2191` → after: `L2815-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2815-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2815-L2818) · [Before (L2188-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2188-L2191)

```diff
-       createRawShaderProgram(rr, Lr, tr, pr) {
-         let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const Cr = (0, sr.D)(this._gl);
-         return Cr._contextWasLost = this._contextWasLost, Cr.validateShaderPrograms = this.validateShaderPrograms, (0, sr.x)(rr, Lr, tr, pr || this._gl, Kr)
+       getLocalPositionFromAbsolute(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const yU = DU.q.Zero();
+         return this.getLocalPositionFromAbsoluteToRef(UU, oU, yU), yU
```

#### 320. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2193-L2196` → after: `L2820-L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2820-L2824) · [Before (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2193-L2196)

```diff
-       createShaderProgram(rr, Lr, tr, pr, Kr) {
-         let Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         const br = (0, sr.D)(this._gl);
-         return br._contextWasLost = this._contextWasLost, br.validateShaderPrograms = this.validateShaderPrograms, (0, sr.z)(rr, Lr, tr, pr, Kr || this._gl, Cr)
+       getLocalPositionFromAbsoluteToRef(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         const qU = vU._TmpMats[0].Av(this.getAbsoluteMatrix());
+         oU && qU.multiplyToRef(oU.getWorldMatrix(), qU), qU.invert(), DU.q.TransformCoordinatesToRef(UU, qU, yU)
```

#### 321. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2198-L2199` → after: `L2826-L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2826-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2826-L2827) · [Before (L2198-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2198-L2199)

```diff
-       inlineShaderCode(rr) {
-         return rr
+       setCurrentPoseAsRest() {
+         this.setRestMatrix(this.getLocalMatrix())
```

#### 322. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2201-L2203` → after: `L2829-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2829-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2829-L2834) · [Before (L2201-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2201-L2203)

```diff
-       createPipelineContext(rr) {
-         if (this._gl) {
-           (0, sr.D)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+       dispose() {
+         this._linkedTransformNode = null;
+         const UU = this._skeleton.bones.indexOf(this);
+         if (-1 !== UU && this._skeleton.bones.splice(UU, 1), this._parentNode && this._parentNode.children) {
+           const UU = this._parentNode.children,
+             oU = UU.indexOf(this); - 1 !== oU && UU.splice(oU, 1)
```

#### 323. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2205-L2206` → after: `L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2836) · [Before (L2205-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2205-L2206)

```diff
-         const Lr = (0, sr.t)(this._gl, rr);
-         return Lr.engine = this, Lr
+         super.dispose()
```

#### 324. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2208-L2211` → after: `L2838-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2838-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2838-L2957) · [Before (L2208-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2208-L2211)

```diff
-       createMaterialContext() {}
-       createDrawContext() {}
-       _finalizePipelineContext(rr) {
-         return (0, sr.k)(rr, this._gl, this.validateShaderPrograms)
+     }
+     vU._TmpVecs = (0, xU.c)(2, DU.q.Zero), vU._TmpQuat = DU.h.Identity(), vU._TmpMats = (0, xU.c)(5, DU.e.Identity), (bU = vU.prototype).copyAnimationRange ?? (bU.copyAnimationRange = (0, zU.h)("Bone", "copyAnimationRange"));
+     var tU = yU(43476);
+     let gU = !1;
+     var LU = yU(43351),
+       IU = yU(43693),
+       BU = yU(43704),
+       jU = yU(43699),
+       SU = yU(43512);
+ 
+     function dU(UU, oU) {
+       const yU = (0, PU.RandomRange)(0, 1);
+       nU.e.LerpToRef(oU.color1, oU.color2, yU, UU.color)
+     }
+ 
+     function uU(UU, oU) {
+ ... (104 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2213-L2215` → after: `L2959-L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2959-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L2959-L3050) · [Before (L2213-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2213-L2215)

```diff
-       _preparePipelineContextAsync(rr, Lr, tr, pr, Kr, Cr, br, kr, Sr, Rr, Nr) {
-         const yr = (0, sr.D)(this._gl);
-         return yr._contextWasLost = this._contextWasLost, yr.validateShaderPrograms = this.validateShaderPrograms, yr._createShaderProgramInjection = this._createShaderProgram.bind(this), yr.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), yr.createShader … [truncated]
+     }
+ 
+     function po(UU, oU) {
+       oU.gravity.scaleToRef(oU._tempScaledUpdateSpeed, oU._scaledGravity), UU.direction.addInPlace(oU._scaledGravity)
+     }
+ 
+     function mo(UU, oU) {
+       UU.size = (0, PU.RandomRange)(oU.minSize, oU.maxSize), UU.scale.KqU((0, PU.RandomRange)(oU.minScaleX, oU.maxScaleX), (0, PU.RandomRange)(oU.minScaleY, oU.maxScaleY))
+     }
+ 
+     function Co(UU, oU) {
+       UU._properties.currentSizeGradient = oU._sizeGradients[0], UU._properties.currentSize1 = UU._properties.currentSizeGradient.getFactor(), UU.size = UU._properties.currentSize1, oU._sizeGradients.length > 1 ? UU._properties.currentSize2 = oU._sizeGradients[1].getFactor() : UU … [truncated]
+     }
+ 
+     function wo(UU, oU) {
+       const yU = oU._actualFrame / oU.targetStopDuration;
+ ... (76 more added lines; see GitHub link above)
```

#### 326. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2217-L2219` → after: `L3052-L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3052-L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3052-L3053) · [Before (L2217-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2217-L2219)

```diff
-       _createShaderProgram(rr, Lr, tr, pr) {
-         let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         return (0, sr.c)(rr, Lr, tr, pr, Kr)
+       set startDirectionFunction(UU) {
+         this._startDirectionFunction !== UU && (this._startDirectionFunction = UU, this._directionCreation.process = UU ? Uo : fU)
```

#### 327. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2221-L2222` → after: `L3055-L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3055-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3055-L3056) · [Before (L2221-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2221-L2222)

```diff
-       _isRenderingStateCompiled(rr) {
-         return !this._isDisposed && (0, sr.l)(rr, this._gl, this.validateShaderPrograms)
+       get startPositionFunction() {
+         return this._startPositionFunction
```

#### 328. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2224-L2225` → after: `L3058-L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3058-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3058-L3059) · [Before (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2224-L2225)

```diff
-       _executeWhenRenderingStateIsCompiled(rr, Lr) {
-         (0, sr.g)(rr, Lr)
+       set startPositionFunction(UU) {
+         this._startPositionFunction !== UU && (this._startPositionFunction = UU, this._positionCreation.process = UU ? ko : Vo)
```

#### 329. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2227-L2231` → after: `L3061-L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3061-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3061-L3062) · [Before (L2227-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2227-L2231)

```diff
-       getUniforms(rr, Lr) {
-         const tr = new Array,
-           pr = rr;
-         for (let sr = 0; sr < Lr.length; sr++) tr.push(this._gl.getUniformLocation(pr.program, Lr[sr]));
-         return tr
+       set onDispose(UU) {
+         this._onDisposeObserver && this.fW.remove(this._onDisposeObserver), this._onDisposeObserver = this.fW.add(UU)
```

#### 330. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2233-L2241` → after: `L3064-L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3064-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3064-L3065) · [Before (L2233-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2233-L2241)

```diff
-       getAttributes(rr, Lr) {
-         const tr = [],
-           pr = rr;
-         for (let Kr = 0; Kr < Lr.length; Kr++) try {
-           tr.push(this._gl.getAttribLocation(pr.program, Lr[Kr]))
-         } catch (sr) {
-           tr.push(-1)
-         }
-         return tr
+       get FQ() {
+         return this._isDisposed
```

#### 331. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2243-L2244` → after: `L3067-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3067-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3067-L3092) · [Before (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2243-L2244)

```diff
-       enableEffect(rr) {
-         (rr = null !== rr && (0, Cr.e)(rr) ? rr.effect : rr) && rr !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(rr), this._currentEffect = rr, rr.onBind && rr.onBind(rr), rr._onBindObservable && rr._onBindObservable.notifyObse … [truncated]
+       get useRampGradients() {
+         return this._useRampGradients
+       }
+       set useRampGradients(UU) {
+         this._useRampGradients !== UU && (this._useRampGradients = UU, this._resetEffect(), UU ? (this._rampCreation = {
+           process: Fo,
+           previousItem: null,
+           nextItem: null
+         }, Qo(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
+           process: eo,
+           previousItem: null,
+           nextItem: null
+         }, Qo(this._remapGradientProcessing, this._gravityProcessing))) : (Ao(this._rampCreation), Ao(this._remapGradientProcessing)))
+       }
+       get isLocal() {
+         return this._isLocal
+ ... (10 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2246-L2247` → after: `L3094-L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3094-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3094-L3095) · [Before (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2246-L2247)

```diff
-       setInt(rr, Lr) {
-         return !!rr && (this._gl.uniform1i(rr, Lr), !0)
+       get shaderLanguage() {
+         return this._shaderLanguage
```

#### 333. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2249-L2250` → after: `L3097-L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3097-L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3097-L3098) · [Before (L2249-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2249-L2250)

```diff
-       setInt2(rr, Lr, tr) {
-         return !!rr && (this._gl.uniform2i(rr, Lr, tr), !0)
+       get _isAnimationSheetEnabled() {
+         return this._animationSheetEnabled
```

#### 334. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2252-L2253` → after: `L3100-L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3100-L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3100-L3105) · [Before (L2252-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2252-L2253)

```diff
-       setInt3(rr, Lr, tr, pr) {
-         return !!rr && (this._gl.uniform3i(rr, Lr, tr, pr), !0)
+       set _isAnimationSheetEnabled(UU) {
+         this._animationSheetEnabled !== UU && (this._animationSheetEnabled = UU, UU ? (this._sheetCreation = {
+           process: Go,
+           previousItem: null,
+           nextItem: null
+         }, Qo(this._sheetCreation, this._colorDeadCreation)) : Ao(this._sheetCreation), this._reset())
```

#### 335. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2255-L2256` → after: `L3107-L3108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3107-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3107-L3108) · [Before (L2255-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2255-L2256)

```diff
-       setInt4(rr, Lr, tr, pr, sr) {
-         return !!rr && (this._gl.uniform4i(rr, Lr, tr, pr, sr), !0)
+       getActiveCount() {
+         return this._particles.length
```

#### 336. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2258-L2259` → after: `L3110-L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3110-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3110-L3111) · [Before (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2258-L2259)

```diff
-       setIntArray(rr, Lr) {
-         return !!rr && (this._gl.uniform1iv(rr, Lr), !0)
+       getClassName() {
+         return "ParticleSystem"
```

#### 337. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2261-L2262` → after: `L3113-L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3113-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3113-L3114) · [Before (L2261-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2261-L2262)

```diff
-       setIntArray2(rr, Lr) {
-         return !(!rr || Lr.length % 2 !== 0) && (this._gl.uniform2iv(rr, Lr), !0)
+       isStopping() {
+         return this._stopped && this.isAlive()
```

#### 338. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2264-L2265` → after: `L3116-L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3116-L3118) · [Before (L2264-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2264-L2265)

```diff
-       setIntArray3(rr, Lr) {
-         return !(!rr || Lr.length % 3 !== 0) && (this._gl.uniform3iv(rr, Lr), !0)
+       getCustomEffect() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._customWrappers[UU]?.effect ?? this._customWrappers[0].effect
```

#### 339. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2267-L2268` → after: `L3120-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3120-L3122) · [Before (L2267-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2267-L2268)

```diff
-       setIntArray4(rr, Lr) {
-         return !(!rr || Lr.length % 4 !== 0) && (this._gl.uniform4iv(rr, Lr), !0)
+       _getCustomDrawWrapper() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._customWrappers[UU] ?? this._customWrappers[0]
```

#### 340. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2270-L2271` → after: `L3124-L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3124-L3126) · [Before (L2270-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2270-L2271)

```diff
-       setUInt(rr, Lr) {
-         return !!rr && (this._gl.uniform1ui(rr, Lr), !0)
+       setCustomEffect(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this._customWrappers[oU] = new IU.d(this._engine), this._customWrappers[oU].effect = UU, this._customWrappers[oU].drawContext && (this._customWrappers[oU].drawContext.useInstancing = this._useInstancing)
```

#### 341. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2273-L2274` → after: `L3128-L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3128-L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3128-L3129) · [Before (L2273-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2273-L2274)

```diff
-       setUInt2(rr, Lr, tr) {
-         return !!rr && (this._gl.uniform2ui(rr, Lr, tr), !0)
+       get onBeforeDrawParticlesObservable() {
+         return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new RU.e), this._onBeforeDrawParticlesObservable
```

#### 342. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2276-L2277` → after: `L3131-L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3131-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3131-L3132) · [Before (L2276-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2276-L2277)

```diff
-       setUInt3(rr, Lr, tr, pr) {
-         return !!rr && (this._gl.uniform3ui(rr, Lr, tr, pr), !0)
+       get vertexShaderName() {
+         return "particles"
```

#### 343. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2279-L2280` → after: `L3134-L3135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3134-L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3134-L3135) · [Before (L2279-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2279-L2280)

```diff
-       setUInt4(rr, Lr, tr, pr, sr) {
-         return !!rr && (this._gl.uniform4ui(rr, Lr, tr, pr, sr), !0)
+       get vertexBuffers() {
+         return this._vertexBuffers
```

#### 344. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2282-L2283` → after: `L3137-L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3137-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3137-L3138) · [Before (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2282-L2283)

```diff
-       setUIntArray(rr, Lr) {
-         return !!rr && (this._gl.uniform1uiv(rr, Lr), !0)
+       get indexBuffer() {
+         return this._indexBuffer
```

#### 345. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2285-L2286` → after: `L3140-L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3140-L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3140-L3141) · [Before (L2285-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2285-L2286)

```diff
-       setUIntArray2(rr, Lr) {
-         return !(!rr || Lr.length % 2 !== 0) && (this._gl.uniform2uiv(rr, Lr), !0)
+       get noiseTexture() {
+         return this._noiseTexture
```

#### 346. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2288-L2289` → after: `L3143-L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3143-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3143-L3155) · [Before (L2288-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2288-L2289)

```diff
-       setUIntArray3(rr, Lr) {
-         return !(!rr || Lr.length % 3 !== 0) && (this._gl.uniform3uiv(rr, Lr), !0)
+       set noiseTexture(UU) {
+         if (this.noiseTexture !== UU) {
+           if (this._noiseTexture = UU, !UU) return Ao(this._noiseCreation), void Ao(this._noiseProcessing);
+           this._noiseCreation = {
+             process: ho,
+             previousItem: null,
+             nextItem: null
+           }, Qo(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
+             process: Po,
+             previousItem: null,
+             nextItem: null
+           }, Qo(this._noiseProcessing, this._positionProcessing)
+         }
```

#### 347. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2291-L2292` → after: `L3157-L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3157-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3157-L3367) · [Before (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2291-L2292)

```diff
-       setUIntArray4(rr, Lr) {
-         return !(!rr || Lr.length % 4 !== 0) && (this._gl.uniform4uiv(rr, Lr), !0)
+       constructor(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           kU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
+           ZU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         gU || (gU = !0, HU(tU.i, vU)), (0, LU.c)(), super(UU), this._emitterInverseWorldMatrix = DU.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new DU.q, this.fW = new RU.e, this.onStoppedObservable = new  … [truncated]
+           const oU = this._particles.pop();
+           oU !== UU && oU.copyTo(UU), oU.metadata = null, this._stockParticles.push(oU)
+         }, this._createParticle = () => {
+           let UU;
+           return 0 !== this._stockParticles.length ? (UU = this._stockParticles.pop(), UU._reset()) : UU = new aU(this), this._prepareParticle(UU), UU
+         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = oU, this._epsilon = kU, yU && "Scene" !== yU.getClassName() ? (this._engine = yU, this.defaultProjectionMatrix = DU.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = yU || MU. … [truncated]
+           process: ro,
+           previousItem: null,
+           nextItem: null
+         }, this._positionCreation = {
+ ... (195 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2294-L2295` → after: `L3369-L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3369-L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3369-L3370) · [Before (L2294-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2294-L2295)

```diff
-       setArray(rr, Lr) {
-         return !!rr && (!(Lr.length < 1) && (this._gl.uniform1fv(rr, Lr), !0))
+       getRampGradients() {
+         return this._rampGradients
```

#### 349. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2297-L2298` → after: `L3372-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3372-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3372-L3373) · [Before (L2297-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2297-L2298)

```diff
-       setArray2(rr, Lr) {
-         return !(!rr || Lr.length % 2 !== 0) && (this._gl.uniform2fv(rr, Lr), !0)
+       forceRefreshGradients() {
+         this._syncRampGradientTexture()
```

#### 350. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2300-L2301` → after: `L3375-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3375-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3375-L3376) · [Before (L2300-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2300-L2301)

```diff
-       setArray3(rr, Lr) {
-         return !(!rr || Lr.length % 3 !== 0) && (this._gl.uniform3fv(rr, Lr), !0)
+       _syncRampGradientTexture() {
+         this._rampGradients && (this._rampGradients.sort(((UU, oU) => UU.gradient < oU.gradient ? -1 : UU.gradient > oU.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
```

#### 351. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2303-L2304` → after: `L3378-L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3378-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3378-L3381) · [Before (L2303-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2303-L2304)

```diff
-       setArray4(rr, Lr) {
-         return !(!rr || Lr.length % 4 !== 0) && (this._gl.uniform4fv(rr, Lr), !0)
+       addRampGradient(UU, oU) {
+         this._rampGradients || (this._rampGradients = []);
+         const yU = new qU.e(UU, oU);
+         return this._rampGradients.push(yU), this._syncRampGradientTexture(), this
```

#### 352. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2306-L2307` → after: `L3383-L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3383-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3383-L3384) · [Before (L2306-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2306-L2307)

```diff
-       setMatrices(rr, Lr) {
-         return !!rr && (this._gl.uniformMatrix4fv(rr, !1, Lr), !0)
+       removeRampGradient(UU) {
+         return this._removeGradientAndTexture(UU, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
```

#### 353. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2309-L2310` → after: `L3386-L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3386-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3386-L3389) · [Before (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2309-L2310)

```diff
-       setMatrix3x3(rr, Lr) {
-         return !!rr && (this._gl.uniformMatrix3fv(rr, !1, Lr), !0)
+       addColorGradient(UU, oU, yU) {
+         this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = XU, this._colorProcessing.process = EU);
+         const RU = new qU.b(UU, oU, yU);
+         return this._colorGradients.push(RU), this._colorGradients.sort(((UU, oU) => UU.gradient < oU.gradient ? -1 : UU.gradient > oU.gradient ? 1 : 0)), this
```

#### 354. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2312-L2313` → after: `L3391-L3401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3391-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3391-L3401) · [Before (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2312-L2313)

```diff
-       setMatrix2x2(rr, Lr) {
-         return !!rr && (this._gl.uniformMatrix2fv(rr, !1, Lr), !0)
+       removeColorGradient(UU) {
+         if (!this._colorGradients) return this;
+         let oU = 0;
+         for (const yU of this._colorGradients) {
+           if (yU.gradient === UU) {
+             this._colorGradients.splice(oU, 1);
+             break
+           }
+           oU++
+         }
+         return 0 === this._colorGradients.length && (this._colorCreation.process = dU, this._colorProcessing.process = WU), this
```

#### 355. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2315-L2316` → after: `L3403-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3403-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3403-L3409) · [Before (L2315-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2315-L2316)

```diff
-       setFloat(rr, Lr) {
-         return !!rr && (this._gl.uniform1f(rr, Lr), !0)
+       resetDrawCache() {
+         if (this._drawWrappers) {
+           for (const UU of this._drawWrappers)
+             if (UU)
+               for (const oU of UU) oU?.dispose();
+           this._drawWrappers = []
+         }
```

#### 356. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2318-L2319` → after: `L3411-L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3411-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3411-L3412) · [Before (L2318-L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2318-L2319)

```diff
-       setFloat2(rr, Lr, tr) {
-         return !!rr && (this._gl.uniform2f(rr, Lr, tr), !0)
+       _fetchR(UU, oU, yU, qU, RU) {
+         return RU[4 * (((UU = .5 * Math.abs(UU) + .5) * yU % yU | 0) + ((oU = .5 * Math.abs(oU) + .5) * qU % qU | 0) * yU)] / 255
```

#### 357. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2321-L2322` → after: `L3414-L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3414-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3414-L3415) · [Before (L2321-L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2321-L2322)

```diff
-       setFloat3(rr, Lr, tr, pr) {
-         return !!rr && (this._gl.uniform3f(rr, Lr, tr, pr), !0)
+       _reset() {
+         this._resetEffect()
```

#### 358. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2324-L2325` → after: `L3417-L3418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3417-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3417-L3418) · [Before (L2324-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2324-L2325)

```diff
-       setFloat4(rr, Lr, tr, pr, sr) {
-         return !!rr && (this._gl.uniform4f(rr, Lr, tr, pr, sr), !0)
+       _resetEffect() {
+         this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayO … [truncated]
```

#### 359. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2327-L2331` → after: `L3420-L3485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3420-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3420-L3485) · [Before (L2327-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2327-L2331)

```diff
-       _applyColorWriteState() {
-         if (this._colorWriteChanged) {
-           this._colorWriteChanged = !1;
-           const rr = this._colorWrite;
-           this._gl.colorMask(rr, rr, rr, rr)
+       _createVertexBuffers() {
+         this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertex … [truncated]
+         const UU = this._engine,
+           oU = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
+         this._vertexData = new Float32Array(this._capacity * oU), this._vertexBuffer = new VU.e(UU, this._vertexData, !0, oU);
+         let yU = 0;
+         const qU = this._vertexBuffer.createVertexBuffer(VU.n.PositionKind, yU, 3, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[VU.n.PositionKind] = qU, yU += 3;
+         const RU = this._vertexBuffer.createVertexBuffer(VU.n.ColorKind, yU, 4, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[VU.n.ColorKind] = RU, yU += 4;
+         const DU = this._vertexBuffer.createVertexBuffer("angle", yU, 1, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers.angle = DU, yU += 1;
+         const kU = this._vertexBuffer.createVertexBuffer("size", yU, 2, this._vertexBufferSize, this._useInstancing);
+         if (this._vertexBuffers.size = kU, yU += 2, this._isAnimationSheetEnabled) {
+           const UU = this._vertexBuffer.createVertexBuffer("cellIndex", yU, 1, this._vertexBufferSize, this._useInstancing);
+           this._vertexBuffers.cellIndex = UU, yU += 1
+ ... (50 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2334-L2335` → after: `L3489-L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3489-L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3489-L3491) · [Before (L2334-L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2334-L2335)

```diff
-       applyStates() {
-         this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._a … [truncated]
+       stop() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(UU))
```

#### 361. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2337-L2338` → after: `L3493-L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3493-L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3493-L3508) · [Before (L2337-L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2337-L2338)

```diff
-       wipeCaches(rr) {
-         this.preventCacheWipeBetweenFrames && !rr || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), rr && (this._currentProgram = null, this.resetTexture … [truncated]
+       _postStop(UU) {}
+       reset() {
+         this._stockParticles.length = 0, this._particles.length = 0
+       }
+       _appendParticleVertex(UU, oU, yU, qU) {
+         let RU = UU * this._vertexBufferSize;
+         const VU = DU.l.cp[0].Av(this._scene?.floatingOriginOffset || DU.q.ZeroReadOnly);
+         if (this._vertexData[RU++] = oU.position.x + this.worldOffset.x - VU.x, this._vertexData[RU++] = oU.position.y + this.worldOffset.y - VU.y, this._vertexData[RU++] = oU.position.z + this.worldOffset.z - VU.z, this._vertexData[RU++] = oU.color.r, this._vertexData[RU++] = oU … [truncated]
+         else if (oU._properties.initialDirection) {
+           let UU = oU._properties.initialDirection;
+           this.isLocal && (DU.q.TransformNormalToRef(UU, this._emitterWorldMatrix, DU.l.cp[0]), UU = DU.l.cp[0]), 0 === UU.x && 0 === UU.z && (UU.x = .001), this._vertexData[RU++] = UU.x, this._vertexData[RU++] = UU.y, this._vertexData[RU++] = UU.z
+         } else {
+           let UU = oU.direction;
+           this.isLocal && (DU.q.TransformNormalToRef(UU, this._emitterWorldMatrix, DU.l.cp[0]), UU = DU.l.cp[0]), 0 === UU.x && 0 === UU.z && (UU.x = .001), this._vertexData[RU++] = UU.x, this._vertexData[RU++] = UU.y, this._vertexData[RU++] = UU.z
+         }
+         this._useRampGradients && oU.remapData && (this._vertexData[RU++] = oU.remapData.x, this._vertexData[RU++] = oU.remapData.y, this._vertexData[RU++] = oU.remapData.z, this._vertexData[RU++] = oU.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 ===  … [truncated]
```

#### 362. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2340-L2432` → after: `L3510-L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3510-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3510-L3517) · [Before (L2340-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2340-L2432)

```diff
-       _getSamplingParameters(rr, Lr) {
-         const tr = this._gl;
-         let pr = tr.NEAREST,
-           sr = tr.NEAREST,
-           Kr = !1;
-         switch (rr) {
-           case 11:
-             pr = tr.LINEAR, sr = Lr ? tr.LINEAR_MIPMAP_NEAREST : tr.LINEAR;
-             break;
-           case 3:
-             pr = tr.LINEAR, Kr = !0, sr = Lr ? tr.LINEAR_MIPMAP_LINEAR : tr.LINEAR;
-             break;
-           case 8:
-             Kr = !0, pr = tr.NEAREST, sr = Lr ? tr.NEAREST_MIPMAP_LINEAR : tr.NEAREST;
-             break;
-           case 4:
- ... (77 more removed lines; see GitHub link above)
+       _prepareParticle(UU) {}
+       _createNewOnes(UU) {
+         let oU;
+         for (let yU = 0; yU < UU && this._particles.length !== this._capacity; yU++) {
+           oU = this._createParticle(), this._particles.push(oU);
+           let UU = this._createQueueStart;
+           for (; UU;) UU.process(oU, this), UU = UU.nextItem;
+           oU._inheritParticleInfoToSubEmitters()
```

#### 363. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2436-L2477` → after: `L3520-L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3520-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3520-L3526) · [Before (L2436-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2436-L2477)

```diff
-       _getUseSRGBBuffer(rr, Lr) {
-         return rr && this._caps.supportSRGBBuffers && (this.Ea > 1 || Lr)
-       }
-       createTexture(rr, Lr, tr, pr) {
-         var sr = this;
-         let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           kr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           Sr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-           Rr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           Nr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           yr = arguments.length > 11 ? arguments[11] : void 0,
-           qr = arguments.length > 12 ? arguments[12] : void 0,
-           Br = arguments.length > 13 ? arguments[13] : void 0,
-           er = arguments.length > 14 ? arguments[14] : void 0;
- ... (26 more removed lines; see GitHub link above)
+       _update(UU) {
+         if (this._alive = this._particles.length > 0, this.emitter.position) {
+           const UU = this.emitter;
+           this._emitterWorldMatrix = UU.getWorldMatrix()
+         } else {
+           const UU = this.emitter;
+           this._emitterWorldMatrix = DU.e.Translation(UU.x, UU.y, UU.z)
```

#### 364. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2480-L2488` → after: `L3530-L3535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3530-L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3530-L3535) · [Before (L2480-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2480-L2488)

```diff
-       _rescaleTexture(rr, Lr, tr, pr, sr) {}
-       _unpackFlipY(rr) {
-         this._unpackFlipYCached !== rr && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, rr ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = rr))
-       }
-       _getUnpackAlignement() {
-         return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
-       }
-       _getTextureTarget(rr) {
-         return rr.isCube ? this._gl.TEXTURE_CUBE_MAP : rr.is3D ? this._gl.TEXTURE_3D : rr.is2DArray || rr.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
+       static _GetAttributeNamesOrOptions() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const qU = [VU.n.PositionKind, VU.n.ColorKind, "angle", "offset", "size"];
+         return UU && qU.push("cellIndex"), oU || qU.push("direction"), yU && qU.push("remapData"), qU
```

#### 365. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2490-L2494` → after: `L3537-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3537-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3537-L3542) · [Before (L2490-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2490-L2494)

```diff
-       updateTextureSamplingMode(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const pr = this._getTextureTarget(Lr),
-           sr = this._getSamplingParameters(rr, Lr.useMipMaps || tr);
-         this._setTextureParameterInteger(pr, this._gl.TEXTURE_MAG_FILTER, sr.mag, Lr), this._setTextureParameterInteger(pr, this._gl.TEXTURE_MIN_FILTER, sr.min), tr && sr.hasMipMaps && (Lr.generateMipMaps = !0, this._gl.generateMipmap(pr)), this._bindTextureDirectly(pr, null), Lr … [truncated]
+       static _GetEffectCreationOptions() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const qU = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
+         return (0, BU.e)(qU), UU && qU.push("particlesInfos"), oU && qU.push("logarithmicDepthConstant"), yU && (qU.push("vFogInfos"), qU.push("vFogColor")), qU
```

#### 366. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2496-L2565` → after: `L3544-L3548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3544-L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3544-L3548) · [Before (L2496-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2496-L2565)

```diff
-       updateTextureDimensions(rr, Lr, tr) {}
-       updateTextureWrappingMode(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const sr = this._getTextureTarget(rr);
-         null !== Lr && (this._setTextureParameterInteger(sr, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Lr), rr), rr._cachedWrapU = Lr), null !== tr && (this._setTextureParameterInteger(sr, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(tr), rr), rr._cachedWrapV = tr),  … [truncated]
-       }
-       _uploadCompressedDataToTextureDirectly(rr, Lr, tr, pr, sr) {
-         let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const br = this._gl;
-         let kr = br.TEXTURE_2D;
-         if (rr.isCube && (kr = br.TEXTURE_CUBE_MAP_POSITIVE_X + Kr), rr._useSRGBBuffer) switch (Lr) {
-           case 37492:
-           case 36196:
-             this._caps.etc2 ? Lr = br.COMPRESSED_SRGB8_ETC2 : rr._useSRGBBuffer = !1;
- ... (54 more removed lines; see GitHub link above)
+       fillDefines(UU, oU) {
+         let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this._scene && ((0, BU.p)(this, this._scene, UU), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && UU.push("#define FOG")), this._isAnimationSheetEnabled && UU.push("#define ANIMATESHEET"), this.useLogarithmicDepth && UU.push("#define LOGARITHMI … [truncated]
+           case 2:
+             UU.push("#define BILLBOARDY");
```

#### 367. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2567-L2568` → after: `L3550-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3550-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3550-L3552) · [Before (L2567-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2567-L2568)

```diff
-           case 33779:
-             this._caps.s3tc_srgb ? Lr = br.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : rr._useSRGBBuffer = !1;
+           case 8:
+           case 9:
+             UU.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && UU.push("#define BILLBOARDSTRETCHED_LOCAL");
```

#### 368. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2570-L2571` → after: `L3554-L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3554-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3554-L3555) · [Before (L2570-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2570-L2571)

```diff
-           default:
-             rr._useSRGBBuffer = !1
+           case 7:
+             UU.push("#define BILLBOARDMODE_ALL")
```

#### 369. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2573-L2576` → after: `L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3557) · [Before (L2573-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2573-L2576)

```diff
-         if (rr.generateMipMaps) {
-           const Kr = rr._hardwareTexture;
-           Kr.memoryAllocated || (br.texStorage2D(rr.isCube ? br.TEXTURE_CUBE_MAP : br.TEXTURE_2D, Math.floor(Math.log2(Math.max(tr, pr))) + 1, Lr, rr.width, rr.height), Kr.memoryAllocated = !0), this._gl.compressedTexSubImage2D(kr, Cr, 0, 0, tr, pr, Lr, sr)
-         } else this._gl.compressedTexImage2D(kr, Cr, Lr, tr, pr, 0, sr)
+         yU && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), UU.push(this._imageProcessingConfigurationDefines.toString()))
```

#### 370. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2578-L2613` → after: `L3559-L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3559-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3559-L3560) · [Before (L2578-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2578-L2613)

```diff
-       _uploadDataToTextureDirectly(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           sr = arguments.length > 4 ? arguments[4] : void 0,
-           Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const Cr = this._gl,
-           br = this._getWebGLTextureType(rr.type),
-           kr = this._getInternalFormat(rr.format),
-           Sr = void 0 === sr ? this._getRGBABufferInternalSizedFormat(rr.type, rr.format, rr._useSRGBBuffer) : this._getInternalFormat(sr, rr._useSRGBBuffer);
-         this._unpackFlipY(rr.invertY);
-         let Rr = Cr.TEXTURE_2D;
-         rr.isCube && (Rr = Cr.TEXTURE_CUBE_MAP_POSITIVE_X + tr);
-         const Nr = Math.round(Math.log(rr.width) * Math.LOG2E),
-           yr = Math.round(Math.log(rr.height) * Math.LOG2E),
-           qr = Kr ? rr.width : Math.pow(2, Math.max(Nr - pr, 0)),
-           Br = Kr ? rr.height : Math.pow(2, Math.max(yr - pr, 0));
- ... (20 more removed lines; see GitHub link above)
+       fillUniformsAttributesAndSamplerNames(UU, oU, yU) {
+         oU.push(...bo._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), UU.push(...bo._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDep … [truncated]
```

#### 371. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2615-L2676` → after: `L3562-L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3562-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3562-L3596) · [Before (L2615-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2615-L2676)

```diff
-       _prepareWebGLTextureContinuation(rr, Lr, tr, pr, sr) {
-         const Kr = this._gl;
-         if (!Kr) return;
-         const Cr = this._getSamplingParameters(sr, !tr);
-         Kr.texParameteri(Kr.TEXTURE_2D, Kr.TEXTURE_MAG_FILTER, Cr.mag), Kr.texParameteri(Kr.TEXTURE_2D, Kr.TEXTURE_MIN_FILTER, Cr.min), tr || pr || Kr.generateMipmap(Kr.TEXTURE_2D), this._bindTextureDirectly(Kr.TEXTURE_2D, null), Lr && Lr.removePendingData(rr), rr.onLoadedObserva … [truncated]
-       }
-       _prepareWebGLTexture(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
-         const Rr = this.getCaps().maxTextureSize,
-           Nr = Math.min(Rr, this.needPOTTextures ? (0, qr.d)(pr.width, Rr) : pr.width),
-           yr = Math.min(Rr, this.needPOTTextures ? (0, qr.d)(pr.height, Rr) : pr.height),
-           Br = this._gl;
-         Br && (rr._hardwareTexture ? (this._bindTextureDirectly(Br.TEXTURE_2D, rr, !0), this._unpackFlipY(void 0 === sr || !!sr), rr.baseWidth = pr.width, rr.baseHeight = pr.height, rr.width = Nr, rr.height = yr, rr.isReady = !0, rr.type = -1 !== rr.type ? rr.type : 0, rr.format  … [truncated]
-           this._prepareWebGLTextureContinuation(rr, tr, Kr, Cr, kr)
-         })) || this._prepareWebGLTextureContinuation(rr, tr, Kr, Cr, kr)) : tr && tr.removePendingData(rr))
-       }
-       _getInternalFormatFromDepthTextureFormat(rr, Lr, tr) {
- ... (46 more removed lines; see GitHub link above)
+       _getWrapper(UU) {
+         var oU;
+         const yU = this._getCustomDrawWrapper(UU);
+         if (yU?.effect) return yU;
+         const qU = [];
+         this.fillDefines(qU, UU);
+         const DU = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
+           VU = Ho.b._PrepareStringDefines(DU, qU),
+           kU = VU ? Ho.b.GetConfiguration(DU) : void 0;
+         let MU = this._drawWrappers[DU];
+         MU || (MU = this._drawWrappers[DU] = [], 0 === DU || this._renderPassObserver || (this._renderPassObserver = ((oU = this._engine)._onReleaseRenderPassObservable ?? (oU._onReleaseRenderPassObservable = new RU.e)).add((UU => {
+           const oU = this._drawWrappers[UU];
+           if (oU) {
+             for (const UU of oU) UU?.dispose();
+             delete this._drawWrappers[UU]
+           }
+ ... (19 more added lines; see GitHub link above)
```

#### 372. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2678-L2681` → after: `L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3598) · [Before (L2678-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2678-L2681)

```diff
-         this._currentEffect = null
-       }
-       _activateCurrentTexture() {
-         this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
+         return ZU
```

#### 373. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2683-L2718` → after: `L3600-L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3600-L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3600-L3609) · [Before (L2683-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2683-L2718)

```diff
-       _bindTextureDirectly(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           sr = !1;
-         const Kr = Lr && Lr._associatedChannel > -1;
-         tr && Kr && (this._activeChannel = Lr._associatedChannel);
-         if (this._boundTexturesCache[this._activeChannel] !== Lr || pr) {
-           if (this._activateCurrentTexture(), Lr && Lr.isMultiview) throw br.b.Error(["_bindTextureDirectly called with a multiview texture!", rr, Lr]), "_bindTextureDirectly called with a multiview texture!";
-           this._gl.bindTexture(rr, Lr?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Lr, Lr && (Lr._associatedChannel = this._activeChannel)
-         } else tr && (sr = !0, this._activateCurrentTexture());
-         return Kr && !tr && this._bindSamplerUniformToChannel(Lr._associatedChannel, this._activeChannel), sr
-       }
-       _bindTexture(rr, Lr, tr) {
-         if (void 0 === rr) return;
-         Lr && (Lr._associatedChannel = rr), this._activeChannel = rr;
-         const pr = Lr ? this._getTextureTarget(Lr) : this._gl.TEXTURE_2D;
- ... (20 more removed lines; see GitHub link above)
+       _bindGeometryRendering(UU) {
+         const oU = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
+           yU = Ho.b.GetConfiguration(oU);
+         if (!yU?._defines) return;
+         UU.setFloat("objectId", 0), UU.setInt("meshBlendTag", 0);
+         const qU = this._scene?.activeCamera;
+         if (UU.setFloat2("cameraInfo", qU?.minZ ?? 0, qU?.maxZ ?? 1), this.isLocal && void 0 !== yU.defines.PREPASS_LOCAL_POSITION_INDEX) {
+           UU.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
+           const oU = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || DU.q.ZeroReadOnly, DU.l.cp[0]);
+           UU.setVector3("geometryWorldOffset", oU)
```

#### 374. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2722-L2739` → after: `L3612-L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3612-L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3612-L3623) · [Before (L2722-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2722-L2739)

```diff
-       _setTexture(rr, Lr) {
-         let tr, pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (!Lr) return null != this._boundTexturesCache[rr] && (this._activeChannel = rr, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Ea > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this. … [truncated]
-         if (Lr.video) {
-           this._activeChannel = rr;
-           const tr = Lr.getInternalTexture();
-           tr && (tr._associatedChannel = rr), Lr.update()
-         } else if (4 === Lr.delayLoadState) return Lr.delayLoad(), !1;
-         tr = sr ? Lr.depthStencilTexture : Lr.isReady() ? Lr.getInternalTexture() : Lr.isCube ? this.emptyCubeTexture : Lr.is3D ? this.emptyTexture3D : Lr.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !pr && tr && (tr._associatedChannel = rr);
-         let Kr = !0;
-         this._boundTexturesCache[rr] === tr && (pr || this._bindSamplerUniformToChannel(tr._associatedChannel, rr), Kr = !1), this._activeChannel = rr;
-         const Cr = this._getTextureTarget(tr);
-         if (Kr && this._bindTextureDirectly(Cr, tr, pr), tr && !tr.isMultiview) {
-           if (tr.isCube && tr._cachedCoordinatesMode !== Lr.coordinatesMode) {
-             tr._cachedCoordinatesMode = Lr.coordinatesMode;
- ... (2 more removed lines; see GitHub link above)
+       animate() {
+         let UU, oU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._started && !this.paused) {
+           if (!oU && this._scene) {
+             if (!this.isReady()) return;
+             if (this._currentRenderId === this._scene.getFrameId()) return;
+             this._currentRenderId = this._scene.getFrameId()
+           }
+           if (this._scaledUpdateSpeed = this.updateSpeed * (oU ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) UU = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
+           else {
+             const oU = this._calculateEmitRate();
+             UU = oU * this._scaledUpdateSpeed | 0, this._newPartsExcess += oU * this._scaledUpdateSpeed - UU
```

#### 375. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2741` → after: `L3625-L3655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3625-L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3625-L3655) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2741)

```diff
-           tr._cachedWrapU !== Lr.wrapU && (tr._cachedWrapU = Lr.wrapU, this._setTextureParameterInteger(Cr, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Lr.wrapU), tr)), tr._cachedWrapV !== Lr.wrapV && (tr._cachedWrapV = Lr.wrapV, this._setTextureParameterInteger(Cr, this._g … [truncated]
+           if (this._newPartsExcess > 1 && (UU += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? UU = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopD … [truncated]
+             let UU = 0;
+             for (let oU = 0; oU < this._particles.length; oU++) {
+               const yU = this._particles[oU];
+               this._appendParticleVertices(UU, yU), UU += this._useInstancing ? 1 : 4
+             }
+             if (this._vertexBuffer)
+               if (this._useFixedCapacityForSnapshot) {
+                 const UU = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
+                   oU = this._particles.length;
+                 oU < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, oU * UU, this._fixedCapacityHighWaterMark * UU), this._fixedCapacityHighWaterMark = oU, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
+               } else this._vertexBuffer.updateDirectly(this._vertexData, 0, this._particles.length)
+           }
+           0 === this.manualEmitCount && this.disposeOnStop && this.stop()
+         }
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2743` → after: `L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3657) · [Before (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2743)

```diff
-         return !0
+         return UU
```

#### 377. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2745-L2754` → after: `L3659-L3660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3659-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3659-L3660) · [Before (L2745-L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2745-L2754)

```diff
-       setTextureArray(rr, Lr, tr, pr) {
-         if (void 0 !== rr && Lr) {
-           this._textureUnits && this._textureUnits.length === tr.length || (this._textureUnits = new Int32Array(tr.length));
-           for (let Lr = 0; Lr < tr.length; Lr++) {
-             const pr = tr[Lr].getInternalTexture();
-             pr ? (this._textureUnits[Lr] = rr + Lr, pr._associatedChannel = rr + Lr) : this._textureUnits[Lr] = -1
-           }
-           this._gl.uniform1iv(Lr, this._textureUnits);
-           for (let rr = 0; rr < tr.length; rr++) this._setTexture(this._textureUnits[rr], tr[rr], !0)
-         }
+       _appendParticleVertices(UU, oU) {
+         this._appendParticleVertex(UU++, oU, 0, 0), this._useInstancing || (this._appendParticleVertex(UU++, oU, 1, 0), this._appendParticleVertex(UU++, oU, 1, 1), this._appendParticleVertex(UU, oU, 0, 1))
```

#### 378. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2756-L2758` → after: `L3662-L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3662-L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3662-L3663) · [Before (L2756-L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2756-L2758)

```diff
-       _setAnisotropicLevel(rr, Lr, tr) {
-         const pr = this._caps.textureAnisotropicFilterExtension;
-         11 !== Lr.samplingMode && 3 !== Lr.samplingMode && 2 !== Lr.samplingMode && (tr = 1), pr && Lr._cachedAnisotropicFilteringLevel !== tr && (this._setTextureParameterFloat(rr, pr.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(tr, this._caps.maxAnisotropy), Lr), Lr._cachedAnisotropicF … [truncated]
+       rebuild() {
+         this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
```

#### 379. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2760-L2761` → after: `L3665-L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3665-L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3665-L3666) · [Before (L2760-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2760-L2761)

```diff
-       _setTextureParameterFloat(rr, Lr, tr, pr) {
-         this._bindTextureDirectly(rr, pr, !0, !0), this._gl.texParameterf(rr, Lr, tr)
+       async _initShaderSourceAsync() {
+         this._engine.isWebGPU && !bo.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([yU.e(696).then((() => yU(66815))), yU.e(690).then((() => yU(66818)))])) : await Promise.all([yU.e(679).then((() => yU(66825))), Promise.all([yU.e(672), yU.e(705)]).then((() => yU(66830) … [truncated]
```

#### 380. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2763-L2764` → after: `L3668-L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3668-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3668-L3677) · [Before (L2763-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2763-L2764)

```diff
-       _setTextureParameterInteger(rr, Lr, tr, pr) {
-         pr && this._bindTextureDirectly(rr, pr, !0, !0), this._gl.texParameteri(rr, Lr, tr)
+       isReady() {
+         if (!this._shadersLoaded) return !1;
+         if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
+         if (this.blendMode !== sU.BLENDMODE_MULTIPLYADD) {
+           if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
+         } else {
+           if (!this._getWrapper(sU.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
+           if (!this._getWrapper(sU.BLENDMODE_ADD).effect.isReady()) return !1
+         }
+         return !0
```

#### 381. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2766-L2771` → after: `L3679-L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3679-L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3679-L3704) · [Before (L2766-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2766-L2771)

```diff
-       unbindAllAttributes() {
-         if (this._mustWipeVertexAttributes) {
-           this._mustWipeVertexAttributes = !1;
-           for (let rr = 0; rr < this._caps.maxVertexAttribs; rr++) this.disableAttributeByIndex(rr)
-         } else
-           for (let rr = 0, Lr = this._vertexAttribArraysEnabled.length; rr < Lr; rr++) rr >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[rr] || this.disableAttributeByIndex(rr)
+       _render(UU) {
+         const oU = this._getWrapper(UU),
+           yU = oU.effect,
+           qU = this._engine;
+         qU.enableEffect(oU);
+         const RU = this.defaultViewMatrix ?? this._scene.getViewMatrix();
+         yU.setTexture("diffuseSampler", this.particleTexture), yU.setMatrix("view", RU);
+         const VU = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
+         if (yU.setMatrix("projection", VU), this._isAnimationSheetEnabled && this.particleTexture) {
+           const UU = this.particleTexture.getBaseSize();
+           yU.setFloat3("particlesInfos", this.spriteCellWidth / UU.width, this.spriteCellHeight / UU.height, this.spriteCellWidth / UU.width)
+         }
+         if (yU.setVector2("translationPivot", this.translationPivot), yU.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
+           const UU = this._scene.activeCamera;
+           yU.setVector3("eyePosition", UU.globalPosition)
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2773-L2774` → after: `L3706-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3706-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3706-L3710) · [Before (L2773-L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2773-L2774)

```diff
-       releaseEffects() {
-         this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
+       render() {
+         if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
+         const UU = this._engine;
+         let oU;
+         return UU.setState && (UU.setState(!1), this.forceDepthWrite && UU.setDepthWrite(!0)), oU = this.blendMode === sU.BLENDMODE_MULTIPLYADD ? this._render(sU.BLENDMODE_MULTIPLY) + this._render(sU.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttrib … [truncated]
```

#### 383. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2777-L2863` → after: `L3714-L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3714-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3714-L3719) · [Before (L2777-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2777-L2863)

```diff
-         (0, kr.n)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
-       }
-       attachContextLostEvent(rr) {
-         this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", rr, !1)
-       }
-       attachContextRestoredEvent(rr) {
-         this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", rr, !1)
-       }
-       getError() {
-         return this._gl.getError()
-       }
-       _canRenderToFloatFramebuffer() {
-         return this._webGLVersion > 1 ? this._caps.colorBufferFloat : this._canRenderToFramebuffer(1)
-       }
-       _canRenderToHalfFloatFramebuffer() {
-         return this._webGLVersion > 1 ? this._caps.colorBufferFloat : this._canRenderToFramebuffer(2)
- ... (71 more removed lines; see GitHub link above)
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), … [truncated]
+           const UU = this._scene.TY.indexOf(this);
+           UU > -1 && this._scene.TY.splice(UU, 1), this._scene._activeParticleSystems.dispose()
```

#### 384. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2865` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3721) · [Before (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2865)

```diff
-         return this._gl.UNSIGNED_BYTE
+         this.fW.notifyObservers(this), this.fW.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
```

#### 385. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2867-L2911` → after: `L3723-L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3723-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3723-L3733) · [Before (L2867-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2867-L2911)

```diff
-       _getInternalFormat(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = Lr ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
-         switch (rr) {
-           case 0:
-             tr = this._gl.ALPHA;
-             break;
-           case 1:
-             tr = this._gl.LUMINANCE;
-             break;
-           case 2:
-             tr = this._gl.LUMINANCE_ALPHA;
-             break;
-           case 6:
-           case 33322:
-           case 36760:
- ... (29 more removed lines; see GitHub link above)
+     }
+     bo.ForceGLSL = !1;
+     var xo, No = yU(40021);
+     ! function(UU) {
+       UU[UU.ATTACHED = 0] = "ATTACHED", UU[UU.END = 1] = "END"
+     }(xo || (xo = {}));
+     class zo {
+       constructor(UU) {
+         if (this.particleSystem = UU, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !UU.emitter || !UU.emitter.dispose) {
+           const oU = (0, No.b)("BABYLON.AbstractMesh");
+           UU.emitter = new oU("SubemitterSystemEmitter", UU.iW()), UU._disposeEmitterOnDispose = !0
```

#### 386. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2915-L2926` → after: `L3736-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3736-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3736-L3741) · [Before (L2915-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2915-L2926)

```diff
-       _getRGBABufferInternalSizedFormat(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (1 === this._webGLVersion) {
-           if (void 0 !== Lr) switch (Lr) {
-             case 0:
-               return this._gl.ALPHA;
-             case 1:
-               return this._gl.LUMINANCE;
-             case 2:
-               return this._gl.LUMINANCE_ALPHA;
-             case 4:
-               return tr ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
+       clone() {
+         let UU = this.particleSystem.emitter;
+         if (UU) {
+           if (UU instanceof DU.q) UU = UU.clone();
+           else if (-1 !== UU.getClassName().indexOf("Mesh")) {
+             UU = new((0, No.b)("BABYLON.Mesh"))("", UU.iW()), UU.isVisible = !1
```

#### 387. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2928-L3078` → after: `L3743-L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3743-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3743-L3745) · [Before (L2928-L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L2928-L3078)

```diff
-           return this._gl.RGBA
-         }
-         switch (rr) {
-           case 3:
-             switch (Lr) {
-               case 6:
-                 return this._gl.R8_SNORM;
-               case 7:
-                 return this._gl.RG8_SNORM;
-               case 4:
-                 return this._gl.RGB8_SNORM;
-               case 8:
-                 return this._gl.R8I;
-               case 9:
-                 return this._gl.RG8I;
-               case 10:
- ... (135 more removed lines; see GitHub link above)
+         } else UU = new DU.q;
+         const oU = new zo(this.particleSystem.clone(this.particleSystem.name, UU));
+         return oU.particleSystem.name += "Clone", oU.type = this.type, oU.inheritDirection = this.inheritDirection, oU.inheritedVelocityAmount = this.inheritedVelocityAmount, oU.particleSystem._disposeEmitterOnDispose = !0, oU.particleSystem.disposeOnStop = !0, oU
```

#### 388. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3080-L3121` → after: `L3747-L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3747-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3747-L3761) · [Before (L3080-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3080-L3121)

```diff
-       readPixels(rr, Lr, tr, pr) {
-         let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const kr = sr ? 4 : 3,
-           Sr = sr ? this._gl.RGBA : this._gl.RGB,
-           Rr = tr * pr * kr;
-         if (Cr) {
-           if (Cr.length < Rr) return br.b.Error(`Data buffer is too small to store the read pixels (${Cr.length} should be more than ${Rr})`), Promise.resolve(Cr)
-         } else Cr = new Uint8Array(Rr);
-         return Kr && this.flushFramebuffer(), this._gl.readPixels(rr, Lr, tr, pr, Sr, this._gl.UNSIGNED_BYTE, Cr), Promise.resolve(Cr)
-       }
-       static get IsSupportedAsync() {
-         return Promise.resolve(this.isSupported())
-       }
-       static get IsSupported() {
- ... (26 more removed lines; see GitHub link above)
+       serialize() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const oU = {};
+         return oU.type = this.type, oU.inheritDirection = this.inheritDirection, oU.inheritedVelocityAmount = this.inheritedVelocityAmount, oU.particleSystem = this.particleSystem.serialize(UU), oU
+       }
+       static _ParseParticleSystem(UU, oU, yU) {
+         throw (0, zU.k)("ParseParticle")
+       }
+       static Parse(UU, oU, yU) {
+         const qU = UU.particleSystem,
+           RU = new zo(zo._ParseParticleSystem(qU, oU, yU, !0));
+         return RU.type = UU.type, RU.inheritDirection = UU.inheritDirection, RU.inheritedVelocityAmount = UU.inheritedVelocityAmount, RU.particleSystem._isSubEmitter = !0, RU
+       }
+       dispose() {
+         this.particleSystem.dispose()
```

#### 389. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3124-L3204` → after: `L3764-L3766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3764-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3764-L3766) · [Before (L3124-L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3124-L3204)

```diff
-     jr._TempClearColorUint32 = new Uint32Array(4), jr._TempClearColorInt32 = new Int32Array(4), jr._TempClearColorFloat32 = new Float32Array(4), jr.ExceptionList = [{
-       key: "Chrome/63.0",
-       capture: "63\\.0\\.3239\\.(\\d+)",
-       captureConstraint: 108,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/58",
-       capture: null,
-       captureConstraint: null,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/59",
-       capture: null,
-       captureConstraint: null,
-       targets: ["uniformBuffer"]
-     }, {
- ... (65 more removed lines; see GitHub link above)
+     var vo = yU(43281),
+       to = yU(43411);
+     const go = () => {};
```

#### 390. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3206-L3207` → after: `L3768-L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3768-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3768-L3787) · [Before (L3206-L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3206-L3207)

```diff
-       constructor(rr, Lr) {
-         this.type = rr, this.event = Lr
+       constructor() {
+         this.particlePositionGenerator = go, this.particleDestinationGenerator = go, this.particleDirectionGenerator = go
+       }
+       startDirectionFunction(UU, oU, yU, qU) {
+         const RU = DU.l.cp[0];
+         if (this.particleDirectionGenerator && this.particleDirectionGenerator !== go) this.particleDirectionGenerator(-1, yU, RU);
+         else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== go) {
+           this.particleDestinationGenerator(-1, yU, RU);
+           const UU = DU.l.cp[1];
+           RU.subtractToRef(yU.position, UU), UU.scaleToRef(1 / yU.lifeTime, RU)
+         } else RU.set(0, 0, 0);
+         qU ? oU.Av(RU) : DU.q.TransformNormalToRef(RU, UU, oU)
+       }
+       startPositionFunction(UU, oU, yU, qU) {
+         const RU = DU.l.cp[0];
+         this.particlePositionGenerator && this.particlePositionGenerator !== go ? this.particlePositionGenerator(-1, yU, RU) : RU.set(0, 0, 0), qU ? oU.Av(RU) : DU.q.TransformCoordinatesToRef(RU, UU, oU)
+ ... (4 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3209-L3212` → after: `L3789-L3792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3789-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3789-L3792) · [Before (L3209-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3209-L3212)

```diff
-     }
-     class Kr extends sr {
-       get skipOnPointerObservable() {
-         return this.skipOnKeyboardObservable
+       applyToShader(UU) {}
+       buildUniformLayout(UU) {}
+       getEffectDefines() {
+         return "#define CUSTOMEMITTER"
```

#### 392. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3214-L3215` → after: `L3794-L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3794-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3794-L3795) · [Before (L3214-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3214-L3215)

```diff
-       set skipOnPointerObservable(rr) {
-         this.skipOnKeyboardObservable = rr
+       getClassName() {
+         return "CustomParticleEmitter"
```

#### 393. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3217-L3218` → after: `L3797-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3797-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3797-L3802) · [Before (L3217-L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3217-L3218)

```diff
-       constructor(rr, Lr) {
-         super(rr, Lr), this.type = rr, this.event = Lr, this.skipOnKeyboardObservable = !1
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.particlePositionGenerator = this.particlePositionGenerator, UU.particleDestinationGenerator = this.particleDestinationGenerator, UU
+       }
+       parse(UU) {
+         UU.particlePositionGenerator && (this.particlePositionGenerator = UU.particlePositionGenerator), UU.particleDestinationGenerator && (this.particleDestinationGenerator = UU.particleDestinationGenerator)
```

#### 394. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3221-L3230` → after: `L3805-L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3805-L3807) · [Before (L3221-L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3221-L3230)

```diff
-   },
-   42940: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => sr,
-       g: () => Cr,
-       h: () => br
-     });
-     var pr = tr(39282);
-     class sr {}
-     sr.POINTERDOWN = 1, sr.POINTERUP = 2, sr.POINTERMOVE = 4, sr.POINTERWHEEL = 8, sr.POINTERPICK = 16, sr.POINTERTAP = 32, sr.POINTERDOUBLETAP = 64;
+     const Io = DU.q.Zero(),
+       Bo = DU.q.Zero(),
+       jo = DU.q.Zero();
```

#### 395. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3232-L3233` → after: `L3809-L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3809-L3810) · [Before (L3232-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3232-L3233)

```diff
-       constructor(rr, Lr) {
-         this.type = rr, this.event = Lr
+       constructor() {
+         this.strength = 0, this.position = DU.q.Zero()
```

#### 396. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3235-L3238` → after: `L3812-L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3812-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3812-L3821) · [Before (L3235-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3235-L3238)

```diff
-     }
-     class Cr extends Kr {
-       constructor(rr, Lr, tr, sr) {
-         super(rr, Lr), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new pr.n(tr, sr)
+       _processParticle(UU, oU) {
+         this.position.subtractToRef(UU.position, Io);
+         const yU = Io.lengthSquared() + 1;
+         Io.normalize().scaleToRef(this.strength / yU, Bo), Bo.scaleToRef(oU._tempScaledUpdateSpeed, jo), UU.direction.addInPlace(jo)
+       }
+       serialize() {
+         return {
+           position: this.position.LVU(),
+           strength: this.strength
+         }
```

#### 397. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3242-L3247` → after: `L3826-L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3826-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3826-L3835) · [Before (L3242-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3242-L3247)

```diff
-       get pickInfo() {
-         return this._pickInfo || this._generatePickInfo(), this._pickInfo
-       }
-       constructor(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         super(rr, Lr), this._pickInfo = tr, this._inputManager = pr
+       constructor() {
+         super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metad … [truncated]
+           if (!this._subEmitters || 0 === this._subEmitters.length) return;
+           const oU = Math.floor(Math.random() * this._subEmitters.length);
+           for (const yU of this._subEmitters[oU])
+             if (1 === yU.type) {
+               const oU = yU.clone();
+               UU._inheritParticleInfoToSubEmitter(oU), oU.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(oU.particleSystem), oU.particleSystem.start()
+             }
+         }
```

#### 398. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3249-L3250` → after: `L3837-L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3837-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3837-L3838) · [Before (L3249-L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3249-L3250)

```diff
-       _generatePickInfo() {
-         this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
+       get source() {
+         return this._source
```

#### 399. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3252-L3260` → after: `L3840-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3840-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3840-L3841) · [Before (L3252-L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3252-L3260)

```diff
-     }
-   },
-   42961: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => pr
-     });
-     class pr {
-       static CompareLightsPriority(rr, Lr) {
-         return rr.shadowEnabled !== Lr.shadowEnabled ? (Lr.shadowEnabled ? 1 : 0) - (rr.shadowEnabled ? 1 : 0) : Lr.renderPriority - rr.renderPriority
+       get isNodeGenerated() {
+         return null !== this._source
```

#### 400. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3262-L3276` → after: `L3843-L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3843-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3843-L3844) · [Before (L3262-L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3262-L3276)

```diff
-     }
-     pr.FALLOFF_DEFAULT = 0, pr.FALLOFF_PHYSICAL = 1, pr.FALLOFF_GLTF = 2, pr.FALLOFF_STANDARD = 3, pr.LIGHTMAP_DEFAULT = 0, pr.LIGHTMAP_SPECULAR = 1, pr.LIGHTMAP_SHADOWSONLY = 2, pr.INTENSITYMODE_AUTOMATIC = 0, pr.INTENSITYMODE_LUMINOUSPOWER = 1, pr.INTENSITYMODE_LUMINOUSINTENSIT … [truncated]
-   },
-   42611: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr, sr = tr(39312),
-       Kr = tr(42613);
-     ! function(rr) {
-       rr[rr.Unknown = 0] = "Unknown", rr[rr.Url = 1] = "Url", rr[rr.Temp = 2] = "Temp", rr[rr.Raw = 3] = "Raw", rr[rr.Dynamic = 4] = "Dynamic", rr[rr.RenderTarget = 5] = "RenderTarget", rr[rr.MultiRenderTarget = 6] = "MultiRenderTarget", rr[rr.Cube = 7] = "Cube", rr[rr.CubeRaw =  … [truncated]
-     }(pr || (pr = {}));
-     class Cr extends Kr.d {
-       get useMipMaps() {
-         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       get flowMap() {
+         return this._flowMap
```

#### 401. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3278-L3279` → after: `L3846-L3863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3846-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3846-L3863) · [Before (L3278-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3278-L3279)

```diff
-       set useMipMaps(rr) {
-         this._useMipMaps = rr
+       set flowMap(UU) {
+         this._flowMap !== UU && (this._flowMap = UU, this._flowMapUpdate && (Ao(this._flowMapUpdate), this._flowMapUpdate = null), UU && (this._flowMapUpdate = {
+           process: UU => {
+             const oU = this.iW()?.getTransformMatrix();
+             this._flowMap._processParticle(UU, this.flowMapStrength * this._tempScaledUpdateSpeed, oU)
+           },
+           previousItem: null,
+           nextItem: null
+         }, Qo(this._flowMapUpdate, this._directionProcessing)))
+       }
+       addAttractor(UU) {
+         super.addAttractor(UU), 1 === this._attractors.length && (this._attractorUpdate = {
+           process: UU => {
+             for (const oU of this._attractors) oU._processParticle(UU, this)
+           },
+           previousItem: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3281-L3282` → after: `L3865-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3865-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3865-L3866) · [Before (L3281-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3281-L3282)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       removeAttractor(UU) {
+         super.removeAttractor(UU), 0 === this._attractors.length && this._attractorUpdate && Ao(this._attractorUpdate)
```

#### 403. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3284-L3285` → after: `L3868-L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3868-L3870) · [Before (L3284-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3284-L3285)

```diff
-       _setUniqueId(rr) {
-         this._uniqueId = rr
+       start() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
+         this.canStart() && super.start(UU)
```

#### 404. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3287-L3288` → after: `L3872-L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3872-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3872-L3874) · [Before (L3287-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3287-L3288)

```diff
-       zB() {
-         return this._engine
+       _prepareSubEmitterInternalArray() {
+         if (this._subEmitters = new Array, this.subEmitters)
+           for (const UU of this.subEmitters) UU instanceof Xo ? this._subEmitters.push([new zo(UU)]) : UU instanceof zo ? this._subEmitters.push([UU]) : UU instanceof Array && this._subEmitters.push(UU)
```

#### 405. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3290-L3291` → after: `L3876-L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3876-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3876-L3880) · [Before (L3290-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3290-L3291)

```diff
-       get source() {
-         return this._source
+       _stopSubEmitters() {
+         if (this.activeSubSystems) {
+           for (const UU of this.activeSubSystems) UU.stop(!0);
+           this.activeSubSystems = []
+         }
```

#### 406. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3293-L3295` → after: `L3882-L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3882-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3882-L3884) · [Before (L3293-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3293-L3295)

```diff
-       constructor(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+       _removeFromRoot() {
+         if (!this._rootParticleSystem) return;
+         const UU = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== UU && this._rootParticleSystem.activeSubSystems.splice(UU, 1), this._rootParticleSystem = null
```

#### 407. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3297-L3298` → after: `L3886-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3886-L3887) · [Before (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3297-L3298)

```diff
-       incrementReferences() {
-         this._references++
+       _preStart() {
+         this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
```

#### 408. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3300-L3302` → after: `L3889-L3890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3889-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3889-L3890) · [Before (L3300-L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3300-L3302)

```diff
-       updateSize(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._engine.updateTextureDimensions(this, rr, Lr, tr), this.width = rr, this.height = Lr, this.depth = tr, this.baseWidth = rr, this.baseHeight = Lr, this.baseDepth = tr, this._size = rr * Lr * tr
+       _postStop(UU) {
+         UU && this._stopSubEmitters()
```

#### 409. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3304-L3310` → after: `L3892-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3892-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3892-L3900) · [Before (L3304-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3304-L3310)

```diff
-       _rebuild() {
-         if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
-           const rr = this.onRebuildCallback(this),
-             Lr = Lr => {
-               Lr._swapAndDie(this, !1), this.isReady = rr.isReady
-             };
-           return void(rr.isAsync ? rr.proxy.then(Lr) : Lr(rr.proxy))
+       _prepareParticle(UU) {
+         if (this._subEmitters && this._subEmitters.length > 0) {
+           const oU = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
+           UU._properties.attachedSubEmitters = [];
+           for (const yU of oU)
+             if (0 === yU.type) {
+               const oU = yU.clone();
+               UU._properties.attachedSubEmitters.push(oU), oU.particleSystem.start()
+             }
```

#### 410. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3313-L3357` → after: `L3921-L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3921-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L3921-L3930) · [Before (L3313-L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3313-L3357)

```diff
-         switch (this.source) {
-           case 2:
-           case 12:
-           case 14:
-           case 15:
-             break;
-           case 1:
-             return void(rr = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (rr => {
-               rr._swapAndDie(this, !1), this.isReady = !0
-             }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
-           case 3:
-             if (rr = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), rr._swapAndDie(th … [truncated]
-               for (let rr = 0; rr < this._bufferViewArray.length; rr++) {
-                 const Lr = this._bufferViewArray[rr];
-                 Lr && this._engine.updateRawTexture(this, Lr, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, rr)
-               }
- ... (29 more removed lines; see GitHub link above)
+         RU = yU instanceof vo.d ? null : yU;
+         const VU = (0, No.b)("BABYLON.Texture");
+         if (VU && RU)
+           if (UU.texture) oU.particleTexture = VU.Parse(UU.texture, RU, qU);
+           else if (UU.textureName) {
+           const yU = UU.textureSettings;
+           if (oU.particleTexture = new VU(qU + UU.textureName, RU, !1, void 0 === UU.invertY || UU.invertY, yU ? yU.samplingMode : void 0), oU.particleTexture.name = UU.textureName, yU) {
+             const UU = oU.particleTexture;
+             for (const oU of uo) void 0 !== yU[oU] && (UU[oU] = yU[oU])
+           }
```

#### 411. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3360-L3486` → after: `L4013-L4040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4013-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4013-L4040) · [Before (L3360-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3360-L3486)

```diff
-       _swapAndDie(rr) {
-         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._hardwareTexture?.setUsage(rr._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), rr._hardwareTexture = this._hardwareTexture, rr._setUniqueId(Cr._Counter++), Lr && (rr._isRGBD = this._isRGBD), this._lodTexture … [truncated]
-         const tr = this._engine.getLoadedTexturesCache();
-         let pr = tr.indexOf(this); - 1 !== pr && tr.splice(pr, 1), pr = tr.indexOf(rr), -1 === pr && tr.push(rr)
-       }
-       dispose() {
-         this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
-       }
-     }
-     Cr._Counter = 0
-   },
-   42717: (rr, Lr, tr) => {
-     function pr(rr) {
-       return 13 === rr || 14 === rr || 15 === rr || 16 === rr || 17 === rr || 18 === rr || 19 === rr
-     }
- ... (111 more removed lines; see GitHub link above)
+       static Parse(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           RU = arguments.length > 4 ? arguments[4] : void 0;
+         const VU = UU.name;
+         let kU, MU, ZU = null,
+           TU = null;
+         if (oU instanceof vo.d ? kU = oU : (MU = oU, kU = MU.Ep()), UU.customShader && (0, zU.c)(kU.createEffectForParticles)) {
+           TU = UU.customShader;
+           const oU = TU.shaderOptions.defines.length > 0 ? TU.shaderOptions.defines.join("\n") : "";
+           ZU = kU.createEffectForParticles(TU.shaderPath.fragmentElement, TU.shaderOptions.uniforms, TU.shaderOptions.samplers, oU)
+         }
+         const hU = new Xo(VU, RU || UU.capacity, oU, ZU, UU.isAnimationSheetEnabled);
+         if (hU.customShader = TU, hU._rootUrl = yU, UU.id && (hU.id = UU.id), UU.subEmitters) {
+           hU.subEmitters = [];
+           for (const qU of UU.subEmitters) {
+             const UU = [];
+ ... (12 more added lines; see GitHub link above)
```

#### 412. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3488-L3494` → after: `L4042-L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4042-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4042-L4049) · [Before (L3488-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3488-L3494)

```diff
-         if (this.effect) {
-           const Lr = this.effect;
-           rr ? Lr.dispose() : pr.c.SetImmediate((() => {
-             Lr.zB().onEndFrameObservable.addOnce((() => {
-               Lr.dispose()
-             }))
-           })), this.effect = null
+         const oU = {};
+         if (Xo._Serialize(oU, this, UU), oU.textureMask = this.textureMask.LVU(), oU.customShader = this.customShader, oU.preventAutoStart = this.preventAutoStart, oU.worldOffset = this.worldOffset.LVU(), this.metadata && (oU.metadata = this.metadata), this.subEmitters) {
+           oU.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
+           for (const yU of this._subEmitters) {
+             const qU = [];
+             for (const oU of yU) oU.particleSystem.doNotSerialize || qU.push(oU.serialize(UU));
+             oU.subEmitters.push(qU)
+           }
```

#### 413. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3496-L3524` → after: `L4051-L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4051-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4051-L4055) · [Before (L3496-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3496-L3524)

```diff
-         this.drawContext?.dispose()
-       }
-     }
-   },
-   42642: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Nr,
-       h: () => qr,
-       l: () => Sr,
-       m: () => Rr
-     });
-     var pr = tr(42648),
-       sr = tr(42656),
-       Kr = tr(42634),
-       Cr = tr(41029),
-       br = tr(42670),
- ... (13 more removed lines; see GitHub link above)
+         if (this._attractors && this._attractors.length) {
+           oU.attractors = [];
+           for (const UU of this._attractors) oU.attractors.push(UU.serialize())
+         }
+         return oU
```

#### 414. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3526-L3555` → after: `L4057-L4082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4057-L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4057-L4082) · [Before (L3526-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3526-L3555)

```diff
-     }
- 
-     function Nr(rr, Lr, tr, sr, Kr, Cr, kr) {
-       let Sr, Rr;
-       const Nr = (0, pr.n)() ? Cr?.getHostDocument() : null;
-       Sr = "string" === typeof Lr ? Lr : "string" === typeof Lr.vertexSource ? "source:" + Lr.vertexSource : "string" === typeof Lr.vertexElement ? Nr?.getElementById(Lr.vertexElement) || Lr.vertexElement : Lr.vertex || Lr, Rr = "string" === typeof Lr ? Lr : "string" === typeof L … [truncated]
-       const qr = [void 0, void 0],
-         Br = () => {
-           if (qr[0] && qr[1]) {
-             const [pr, Sr] = qr;
-             (0, br.d)(rr), (0, br.h)(pr, rr, ((pr, Rr) => {
-               kr && (kr._vertexSourceCodeBeforeMigration = Rr), tr && (pr = tr("vertex", pr)), rr.isFragment = !0, (0, br.h)(Sr, rr, ((Cr, Sr) => {
-                 kr && (kr._fragmentSourceCodeBeforeMigration = Sr), tr && (Cr = tr("fragment", Cr));
-                 const Rr = (0, br.b)(pr, Cr, rr);
-                 rr = null;
-                 const Nr = function(rr, Lr, tr, pr) {
- ... (14 more removed lines; see GitHub link above)
+       static _Serialize(UU, oU, yU) {
+         if (UU.name = oU.name, UU.id = oU.id, UU.capacity = oU.getCapacity(), UU.disposeOnStop = oU.disposeOnStop, UU.manualEmitCount = oU.manualEmitCount, oU.emitter.position) {
+           const yU = oU.emitter;
+           UU.emitterId = yU.id
+         } else {
+           const yU = oU.emitter;
+           UU.emitter = yU.LVU()
+         }
+         if (oU.particleEmitterType && (UU.particleEmitterType = oU.particleEmitterType.serialize()), oU.particleTexture)
+           if (yU) UU.texture = oU.particleTexture.serialize();
+           else {
+             const yU = oU.particleTexture;
+             UU.textureName = oU.particleTexture.name, UU.invertY = !!yU._invertY;
+             const qU = {};
+             for (const UU of uo) qU[UU] = yU[UU];
+             qU.samplingMode = yU.samplingMode, UU.textureSettings = qU
+ ... (10 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3557-L3638` → after: `L4084-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4084-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4084-L4093) · [Before (L3557-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3557-L3638)

```diff
-         };
-       yr(Sr, "Vertex", "", (rr => {
-         kr && (kr._rawVertexSourceCode = rr), qr[0] = rr, Br()
-       }), Kr), yr(Rr, "Fragment", "Pixel", (rr => {
-         kr && (kr._rawFragmentSourceCode = rr), qr[1] = rr, Br()
-       }), Kr)
-     }
- 
-     function yr(rr, Lr, tr, sr, Cr, br) {
-       if ("undefined" !== typeof HTMLElement && rr instanceof HTMLElement) {
-         return void sr((0, pr.e)(rr))
-       }
-       if ("source:" === rr.substring(0, 7)) return void sr(rr.substring(7));
-       if ("base64:" === rr.substring(0, 7)) {
-         return void sr(window.atob(rr.substring(7)))
-       }
- ... (66 more removed lines; see GitHub link above)
+         }
+         const RU = oU.getRampGradients();
+         if (RU) {
+           UU.rampGradients = [];
+           for (const oU of RU) {
+             const yU = {
+               gradient: oU.gradient,
+               color: oU.color.LVU()
+             };
+             UU.rampGradients.push(yU)
```
