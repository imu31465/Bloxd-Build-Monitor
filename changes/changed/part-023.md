# Changed — Bundle Modifications Report (Part 023 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `23 / 82` (**262** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (349 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 179. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4473-L4478` → after: `L7834-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7834-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7834-L7835) · [Before (L4473-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4473-L4478)

```diff
-     function wx(xx, px, gx, Zx, Px) {
-       for (let Ux = 0; Ux < px.length; Ux++) {
-         const bx = xx[px[Ux]] ?? 0,
-           Fx = Px + gx[Ux];
-         bx.toArray ? bx.toArray(Zx, Fx) : bx.copyToArray ? bx.copyToArray(Zx, Fx) : Zx[Fx] = bx
-       }
+     function ug(PP, JP) {
+       return JP.length > PP ? JP.slice(0, PP) + "..." : JP
```

#### 180. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4481-L4486` → after: `L7838-L7884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7838-L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7838-L7884) · [Before (L4481-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4481-L4486)

```diff
-     function Nx() {
-       ax || (ax = !0, bx.b._instancedMeshFactory = (xx, px) => {
-         const gx = new sx(xx, px);
-         if (px.Qm) {
-           gx.Qm = {};
-           for (const xx in px.Qm) gx.Qm[xx] = px.Qm[xx]
+     function Pj(PP) {
+       if (PP.previousElementSibling) return PP.previousElementSibling;
+       let JP = PP;
+       do {
+         JP = JP.previousSibling
+       } while (JP && !rG(JP));
+       return JP
+     }
+     var Jj = class {
+         _clearPointer() {
+           this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
+         }
+         _isExcludedPointerTarget(PP) {
+           var JP;
+           if (!Gl(PP)) return !0;
+           const RP = null !== (JP = this._refreshConfig().css_selector_ignorelist) && void 0 !== JP ? JP : MG,
+ ... (31 more added lines; see GitHub link above)
```

#### 181. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4488-L4556` → after: `L7886-L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7886-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7886-L7900) · [Before (L4488-L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4488-L4556)

```diff
-         return gx
-       }, bx.b.prototype.Tm = function(xx, px) {
-         if (!this.Qm) {
-           this.Qm = {};
-           for (const xx of this.instances) xx.Qm = {}
-         }
-         this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
-           data: {},
-           vertexBuffers: {},
-           strides: {},
-           sizes: {},
-           vertexArrayObjects: this.uN().getCaps().vertexArrayObject ? {} : void 0
-         }), this.Qm[xx] = null, this._userInstancedBuffersStorage.strides[xx] = px;
-         const gx = this._userInstancedBuffersStorage;
-         gx.interleavedKinds = [], gx.interleavedOffsets = [], gx.interleavedRowStride = 0;
-         for (const Zx in gx.strides) gx.interleavedKinds.push(Zx), gx.interleavedOffsets.push(gx.interleavedRowStride), gx.interleavedRowStride += gx.strides[Zx];
- ... (53 more removed lines; see GitHub link above)
+         _recoverClickTarget(PP) {
+           var JP;
+           const RP = this._pointerDown;
+           this._clearPointer();
+           const AP = dG(PP);
+           if ((null == RP ? void 0 : RP.released) && RP.target.isConnected && RP.distinctId === (null === (JP = this._client) || void 0 === JP ? void 0 : JP.distinctId) && PP.pointerId === RP.id && (PP.detail > 0 || "touch" === PP.pointerType || "pen" === PP.pointerType) && 0 === … [truncated]
+             var fP;
+             if (RP.excluded) return null;
+             const PP = null !== (fP = this._refreshConfig().css_selector_ignorelist) && void 0 !== fP ? fP : MG;
+             return [AP, null == uJ ? void 0 : uJ.documentElement, null == uJ ? void 0 : uJ.body].some((JP => {
+               if (!JP) return !1;
+               const RP = kG(JP);
+               return jR(RP, "ph-no-capture") || jR(RP, "ph-sensitive") || !Gl(JP) || ll(JP) || PP.some((PP => BG(JP, PP)))
+             })) ? null : RP.target
+           }
```

#### 182. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4558-L4615` → after: `L7902-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7902-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7902-L8307) · [Before (L4558-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4558-L4615)

```diff
-         this._invalidateInstanceVertexArrayObject(), this.Qm = {}
-       }, (0, kx.f)("BABYLON.InstancedMesh", sx))
-     }
-   },
-   44508: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => jx,
-       c: () => Ax,
-       g: () => Gx
-     });
-     var Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx = gx(40693),
-       vx = gx(44214),
-       dx = gx(44160),
-       Yx = gx(42396),
-       qx = gx(44146),
-       hx = gx(44513),
- ... (42 more removed lines; see GitHub link above)
+         constructor(PP) {
+           this._configSource = PP, this.name = ng, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
+             enabled: !1,
+             rageclick: !1,
+             maskAllElementAttributes: !1,
+             maskAllText: !1,
+             disableCaptureUrlHashes: !1,
+             remoteRequestsDisabled: !1
+           }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new bg(this._config.rageclick), this._elementSelectors = null
+         }
+         setup(PP) {
+           this._compileUrlPatterns(), this._client = PP;
+           const JP = PP.onRemoteConfig(this.onRemoteConfig.bind(this));
+           this._disposed ? JP.dispose() : (this._remoteConfigSubscription = JP, this.startIfEnabled())
+         }
+         dispose() {
+ ... (390 more added lines; see GitHub link above)
```

#### 183. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4618-L4621` → after: `L8310-L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8310-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8310-L8323) · [Before (L4618-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4618-L4621)

```diff
-     class mx {
-       constructor() {
-         this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
-       }
+     const Gj = dS("[TracingHeaders]"),
+       lj = dS("[Web Vitals]"),
+       wj = 9e5,
+       Ij = ["CLS", "FCP", "INP", "LCP"],
+       gj = ["INP", "LCP"],
+       jj = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       vj = "disabled",
+       yj = "lazy_loading",
+       zj = dS("[SessionRecording]"),
+       pj = [mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ],
+       xj = dS("[Heatmaps]");
+ 
+     function Lj(PP) {
+       return nR(PP) && "clientX" in PP && "clientY" in PP && WR(PP.clientX) && WR(PP.clientY)
```

#### 184. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4623-L4677` → after: `L8325-L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8325-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8325-L8358) · [Before (L4623-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4623-L4677)

```diff
-     const Ex = {
-       source: null,
-       parent: null,
-       doNotCloneChildren: !1,
-       clonePhysicsImpostor: !0,
-       cloneThinInstances: !1
-     };
-     class jx extends ex.e {
-       static _GetDefaultSideOrientation(xx) {
-         return xx || jx.FRONTSIDE
-       }
-       get useLODScreenCoverage() {
-         return this._internalMeshDataInfo._useLODScreenCoverage
-       }
-       set useLODScreenCoverage(xx) {
-         this._internalMeshDataInfo._useLODScreenCoverage = xx, this._sortLODLevels()
- ... (39 more removed lines; see GitHub link above)
+     const Hj = dS("[Product Tours]"),
+       Zj = PP => {
+         var JP;
+         return !PP.config.disable_product_tours && !!(null === (JP = PP.persistence) || void 0 === JP ? void 0 : JP.get_property(dP))
+       },
+       nj = ["$set_once", "$set"],
+       Dj = dS("[SiteApps]"),
+       Tj = "Error while initializing PostHog app with config id ",
+       hj = (PP, JP) => (null == PP ? void 0 : PP.then) ? PP.then(JP) : JP(PP),
+       aj = "SDK is not enabled or survey functionality is not yet loaded",
+       Yj = "Disabled. Not loading surveys.";
+     var ij = class {
+       constructor(PP, JP) {
+         this._configSource = PP, this._initialClientState = JP, this.name = hg, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = … [truncated]
+           if (this._disposed) return;
+           if (this._config.disableSurveys) return;
+ ... (18 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4679-L4680` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8360-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8360-L8364) · [Before (L4679-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4679-L4680)

```diff
-       set sideOrientation(xx) {
-         this._internalMeshDataInfo._sideOrientation = xx, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === xx || !this._scene.useRightHandedSystem && 0 === xx
+       dispose() {
+         var PP, JP, RP, AP, fP;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (PP = this._remoteConfigSubscription) || void 0 === PP || PP.dispose(), this._remoteConfigSubscription = void 0, null === (JP = this._surveyEventReceiver) || void 0  … [truncated]
+           PP.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (fP = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === fP || fP.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 186. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4682-L4683` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8366-L8367) · [Before (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4682-L4683)

```diff
-       get _effectiveSideOrientation() {
-         return this._internalMeshDataInfo._effectiveSideOrientation
+       get _config() {
+         return this._configSource.get()
```

#### 187. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4685-L4686` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8369-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8369-L8370) · [Before (L4685-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4685-L4686)

```diff
-       get overrideMaterialSideOrientation() {
-         return this.sideOrientation
+       initialize() {
+         this.loadIfEnabled()
```

#### 188. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4688-L4689` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8372-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8372-L8415) · [Before (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4688-L4689)

```diff
-       set overrideMaterialSideOrientation(xx) {
-         this.sideOrientation = xx, this.material && (this.material.sideOrientation = null)
+       reset() {
+         var PP, JP;
+         null === (PP = this._surveyManager) || void 0 === PP || null === (JP = PP.clearInMemoryInProgressSurveyState) || void 0 === JP || JP.call(PP);
+         try {
+           var RP;
+           null === (RP = this._surveyEventReceiver) || void 0 === RP || RP.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const PP = [];
+           for (let JP = 0; JP < localStorage.length; JP++) {
+             const RP = localStorage.key(JP);
+             ((null == RP ? void 0 : RP.startsWith("seenSurvey_")) || (null == RP ? void 0 : RP.startsWith("inProgressSurvey_"))) && PP.push(RP)
+           }
+           PP.forEach((PP => localStorage.removeItem(PP)))
+         } catch (PP) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4691-L4692` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8417-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8417-L8424) · [Before (L4691-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4691-L4692)

```diff
-       get overrideRenderingFillMode() {
-         return this._internalMeshDataInfo._overrideRenderingFillMode
+       _completeSurveyInitialization(PP, JP) {
+         var RP, AP;
+         if (this._disposed) return;
+         this._surveyManager = PP(JP), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const fP = null === (RP = null !== (AP = this._client) && void 0 !== AP ? AP : this._initialClientState) || void 0 === RP ? void 0 : RP.kv.get(SJ);
+         fP && this._registerEventOrActionBasedSurveys(fP), yg.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 190. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4694-L4695` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8426-L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8426-L8433) · [Before (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4694-L4695)

```diff
-       set overrideRenderingFillMode(xx) {
-         this._internalMeshDataInfo._overrideRenderingFillMode = xx
+       _handleSurveyLoadError(PP, JP) {
+         this._surveyInitializationFailed = !0, yg.error(PP, JP), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: PP
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: PP
+         })
```

#### 191. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4697-L4698` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8435-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8435-L8440) · [Before (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4697-L4698)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       onSurveysLoaded(PP) {
+         return this._surveyCallbacks.push(PP), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((JP => JP !== PP))
+         }
```

#### 192. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4700-L4701` → after: `L8442-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8442-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8442-L8523) · [Before (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4700-L4701)

```diff
-       set material(xx) {
-         xx && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (xx.sideOrientation = null), this._setMaterial(xx)
+       getSurveys(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var RP;
+         const AP = null !== (RP = this._client) && void 0 !== RP ? RP : this._initialClientState;
+         if (!AP || this._disposed) return;
+         if (this._config.disableSurveys) return yg.info(Yj), PP([]);
+         const fP = AP.kv.get(SJ);
+         if (fP && !JP) return PP(fP, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((JP => {
+           let {
+             surveys: RP,
+             context: AP
+           } = JP;
+           this._disposed || PP(RP, AP)
+ ... (66 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4703-L4704` → after: `L8525-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8525-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8525-L8556) · [Before (L4703-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4703-L4704)

```diff
-       get source() {
-         return this._internalMeshDataInfo._source
+       _registerEventOrActionBasedSurveys(PP) {
+         var JP;
+         const RP = PP.filter((PP => function(PP) {
+           return !(!PP.start_date || PP.end_date)
+         }(PP) && (Ag(PP) || function(PP) {
+           var JP;
+           return !!(null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.actions) || void 0 === JP || null === (JP = JP.values) || void 0 === JP ? void 0 : JP.length)
+         }(PP))));
+         null === (JP = this._surveyEventReceiver) || void 0 === JP || JP.replace(RP)
+       }
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
+       }
+       _isSurveyCacheStale() {
+         var PP, JP;
+         const RP = null === (PP = null !== (JP = this._client) && void 0 !== JP ? JP : this._initialClientState) || void 0 === PP ? void 0 : PP.kv.get(GJ);
+ ... (16 more added lines; see GitHub link above)
```

#### 194. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4706-L4707` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8558-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8558-L8564) · [Before (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4706-L4707)

```diff
-       get cloneMeshMap() {
-         return this._internalMeshDataInfo.meshMap
+       _notifySurveyCallbacks(PP) {
+         for (const JP of this._surveyCallbacks) try {
+           if (!PP.isLoaded) return JP([], PP);
+           this.getSurveys(JP)
+         } catch (PP) {
+           yg.error("Error in survey callback", PP)
+         }
```

#### 195. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4709-L4710` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8566-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8566-L8569) · [Before (L4709-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4709-L4710)

```diff
-       get isUnIndexed() {
-         return this._unIndexed
+       getActiveMatchingSurveys(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!iR(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(PP, JP);
+         yg.warn("init was not called")
```

#### 196. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4712-L4713` → after: `L8571-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8571-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8571-L8611) · [Before (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4712-L4713)

```diff
-       set isUnIndexed(xx) {
-         this._unIndexed !== xx && (this._unIndexed = xx, this._markSubMeshesAsAttributesDirty())
+       onActiveMatchingSurveysChanged(PP) {
+         var JP, RP;
+         if (this._disposed) return () => {};
+         const AP = {
+           callback: PP,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(AP), this._startActiveMatchingSurveyConditions();
+         const fP = null === (JP = null !== (RP = this._client) && void 0 !== RP ? RP : this._initialClientState) || void 0 === JP ? void 0 : JP.kv.get(SJ);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !fP && !iR(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(AP, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(AP), () => {
+           var PP;
+           AP.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((PP => PP !== AP)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (PP = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === PP || PP.call(this), t … [truncated]
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4715-L4717` → after: `L8613-L8629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8613-L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8613-L8629) · [Before (L4715-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4715-L4717)

```diff
-       get worldMatrixInstancedBuffer() {
-         const xx = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-         return xx ? xx.instancesData : void 0
+       _getSurveyById(PP) {
+         let JP = null;
+         return this.getSurveys((RP => {
+           var AP;
+           JP = null !== (AP = RP.find((JP => JP.id === PP))) && void 0 !== AP ? AP : null
+         })), JP
+       }
+       _checkSurveyEligibility(PP) {
+         if (iR(this._surveyManager)) return {
+           eligible: !1,
+           reason: aj
+         };
+         const JP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
+         return JP ? this._surveyManager.checkSurveyEligibility(JP) : {
+           eligible: !1,
+           reason: "Survey not found"
+ ... (1 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4719-L4721` → after: `L8631-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8631-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8631-L8644) · [Before (L4719-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4719-L4721)

```diff
-       get previousWorldMatrixInstancedBuffer() {
-         const xx = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-         return xx ? xx.instancesPreviousData : void 0
+       _checkSurveyRenderability(PP) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
+         };
+         if (iR(this._surveyManager)) return {
+           eligible: !1,
+           reason: aj
+         };
+         const JP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
+         return JP ? this._surveyManager.checkSurveyRenderability(JP) : {
+           eligible: !1,
+           reason: "Survey not found"
+         }
```

#### 199. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4723-L4724` → after: `L8646-L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8646-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8646-L8655) · [Before (L4723-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4723-L4724)

```diff
-       get manualUpdateOfWorldMatrixInstancedBuffer() {
-         return this._instanceDataStorage.manualUpdate
+       canRenderSurvey(PP) {
+         if (iR(this._surveyManager)) return yg.warn("init was not called"), {
+           visible: !1,
+           disabledReason: aj
+         };
+         const JP = this._checkSurveyRenderability(PP);
+         return {
+           visible: JP.eligible,
+           disabledReason: JP.reason
+         }
```

#### 200. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4726-L4727` → after: `L8657-L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8657-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8657-L8676) · [Before (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4726-L4727)

```diff
-       set manualUpdateOfWorldMatrixInstancedBuffer(xx) {
-         this._instanceDataStorage.manualUpdate = xx
+       canRenderSurveyAsync(PP, JP) {
+         return iR(this._surveyManager) ? (yg.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: aj
+         })) : new Promise((RP => {
+           this.getSurveys((JP => {
+             var AP;
+             const fP = null !== (AP = JP.find((JP => JP.id === PP))) && void 0 !== AP ? AP : null;
+             if (fP) {
+               const PP = this._checkSurveyRenderability(fP);
+               RP({
+                 visible: PP.eligible,
+                 disabledReason: PP.reason
+               })
+             } else RP({
+               visible: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4729-L4730` → after: `L8678-L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8678-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8678-L8713) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4729-L4730)

```diff
-       get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
-         return this._instanceDataStorage.previousManualUpdate
+       renderSurvey(PP, JP, RP) {
+         var AP;
+         if (!this._configSource.isCapturing()) return;
+         if (iR(this._surveyManager)) return void yg.warn("init was not called");
+         const fP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
+         if (!(null == fP ? void 0 : fP.id)) return void yg.warn("Survey not found");
+         if (!pg.includes(fP.type)) return void yg.warn(`Surveys of type ${fP.type} cannot be rendered in the app`);
+         const sP = null == uJ ? void 0 : uJ.querySelector(JP);
+         if (sP) {
+           if (null === (AP = fP.appearance) || void 0 === AP ? void 0 : AP.surveyPopupDelaySeconds) {
+             yg.info(`Rendering survey ${fP.id} with delay of ${fP.appearance.surveyPopupDelaySeconds} seconds`);
+             const PP = setTimeout((() => {
+               var JP, AP;
+               this._renderTimeouts.delete(PP), !this._disposed && this._configSource.isCapturing() && (yg.info(`Rendering survey ${fP.id} with delay of ${null===(JP=fP.appearance)||void 0===JP?void 0:JP.surveyPopupDelaySeconds} seconds`), null === (AP = this._surveyManager) || vo … [truncated]
+             }), 1e3 * fP.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(PP)
+ ... (20 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4732-L4733` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8715-L8716) · [Before (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4732-L4733)

```diff
-       set manualUpdateOfPreviousWorldMatrixInstancedBuffer(xx) {
-         this._instanceDataStorage.previousManualUpdate = xx
+       cancelPendingSurvey(PP) {
+         iR(this._surveyManager) ? yg.warn("init was not called") : this._surveyManager.cancelSurvey(PP)
```

#### 203. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4735-L4736` → after: `L8718-L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8718-L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8718-L8720) · [Before (L4735-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4735-L4736)

```diff
-       get forceWorldMatrixInstancedBufferUpdate() {
-         return this._instanceDataStorage.forceMatrixUpdates
+       handlePageUnload() {
+         var PP, JP;
+         null === (PP = this._surveyManager) || void 0 === PP || null === (JP = PP.handlePageUnload) || void 0 === JP || JP.call(PP)
```

#### 204. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4738-L4739` → after: `L8722-L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8722-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8722-L8740) · [Before (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4738-L4739)

```diff
-       set forceWorldMatrixInstancedBufferUpdate(xx) {
-         this._instanceDataStorage.forceMatrixUpdates = xx
+     };
+ 
+     function Wj(PP, JP, RP) {
+       if (iR(PP)) return !1;
+       switch (RP) {
+         case "exact":
+           return PP === JP;
+         case "contains": {
+           const RP = JP.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(RP, "i").test(PP)
+         }
+         case "regex":
+           try {
+             return new RegExp(JP).test(PP)
+           } catch (PP) {
+             return !1
+ ... (3 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4741-L4753` → after: `L8742-L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8742-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8742-L8771) · [Before (L4741-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4741-L4753)

```diff
-       _copySource(xx, px) {
-         let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Px = this.pG();
-         if (xx._geometry && xx._geometry.applyToMesh(this), Yx.d.DeepCopy(xx, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Vzx", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
-           const px = xx._ranges;
-           for (const xx in px) Object.prototype.hasOwnProperty.call(px, xx) && px[xx] && this.createAnimationRange(xx, px[xx].from, px[xx].to)
-         }
-         if (xx.metadata && xx.metadata.clone ? this.metadata = xx.metadata.clone() : this.metadata = xx.metadata, this._internalMetadata = xx._internalMetadata, this.meshBlendingTag = xx.meshBlendingTag, qx.e && qx.e.HasTags(xx) && qx.e.AddTagsTo(this, qx.e.GetTags(xx, !0)), this … [truncated]
-           const Px = xx.getDescendants(!0);
-           for (let xx = 0; xx < Px.length; xx++) {
-             const Ux = Px[xx];
-             Ux._isMesh ? (Ex.parent = this, Ex.doNotCloneChildren = px, Ex.clonePhysicsImpostor = gx, Ex.cloneThinInstances = Zx, Ux.clone(this.name + "." + Ux.name, Ex)) : Ux.clone && Ux.clone(this.name + "." + Ux.name, this)
+     }
+     var mj = class {
+         constructor(PP) {
+           this._instance = PP, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new bI, this._checkStep = (PP, JP) => this._checkStepEvent(PP, JP) && this._checkStepUrl(PP, JP) && this._checkStepElement(PP, JP) && this._checkStepProperties(P … [truncated]
+         }
+         init() {
+           var PP, JP;
+           TR(null === (PP = this._instance) || void 0 === PP ? void 0 : PP._addCaptureHook) || (this._captureHookUnsubscribe = null === (JP = this._instance) || void 0 === JP ? void 0 : JP._addCaptureHook(((PP, JP) => {
+             this.on(PP, JP)
+           })))
+         }
+         dispose() {
+           var PP, JP;
+           null === (PP = this._captureHookUnsubscribe) || void 0 === PP || PP.call(this), this._captureHookUnsubscribe = void 0, null === (JP = this._instance) || void 0 === JP || null === (JP = JP.autocapture) || void 0 === JP || JP.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(PP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 206. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4756-L4762` → after: `L8774-L8775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8774-L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8774-L8775) · [Before (L4756-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4756-L4762)

```diff
-         if (xx.morphTargetManager && (this.morphTargetManager = xx.morphTargetManager), (0, Ox.d)(Px.getPhysicsEngine)) {
-           const px = Px.getPhysicsEngine();
-           if (gx && px)
-             if (1 === px.getPluginVersion()) {
-               const gx = px.getImpostorForPhysicsObject(xx);
-               gx && (this.physicsImpostor = gx.clone(this))
-             } else 2 === px.getPluginVersion() && xx.physicsBody && xx.physicsBody.clone(this)
+         replace(PP) {
+           this._actionRegistry.clear(), this._actionEvents.clear(), this.register(PP)
```

#### 207. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4764-L4766` → after: `L8777-L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8777-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8777-L8780) · [Before (L4764-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4764-L4766)

```diff
-         for (let Ux = 0; Ux < Px.jH.length; Ux++) {
-           const px = Px.jH[Ux];
-           px.emitter === xx && px.clone(px.name, this)
+         on(PP, JP) {
+           null != JP && 0 != PP.length && (this._actionEvents.has(PP) || this._actionEvents.has(JP.event)) && this._actionRegistry.forEach((PP => {
+             this._checkAction(JP, PP) && this._debugEventEmitter.emit("actionCaptured", PP.name)
+           }))
```

#### 208. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4768-L4770` → after: `L8782-L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8782-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8782-L8783) · [Before (L4768-L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4768-L4770)

```diff
-         if (this.skeleton = xx.skeleton, Zx && (xx._thinInstanceDataStorage.matrixData ? (this.Mgx("matrix", new Float32Array(xx._thinInstanceDataStorage.matrixData), 16, !xx._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = xx … [truncated]
-           const px = xx._userThinInstanceBuffersStorage;
-           for (const xx in px.data) this.Mgx(xx, new Float32Array(px.data[xx]), px.strides[xx], !px.vertexBuffers?.[xx]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[xx] = px.sizes[xx]
+         _addActionHook(PP) {
+           this.onAction("actionCaptured", (JP => PP(JP)))
```

#### 209. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4772-L4847` → after: `L8785-L8789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8785-L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8785-L8789) · [Before (L4772-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4772-L4847)

```diff
-         this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
-       }
-       constructor(xx) {
-         let px, gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Ux = arguments.length > 4 ? arguments[4] : void 0,
-           bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         super(xx, gx), this._internalMeshDataInfo = new mx, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new rx, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
-           xx && gx && (this._uniformBuffer ? this.transferToEffect(px) : gx.bindOnlyWorldMatrix(px))
-         };
-         let Fx = !1;
-         if (Zx && void 0 === Zx._addToSceneRootNodes) {
-           const xx = Zx;
-           px = xx.parent ?? null, Px = xx.source ?? null, Ux = xx.doNotCloneChildren ?? !1, bx = xx.clonePhysicsImpostor ?? !0, Fx = xx.cloneThinInstances ?? !1
-         } else px = Zx;
- ... (60 more removed lines; see GitHub link above)
+         _checkAction(PP, JP) {
+           if (null == (null == JP ? void 0 : JP.steps)) return !1;
+           for (const RP of JP.steps)
+             if (this._checkStep(PP, RP)) return !0;
+           return !1
```

#### 210. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4849-L4877` → after: `L8791-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8791-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8791-L8841) · [Before (L4849-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4849-L4877)

```diff
-         return null
-       }
-       removeLODLevel(xx) {
-         const px = this._internalMeshDataInfo;
-         for (let gx = 0; gx < px._LODLevels.length; gx++) px._LODLevels[gx].mesh === xx && (px._LODLevels.splice(gx, 1), xx && (xx._masterMesh = null));
-         return this._sortLODLevels(), this
-       }
-       getLOD(xx, px) {
-         const gx = this._internalMeshDataInfo;
-         if (!gx._LODLevels || 0 === gx._LODLevels.length) return this;
-         const Zx = px || this.Wm().vzx,
-           Px = xx.mode === nx.b.ORTHOGRAPHIC_CAMERA ? xx.minZ : Zx.centerWorld.subtract(xx.globalPosition).length();
-         let Ux = Px,
-           bx = 1;
-         if (gx._useLODScreenCoverage) {
-           const px = xx.screenArea;
- ... (13 more removed lines; see GitHub link above)
+         onAction(PP, JP) {
+           return this._debugEventEmitter.on(PP, JP)
+         }
+         _checkStepUrl(PP, JP) {
+           if (null == JP ? void 0 : JP.url) {
+             var RP;
+             const AP = null == PP || null === (RP = PP.properties) || void 0 === RP ? void 0 : RP.$current_url;
+             if (!AP || "string" != typeof AP) return !1;
+             if (!Wj(AP, JP.url, JP.url_matching || "contains")) return !1
+           }
+           return !0
+         }
+         _checkStepElement(PP, JP) {
+           return !!this._checkStepHref(PP, JP) && !!this._checkStepText(PP, JP) && !!this._checkStepSelector(PP, JP)
+         }
+         _checkStepHref(PP, JP) {
+ ... (35 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4880-L4906` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8845-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8845-L8847) · [Before (L4880-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4880-L4906)

```diff
-         return this.onLODLevelSelection && this.onLODLevelSelection(Ux, this, this), this
-       }
-       get geometry() {
-         return this._geometry
-       }
-       getTotalVertices() {
-         return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
-       }
-       getVerticesData(xx, px, gx, Zx) {
-         if (!this._geometry) return null;
-         let Px = Zx ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[xx]?.getFloatData(this.instances.length + 1, gx || px && 1 !== this._geometry.meshes.length);
-         return Px || (Px = this._geometry.getVerticesData(xx, px, gx)), Px
-       }
-       copyVerticesData(xx, px) {
-         this._geometry && this._geometry.copyVerticesData(xx, px)
-       }
- ... (11 more removed lines; see GitHub link above)
+         _getElementsList(PP) {
+           var JP;
+           return null == (null == PP || null === (JP = PP.properties) || void 0 === JP ? void 0 : JP.$elements) ? [] : null == PP ? void 0 : PP.properties.$elements
```

#### 212. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4908-L4911` → after: `L8849-L8915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8849-L8915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8849-L8915) · [Before (L4908-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4908-L4911)

```diff
-         return this._geometry.isVertexBufferUpdatable(xx)
-       }
-       getVerticesDataKinds(xx) {
-         if (!this._geometry) {
+         _checkStepProperties(PP, JP) {
+           return !(null == JP ? void 0 : JP.properties) || 0 === JP.properties.length || Gg(JP.properties.reduce(((PP, JP) => {
+             const RP = HR(JP.value) ? JP.value.map(String) : null != JP.value ? [String(JP.value)] : [];
+             return PP[JP.key] = {
+               values: RP,
+               operator: JP.operator || "exact"
+             }, PP
+           }), {}), null == PP ? void 0 : PP.properties)
+         }
+       },
+       Oj = class {
+         constructor(PP, JP) {
+           var RP, AP;
+           this._pendingActivatedItems = [], this._instance = PP, this._onActivationChanged = JP, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (RP = this._instance) || void 0 === RP || null = … [truncated]
+         }
+         _shouldPersistArmedActivation(PP) {
+ ... (51 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4913-L4914` → after: `L8917-L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8917-L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L8917-L9101) · [Before (L4913-L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4913-L4914)

```diff
-           if (this._delayInfo)
-             for (const px of this._delayInfo) xx.push(px);
+           RP.forEach((PP => {
+             var JP;
+             null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.actions) || void 0 === JP || JP.values.forEach((JP => {
+               if (fP.push(JP), JP.name) {
+                 var RP;
+                 const AP = null !== (RP = this._actionToItems.get(JP.name)) && void 0 !== RP ? RP : [];
+                 AP.includes(PP.id) || AP.push(PP.id), this._actionToItems.set(JP.name, AP)
+               }
+             }))
+           })), JP ? this._actionMatcher.replace(fP) : this._actionMatcher.register(fP)
+         }
+         _mergeItemMaps(PP, JP) {
+           JP.forEach(((JP, RP) => {
+             var AP;
+             const fP = null !== (AP = PP.get(RP)) && void 0 !== AP ? AP : [];
+             JP.forEach((PP => {
+ ... (169 more added lines; see GitHub link above)
```

#### 214. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4917-L4967` → after: `L9104-L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9104-L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9104-L9190) · [Before (L4917-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4917-L4967)

```diff
-         const px = this._geometry.getVerticesDataKinds();
-         if (!xx && this._userInstancedBuffersStorage)
-           for (const gx in this._userInstancedBuffersStorage.vertexBuffers) - 1 === px.indexOf(gx) && px.push(gx);
-         return px
-       }
-       getTotalIndices() {
-         return this._geometry ? this._geometry.getTotalIndices() : 0
-       }
-       qbx(xx, px) {
-         return this._geometry ? this._geometry.qbx(xx, px) : []
-       }
-       get isBlocked() {
-         return null !== this._masterMesh && void 0 !== this._masterMesh
-       }
-       isReady() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
- ... (35 more removed lines; see GitHub link above)
+         _getActivatedSessionKey() {
+           return wJ
+         }
+         _getActivationTimestampsKey() {
+           return IJ
+         }
+         _writeActivationTimestamps(PP) {
+           var JP;
+           null === (JP = this._instance) || void 0 === JP || null === (JP = JP.persistence) || void 0 === JP || JP.register({
+             $surveys_activated_timestamps: PP
+           })
+         }
+         _clearActivationTimestampsStore() {
+           var PP;
+           null === (PP = this._instance) || void 0 === PP || null === (PP = PP.persistence) || void 0 === PP || PP.unregister("$surveys_activated_timestamps")
+         }
+ ... (71 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4970-L5032` → after: `L9194-L9242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9194-L9242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9194-L9242) · [Before (L4970-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4970-L5032)

```diff
-         for (const Fx of this._internalMeshDataInfo._LODLevels)
-           if (Fx.mesh && !Fx.mesh.isReady(Px)) return !1;
-         return !0
-       }
-       get areNormalsFrozen() {
-         return this._internalMeshDataInfo._areNormalsFrozen
-       }
-       RN() {
-         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
-       }
-       unfreezeNormals() {
-         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
-       }
-       set overridenInstanceCount(xx) {
-         this._instanceDataStorage.overridenInstanceCount = xx
-       }
- ... (47 more removed lines; see GitHub link above)
+         set(PP, JP) {
+           this._instance.register("string" == typeof PP ? {
+             [PP]: JP
+           } : PP)
+         }
+         remove(PP) {
+           "string" != typeof PP ? PP.forEach((PP => this._instance.unregister(PP))) : this._instance.unregister(PP)
+         }
+       },
+       oj = class {
+         constructor(PP) {
+           this._instance = PP
+         }
+         get() {
+           const PP = this._instance.config;
+           return {
+ ... (33 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5034-L5046` → after: `L9244-L9249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9244-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9244-L9249) · [Before (L5034-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5034-L5046)

```diff
-           if (xx) Px = !0;
-           else
-             for (const xx of this.iH) {
-               if (xx.indexStart + xx.indexCount > Zx) {
-                 Px = !0;
-                 break
-               }
-               if (xx.verticesStart + xx.verticesCount > px) {
-                 Px = !0;
-                 break
-               }
-             }
-           if (!Px) return this.iH[0]
+           const fP = this._instance.onFeatureFlags((() => {
+             AP && PP()
+           }));
+           return AP = !0, () => {
+             AP = !1, JP(), fP(), null == bJ || bJ.removeEventListener("PHSurveyShown", RP)
+           }
```

#### 217. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5048-L5068` → after: `L9251-L9298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9251-L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9251-L9298) · [Before (L5048-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5048-L5068)

```diff
-         return this.releaseSubMeshes(), new Xx.e(0, 0, px, 0, this.getTotalIndices() || (this.isUnIndexed ? px : 0), this)
-       }
-       subdivide(xx) {
-         if (xx < 1) return;
-         const px = this.getTotalIndices();
-         let gx = px / xx | 0,
-           Zx = 0;
-         for (; gx % 3 !== 0;) gx++;
-         this.releaseSubMeshes();
-         for (let Px = 0; Px < xx && !(Zx >= px); Px++) Xx.e.CreateFromIndices(0, Zx, Zx + gx >= px ? px - Zx : gx, this, void 0, !1), Zx += gx;
-         this.refreshBoundingInfo(), this.synchronizeInstances()
-       }
-       setVerticesData(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Zx = arguments.length > 3 ? arguments[3] : void 0;
-         if (this._geometry) this._geometry.setVerticesData(xx, px, gx, Zx);
- ... (5 more removed lines; see GitHub link above)
+       };
+     const Nj = (null == bJ ? void 0 : bJ.location) ? Ql(bJ.location.hash, "__posthog") || Ql(location.hash, "state") : null,
+       cj = "_postHogToolbarParams",
+       Fj = dS("[Toolbar]"),
+       kj = dS("[FeatureFlags]"),
+       qj = dS("[FeatureFlags]", {
+         debugEnabled: !0
+       }),
+       ej = "\" failed. Feature flags didn't load in time.",
+       dj = [502, 504],
+       Kj = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
+       Bj = "connection_error",
+       Qj = PP => {
+         const JP = {};
+         for (let RP = 0; PP.length > RP; RP++) JP[PP[RP]] = !0;
+         return JP
+ ... (32 more added lines; see GitHub link above)
```

#### 218. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5070` → after: `L9300-L9302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9300-L9302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9300-L9302) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5070)

```diff
-         return this
+         return this._initializingClient = PP, this._logger = PP.logger.createLogger("[FeatureFlags]"), hj(PP.kv.initialize(), (() => {
+           this._initializingClient === PP && (this._initializingClient = void 0, this._client = PP, this._finishSetup(PP))
+         }))
```

#### 219. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5072-L5073` → after: `L9304-L9308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9304-L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9304-L9308) · [Before (L5072-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5072-L5073)

```diff
-       removeVerticesData(xx) {
-         this._geometry && this._geometry.removeVerticesData(xx)
+       _finishSetup(PP) {
+         var JP;
+         if (this._client === PP) return this._window && ES(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = PP.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagVal … [truncated]
+           this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
+         })), this._rebuildEventProperties(), this.initialize()
```

#### 220. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5075-L5078` → after: `L9310-L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9310-L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9310-L9311) · [Before (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5075-L5078)

```diff
-       markVerticesDataAsUpdatable(xx) {
-         let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const gx = this.getVertexBuffer(xx);
-         gx && gx.isUpdatable() !== px && this.setVerticesData(xx, this.getVerticesData(xx), px)
+       _resumeConfiguredInterval() {
+         this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
```

#### 221. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5080-L5083` → after: `L9313-L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9313-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9313-L9321) · [Before (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5080-L5083)

```diff
-       setVerticesBuffer(xx) {
-         let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         return this._geometry || (this._geometry = Bx.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(xx, gx, px), this
+       _syncAutomaticRefresh() {
+         var PP;
+         const JP = this._config.refreshIntervalMs,
+           RP = !this._config.remoteRequestsDisabled && this._document && !TR(JP) && JP > 0 ? JP : void 0;
+         this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = RP), RP !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), TR(RP) || (this._refreshIntervalMs = RP, this._dueRefreshIntervalMs = RP, this._scheduleNextRefresh(), (null === (PP = this._document) || … [truncated]
+           ES(this._document, PP, this._onUserInteraction, {
+             capture: !0
+           })
+         })))))
```

#### 222. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5085-L5086` → after: `L9323-L9324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9323-L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9323-L9324) · [Before (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5085-L5086)

```diff
-       updateVerticesData(xx, px, gx, Zx) {
-         return this._geometry ? (Zx ? (this.makeGeometryUnique(), this.updateVerticesData(xx, px, gx, !1)) : this._geometry.updateVerticesData(xx, px, gx), this) : this
+       _scheduleNextRefresh() {
+         TR(this._refreshIntervalMs) || (TR(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
```

#### 223. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5088-L5123` → after: `L9326-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9326-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9326-L9333) · [Before (L5088-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5088-L5123)

```diff
-       updateMeshPositions(xx) {
-         let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const gx = this.getVerticesData(Cx.h.PositionKind);
-         if (!gx) return this;
-         if (xx(gx), this.updateVerticesData(Cx.h.PositionKind, gx, !1, !1), px) {
-           const xx = this.qbx(),
-             px = this.getVerticesData(Cx.h.NormalKind);
-           if (!px) return this;
-           Hx.b.ComputeNormals(gx, xx, px), this.updateVerticesData(Cx.h.NormalKind, px, !1, !1)
-         }
-         return this
-       }
-       makeGeometryUnique() {
-         if (!this._geometry) return this;
-         if (1 === this._geometry.meshes.length) return this;
-         const xx = this._geometry,
- ... (20 more removed lines; see GitHub link above)
+       _stopAutomaticRefresh() {
+         var PP, JP;
+         TR(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (PP = this._document) || void 0 === PP || null === (JP = PP.removeEventListener) || void 0 === JP || JP.call(PP, "visibilitychange", this._onVisibilityChange), KS( … [truncated]
+           var JP, RP;
+           null === (JP = this._document) || void 0 === JP || null === (RP = JP.removeEventListener) || void 0 === RP || RP.call(JP, PP, this._onUserInteraction, {
+             capture: !0
+           })
+         }))), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0
```

#### 224. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5125-L5127` → after: `L9335-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9335-L9336) · [Before (L5125-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5125-L5127)

```diff
-       updateIndices(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         return this._geometry ? (this._geometry.updateIndices(xx, px, gx), this) : this
+       destroy() {
+         this._dispose()
```

#### 225. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5129-L5130` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9338-L9339) · [Before (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5129-L5130)

```diff
-       toLeftHanded() {
-         return this._geometry ? (this._geometry.toLeftHanded(), this) : this
+       dispose() {
+         this._dispose()
```

#### 226. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5132-L5151` → after: `L9341-L9343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9341-L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9341-L9343) · [Before (L5132-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5132-L5151)

```diff
-       _bind(xx, px, gx) {
-         let Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         if (!this._geometry) return this;
-         const Px = this.pG().uN();
-         let Ux;
-         if (this._unIndexed)
-           if (this._getRenderingFillMode(gx) === yx.b.WireFrameFillMode) Ux = xx._getLinesIndexBuffer(this.qbx(), Px);
-           else Ux = null;
-         else switch (this._getRenderingFillMode(gx)) {
-           case yx.b.PointFillMode:
-             Ux = null;
-             break;
-           case yx.b.WireFrameFillMode:
-             Ux = xx._getLinesIndexBuffer(this.qbx(), Px);
-             break;
-           default:
- ... (4 more removed lines; see GitHub link above)
+       _dispose() {
+         var PP, JP, RP;
+         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "NR"), this._settleReloads(this._activeReloads, "NR"), this._client && (this._clearDebouncer(), null … [truncated]
```

#### 227. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5153-L5163` → after: `L9345-L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9345-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9345-L9346) · [Before (L5153-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5153-L5163)

```diff
-       _bindDirect(xx, px) {
-         let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (!this._geometry) return this;
-         if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(xx), gx && this._userInstancedBuffersStorage && !this.hasThinInstances) {
-           if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
-             const xx = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-             for (const px in xx) this._userInstancedBuffersStorage.vertexBuffers[px] = xx[px]
-           }
-           this._geometry._bind(xx, px, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
-         } else this._geometry._bind(xx, px);
-         return this
+       get _config() {
+         return this._configSource.get()
```

#### 228. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5165-L5171` → after: `L9348-L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9348-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9348-L9350) · [Before (L5165-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5165-L5171)

```diff
-       _draw(xx, px, gx) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
-         const Zx = this.pG().uN(),
-           Px = Zx._currentMaterialContext,
-           Ux = Px && Px.useVertexPulling;
-         return this._unIndexed && px !== yx.b.WireFrameFillMode || px == yx.b.PointFillMode ? Zx.drawArraysType(px, xx.verticesStart, xx.verticesCount, this.forcedInstanceCount || gx) : px == yx.b.WireFrameFillMode ? Zx.drawElementsType(px, 0, xx._linesIndexCount, this.forcedInst … [truncated]
+       _prop(PP) {
+         var JP;
+         return this._bootstrapState && PP in this._bootstrapState ? this._bootstrapState[PP] : null === (JP = this._client) || void 0 === JP ? void 0 : JP.kv.get(PP)
```

#### 229. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5173-L5174` → after: `L9352-L9353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9352-L9353) · [Before (L5173-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5173-L5174)

```diff
-       registerBeforeRender(xx) {
-         return this.onBeforeRenderObservable.add(xx), this
+       _clearBootstrapState() {
+         return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
```

#### 230. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5176-L5177` → after: `L9355-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9355-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9355-L9357) · [Before (L5176-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5176-L5177)

```diff
-       unregisterBeforeRender(xx) {
-         return this.onBeforeRenderObservable.removeCallback(xx), this
+       _fallBackToPersistedFlags() {
+         var PP;
+         return !TR(null === (PP = this._client) || void 0 === PP ? void 0 : PP.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
```

#### 231. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5179-L5180` → after: `L9359-L9363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9359-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9359-L9363) · [Before (L5179-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5179-L5180)

```diff
-       registerAfterRender(xx) {
-         return this.onAfterRenderObservable.add(xx), this
+       _set(PP) {
+         this._persist((() => {
+           var JP;
+           return null === (JP = this._client) || void 0 === JP ? void 0 : JP.kv.set(PP)
+         }))
```

#### 232. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5182-L5183` → after: `L9365-L9398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9365-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9365-L9398) · [Before (L5182-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5182-L5183)

```diff
-       unregisterAfterRender(xx) {
-         return this.onAfterRenderObservable.removeCallback(xx), this
+       _markCrossTabFeatureFlagSnapshot(PP, JP, RP) {
+         if (!this._crossTabPersistence || !PP.$enabled_feature_flags) return;
+         const AP = this._prop("$enabled_feature_flags") || {},
+           fP = PP.$enabled_feature_flags || {},
+           sP = JP.flags || JP.featureFlags,
+           SP = JP.flags ? Object.entries(JP.flags).filter((PP => {
+             let [, JP] = PP;
+             return !(null == JP ? void 0 : JP.failed)
+           })).map((PP => {
+             let [JP] = PP;
+             return JP
+           })) : [],
+           wP = !!JP.errorsWhileComputingFlags && !!JP.flags,
+           yP = wP ? SP : RP && !HR(sP) ? Object.keys(sP || {}) : Array.from(new Set([...Object.keys(AP), ...Object.keys(fP)])),
+           zP = this._prop("$feature_flag_payloads") || {},
+           pP = PP.$feature_flag_payloads || {},
+ ... (18 more added lines; see GitHub link above)
```

#### 233. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5185-L5292` → after: `L9400-L9404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9400-L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9400-L9404) · [Before (L5185-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5185-L5292)

```diff
-       _getInstancesRenderList(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const gx = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
-         if (this._instanceDataStorage.isFrozen) {
-           if (px) return gx.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[xx] = !1, gx.batchCacheReplacementModeInFrozenMode.renderSelf[xx] = !0, gx.batchCacheReplacementModeInFrozenMode;
-           if (gx.previousBatch) return gx.previousBatch
-         }
-         const Zx = this.pG(),
-           Px = Zx._isInIntermediateRendering(),
-           Ux = Px ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
-           bx = gx.batchCache;
-         if (bx.mustReturn = !1, bx.renderSelf[xx] = px || !Ux && this.isEnabled() && this.isVisible, bx.visibleInstances[xx] = null, gx.visibleInstances && !px) {
-           const px = gx.visibleInstances,
-             Ux = Zx.getRenderId(),
-             Fx = Px ? px.intermediateDefaultRenderId : px.defaultRenderId;
-           bx.visibleInstances[xx] = px[Ux], !bx.visibleInstances[xx] && Fx && (bx.visibleInstances[xx] = px[Fx])
- ... (92 more removed lines; see GitHub link above)
+       _persist(PP) {
+         try {
+           PP()
+         } catch (PP) {
+           this._logger.error("Failed to update feature flag persistence", PP)
```

#### 234. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5300-L5311` → after: `L9407-L9411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9407-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9407-L9411) · [Before (L5300-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5300-L5311)

```diff
-       _rebuild() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const px in this._instanceDataStorage.renderPasses) {
-           const gx = this._instanceDataStorage.renderPasses[px];
-           this._disposeInstanceDataStorageRenderPass(gx, xx)
-         }
-         if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, xx), this._userInstancedBuffersStorage) {
-           for (const px in this._userInstancedBuffersStorage.vertexBuffers) {
-             const gx = this._userInstancedBuffersStorage.vertexBuffers[px];
-             gx && (xx && gx.dispose(), this._userInstancedBuffersStorage.vertexBuffers[px] = null)
-           }
-           this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
+       _rebuildEventProperties() {
+         const PP = {};
+         for (const AP of [GP, LP, gP, HP]) {
+           const JP = this._prop(AP);
+           TR(JP) || (PP[AP] = JP)
```

#### 235. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5313` → after: `L9413-L9441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9413-L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9413-L9441) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5313)

```diff
-         this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(xx)
+         this._baseEventProperties = PP;
+         const JP = Lf({}, PP),
+           RP = this._prop(vP);
+         if (RP)
+           for (const [AP, fP] of Object.entries(RP)) JP[`$feature/${AP}`] = fP;
+         this._eventPropertiesWithFlagValues = JP
+       }
+       _isCacheStale() {
+         const PP = this._config.cacheTtlMs;
+         if (!PP || 0 >= PP) return !1;
+         const JP = this._prop(IP);
+         return "number" != typeof JP || Date.now() - JP > PP
+       }
+       _checkAndTriggerStaleRefresh() {
+         return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5315-L5476` → after: `L9443-L9457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9443-L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9443-L9457) · [Before (L5315-L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5315-L5476)

```diff
-       _releaseRenderPassId(xx) {
-         const px = this._instanceDataStorage.renderPasses[xx];
-         if (px && (this._disposeInstanceDataStorageRenderPass(px, !0), delete this._instanceDataStorage.renderPasses[xx]), this._userInstancedBuffersStorage?.renderPasses) {
-           const px = this._userInstancedBuffersStorage.renderPasses[xx];
-           if (px)
-             for (const xx in px) px[xx]?.dispose();
-           delete this._userInstancedBuffersStorage.renderPasses[xx]
-         }
-         const gx = this._userInstancedBuffersStorage?.interleavedBuffers;
-         gx?.[xx] && (gx[xx].buffer.dispose(), delete gx[xx])
-       }
-       _freeze() {
-         if (this.iH) {
-           for (let xx = 0; xx < this.iH.length; xx++) this._getInstancesRenderList(xx);
-           this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
-         }
- ... (146 more removed lines; see GitHub link above)
+       initialize() {
+         var PP, JP;
+         const RP = this._config,
+           AP = null !== (PP = null === (JP = RP.bootstrap) || void 0 === JP ? void 0 : JP.featureFlags) && void 0 !== PP ? PP : {};
+         if (Object.keys(AP).length) {
+           var fP, sP;
+           const PP = null !== (fP = null === (sP = RP.bootstrap) || void 0 === sP ? void 0 : sP.featureFlagPayloads) && void 0 !== fP ? fP : {},
+             JP = Object.keys(AP).filter((PP => !TR(AP[PP]))).reduce(((PP, JP) => (PP[JP] = AP[JP], PP)), {}),
+             SP = Object.keys(PP).filter((PP => JP[PP])).reduce(((JP, RP) => (JP[RP] = PP[RP], JP)), {});
+           return this._receivedFeatureFlags({
+             featureFlags: JP,
+             featureFlagPayloads: SP
+           }, void 0, {
+             persist: !1
+           })
```

#### 237. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5480-L5489` → after: `L9460-L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9460-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9460-L9476) · [Before (L5480-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5480-L5489)

```diff
-       _normalizeSkinWeightsAndExtra() {
-         const xx = this.getVerticesData(Cx.h.MatricesWeightsExtraKind),
-           px = this.getVerticesData(Cx.h.MatricesWeightsKind),
-           gx = px.length;
-         for (let Zx = 0; Zx < gx; Zx += 4) {
-           let gx = px[Zx] + px[Zx + 1] + px[Zx + 2] + px[Zx + 3];
-           if (gx += xx[Zx] + xx[Zx + 1] + xx[Zx + 2] + xx[Zx + 3], 0 === gx) px[Zx] = 1;
-           else {
-             const Px = 1 / gx;
-             px[Zx] *= Px, px[Zx + 1] *= Px, px[Zx + 2] *= Px, px[Zx + 3] *= Px, xx[Zx] *= Px, xx[Zx + 1] *= Px, xx[Zx + 2] *= Px, xx[Zx + 3] *= Px
+       updateFlags(PP, JP, RP) {
+         var AP, fP;
+         const sP = (null == RP ? void 0 : RP.merge) && null !== (AP = this._prop("$enabled_feature_flags")) && void 0 !== AP ? AP : {},
+           SP = (null == RP ? void 0 : RP.merge) && null !== (fP = this._prop("$feature_flag_payloads")) && void 0 !== fP ? fP : {},
+           GP = Lf(Lf({}, sP), PP),
+           lP = Lf(Lf({}, SP), JP),
+           wP = {};
+         for (const [IP, gP] of Object.entries(GP)) wP[IP] = {
+           key: IP,
+           enabled: xs(gP),
+           variant: Ls(gP),
+           reason: void 0,
+           metadata: TR(null == lP ? void 0 : lP[IP]) ? void 0 : {
+             id: 0,
+             version: void 0,
+             description: void 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 238. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5502-L5539` → after: `L9479-L9487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9479-L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9479-L9487) · [Before (L5502-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5502-L5539)

```diff
-         const gx = px.length;
-         let Zx = 0,
-           Px = 0,
-           Ux = 0,
-           bx = 0;
-         const Fx = null === xx ? 4 : 8,
-           fx = [];
-         for (let wx = 0; wx <= Fx; wx++) fx[wx] = 0;
-         for (let wx = 0; wx < gx; wx += 4) {
-           let gx = px[wx],
-             zx = gx,
-             kx = 0 === zx ? 0 : 1;
-           for (let Px = 1; Px < Fx; Px++) {
-             const Ux = Px < 4 ? px[wx + Px] : xx[wx + Px - 4];
-             Ux > gx && Zx++, 0 !== Ux && kx++, zx += Ux, gx = Ux
-           }
- ... (22 more removed lines; see GitHub link above)
+         this._receivedFeatureFlags({
+           flags: wP
+         })
+       }
+       get hasLoadedFlags() {
+         return this._hasLoadedFlags
+       }
+       getFlags() {
+         return Object.keys(this.getFlagVariants())
```

#### 239. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5541-L5543` → after: `L9489-L9529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9489-L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9489-L9529) · [Before (L5541-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5541-L5543)

```diff
-       _checkDelayState() {
-         const xx = this.pG();
-         return this._geometry ? this._geometry.load(xx) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(xx)), this
+       getFlagsWithDetails() {
+         const PP = this._prop(lP),
+           JP = this._prop(HP),
+           RP = this._prop(ZP);
+         if (!RP && !JP) return PP || {};
+         const AP = QS({}, PP || {}),
+           fP = [...new Set([...Object.keys(RP || {}), ...Object.keys(JP || {})])];
+         for (const GP of fP) {
+           var sP, SP;
+           const PP = AP[GP],
+             fP = null == JP ? void 0 : JP[GP],
+             lP = TR(fP) ? null !== (sP = null == PP ? void 0 : PP.enabled) && void 0 !== sP && sP : !!fP,
+             wP = TR(fP) ? null == PP ? void 0 : PP.variant : "string" == typeof fP ? fP : void 0,
+             IP = null == RP ? void 0 : RP[GP],
+             gP = Lf(Lf({}, PP), {}, {
+               enabled: lP,
+ ... (25 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5545-L5548` → after: `L9531-L9558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9531-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9531-L9558) · [Before (L5545-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5545-L5548)

```diff
-       _queueLoad(xx) {
-         xx.addPendingData(this);
-         const px = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
-         return (async () => {
+       getFlagVariants() {
+         const PP = this._prop(vP),
+           JP = this._prop(HP);
+         if (!JP) return PP || {};
+         const RP = QS({}, PP || {}),
+           AP = Object.keys(JP);
+         for (let fP = 0; AP.length > fP; fP++) RP[AP[fP]] = JP[AP[fP]];
+         return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
+           enabledFlags: PP,
+           overriddenFlags: JP,
+           finalFlags: RP
+         }), this._override_warning = !0), RP
+       }
+       getFlagPayloads() {
+         const PP = this._prop(LP),
+           JP = this._prop(ZP);
+ ... (12 more added lines; see GitHub link above)
```

#### 241. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5550-L5553` → after: `L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9560) · [Before (L5550-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5550-L5553)

```diff
-             const gx = await xx._loadDelayedFileAsync(this.delayLoadingFile, px, !0);
-             gx instanceof ArrayBuffer ? this._delayLoadingFunction(gx, this) : this._delayLoadingFunction(JSON.parse(gx), this);
-             for (const xx of this.instances) xx.refreshBoundingInfo(), xx._syncSubMeshes();
-             this.delayLoadState = 1, xx.removePendingData(this)
+             PP()
```

#### 242. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5555` → after: `L9562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9562) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5555)

```diff
-             xx.removePendingData(this), xx.Iy || Wx.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${gx}`)
+             this._logger.error("Error while running feature flags reloading callback", PP)
```

#### 243. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5557` → after: `L9564-L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9564-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9564-L9566) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5557)

```diff
-         })(), this
+         })), this._reloadDebouncer = setTimeout((() => {
+           this._callFlagsEndpoint()
+         }), 5)))
```

#### 244. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5559-L5560` → after: `L9568-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9568-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9568-L9573) · [Before (L5559-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5559-L5560)

```diff
-       isInFrustum(xx) {
-         return 2 !== this.delayLoadState && (!!super.isInFrustum(xx) && (this._checkDelayState(), !0))
+       reloadFeatureFlagsAsync() {
+         return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
+           status: "skipped"
+         }) : new Promise((PP => {
+           this._pendingReloads.add(PP), this.reloadFeatureFlags()
+         }))
```

#### 245. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5562-L5592` → after: `L9575-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9575-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9575-L9578) · [Before (L5562-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5562-L5592)

```diff
-       setMaterialById(xx) {
-         const px = this.pG().materials;
-         let gx;
-         for (gx = px.length - 1; gx > -1; gx--)
-           if (px[gx].id === xx) return this.material = px[gx], this;
-         const Zx = this.pG().multiMaterials;
-         for (gx = Zx.length - 1; gx > -1; gx--)
-           if (Zx[gx].id === xx) return this.material = Zx[gx], this;
-         return this
-       }
-       getAnimatables() {
-         const xx = [];
-         return this.material && xx.push(this.material), this.skeleton && xx.push(this.skeleton), xx
-       }
-       bakeTransformIntoVertices(xx) {
-         if (!this.isVerticesDataPresent(Cx.h.PositionKind)) return this;
- ... (15 more removed lines; see GitHub link above)
+       _settleReloads(PP, JP) {
+         PP.forEach((PP => PP({
+           status: JP
+         }))), PP.clear()
```

#### 246. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5594-L5596` → after: `L9580-L9581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9580-L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9580-L9581) · [Before (L5594-L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5594-L5596)

```diff
-       bakeCurrentTransformIntoVertices() {
-         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(xx), this
+       _clearDebouncer() {
+         clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
```

#### 247. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5598-L5599` → after: `L9583-L9586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9583-L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9583-L9586) · [Before (L5598-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5598-L5599)

```diff
-       get _positions() {
-         return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
+       onReloading(PP) {
+         return this._reloadingHandlers.push(PP), () => {
+           this._reloadingHandlers = this._reloadingHandlers.filter((JP => JP !== PP))
+         }
```

#### 248. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5601-L5602` → after: `L9588-L9589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9588-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9588-L9589) · [Before (L5601-L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5601-L5602)

```diff
-       _resetPointsArrayCache() {
-         return this._geometry && this._geometry._resetPointsArrayCache(), this
+       ensureFlagsLoaded() {
+         this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
```

#### 249. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5604-L5605` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9591-L9592) · [Before (L5604-L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5604-L5605)

```diff
-       _generatePointsArray() {
-         return !!this._geometry && this._geometry._generatePointsArray()
+       setAnonymousDistinctId(PP) {
+         this.$anon_distinct_id = PP
```

#### 250. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5607-L5616` → after: `L9594-L9595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9594-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9594-L9595) · [Before (L5607-L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5607-L5616)

```diff
-       clone() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           gx = arguments.length > 2 ? arguments[2] : void 0,
-           Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         if (px && void 0 === px._addToSceneRootNodes) {
-           const gx = px;
-           return Ex.source = this, Ex.doNotCloneChildren = gx.doNotCloneChildren, Ex.clonePhysicsImpostor = gx.clonePhysicsImpostor, Ex.cloneThinInstances = gx.cloneThinInstances, new jx(xx, this.pG(), Ex)
-         }
-         return new jx(xx, this.pG(), px, this, gx, Zx)
+       setReloadingPaused(PP) {
+         this._reloadingDisabled = PP
```

#### 251. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5618-L5686` → after: `L9597-L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9597-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9597-L9598) · [Before (L5618-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5618-L5686)

```diff
-       dispose(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
-         const gx = this._internalMeshDataInfo;
-         if (gx._onBeforeDrawObservable && gx._onBeforeDrawObservable.clear(), gx._onBeforeBindObservable && gx._onBeforeBindObservable.clear(), gx._onBeforeRenderObservable && gx._onBeforeRenderObservable.clear(), gx._onAfterRenderObservable && gx._onAfterRenderObservable.clear() … [truncated]
-           if (gx.meshMap)
-             for (const xx in gx.meshMap) {
-               const px = gx.meshMap[xx];
-               px && (px._internalMeshDataInfo._source = null, gx.meshMap[xx] = void 0)
-             }
-           gx._source && gx._source._internalMeshDataInfo.meshMap && (gx._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
-         } else {
-           const xx = this.pG().meshes;
-           for (const px of xx) {
-             const xx = px;
-             xx._internalMeshDataInfo && xx._internalMeshDataInfo._source && xx._internalMeshDataInfo._source === this && (xx._internalMeshDataInfo._source = null)
- ... (53 more removed lines; see GitHub link above)
+       resetFlagCallReported() {
+         this._remove(pP)
```

#### 252. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5688-L5698` → after: `L9600-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9600-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9600-L9629) · [Before (L5688-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5688-L5698)

```diff
-       _convertToUnIndexedMesh() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const px = this.getVerticesDataKinds().filter((xx => !this.getVertexBuffer(xx)?.getIsInstanced())),
-           gx = this.qbx(!1, !0),
-           Zx = {},
-           Px = (xx, px) => {
-             const Zx = new Float32Array(gx.length * px);
-             let Px = 0;
-             for (let Ux = 0; Ux < gx.length; Ux++)
-               for (let bx = 0; bx < px; bx++) Zx[Px++] = xx[gx[Ux] * px + bx];
-             return Zx
+       _callFlagsEndpoint(PP) {
+         var JP;
+         this._clearDebouncer();
+         const RP = this._client;
+         if (!RP || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
+         if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
+         const AP = {
+           token: RP.projectToken,
+           distinct_id: RP.distinctId,
+           groups: RP.groups,
+           $anon_distinct_id: this.$anon_distinct_id,
+           person_properties: Lf(Lf(Lf({}, RP.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
+             $lib: RP.library.name,
+             $lib_version: RP.library.version
+           }),
+           group_properties: this._prop(yP),
+ ... (14 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5700-L5733` → after: `L9631-L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9631-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9631-L9672) · [Before (L5700-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5700-L5733)

```diff
-           Ux = this.Wm(),
-           bx = this.geometry ? this.iH.slice(0) : [];
-         for (const Fx of px) Zx[Fx] = this.getVerticesData(Fx);
-         for (const Fx of px) {
-           const px = this.getVertexBuffer(Fx),
-             Ux = px.getSize();
-           if (xx && Fx === Cx.h.NormalKind) {
-             const xx = this._getFlattenedNormals(gx, Zx[Cx.h.PositionKind]);
-             this.setVerticesData(Cx.h.NormalKind, xx, px.isUpdatable(), Ux)
-           } else this.setVerticesData(Fx, Px(Zx[Fx], Ux), px.isUpdatable(), Ux)
-         }
-         if (this.morphTargetManager) {
-           for (let px = 0; px < this.morphTargetManager.numTargets; px++) {
-             const Zx = this.morphTargetManager.getTarget(px),
-               Ux = Zx.getPositions();
-             Zx.izx(Px(Ux, 3));
- ... (18 more removed lines; see GitHub link above)
+           jP = PP => {
+             var JP, RP;
+             const fP = null !== (JP = PP.json) && void 0 !== JP ? JP : {},
+               sP = 200 !== PP.statusCode;
+             if (this._requestInFlight = !1, lP !== this._requestGeneration) return void gP();
+             if (this._trackStatusZeroReachability(PP.statusCode), sP || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), AP.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(IP, "skipped");
+             this._flagsLoadedFromRemote = !sP;
+             const GP = [];
+             PP.error ? GP.push(PP.error instanceof Error && "AbortError" === PP.error.name ? "timeout" : PP.error instanceof Error ? Bj : "unknown_error") : 200 !== PP.statusCode && GP.push(`api_error_${PP.statusCode}`), fP.errorsWhileComputingFlags && GP.push("errors_while_compu … [truncated]
+             const jP = !!(null === (RP = fP.quotaLimited) || void 0 === RP ? void 0 : RP.includes("feature_flags"));
+             jP && GP.push("quota_limited"), this._set({
+               [wP]: GP
+             }), jP ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : AP.disable_flags || this._receivedFeatureFlags … [truncated]
+               partialResponse: SP
+             }), this._settleReloads(IP, AP.disable_flags ? "skipped" : GP.length || !fP.flags && !fP.featureFlags ? "error" : "loaded"), gP()
+           },
+ ... (26 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5735-L5736` → after: `L9674-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9674-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9674-L9675) · [Before (L5735-L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5735-L5736)

```diff
-       convertToFlatShadedMesh() {
-         return this._convertToUnIndexedMesh(!0)
+       _hasStatusZeroCircuitBreakerTripped() {
+         return kl(this._consecutiveStatusZeroFailures, 3)
```

#### 255. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5738-L5739` → after: `L9677-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9677-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9677-L9678) · [Before (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5738-L5739)

```diff
-       convertToUnIndexedMesh() {
-         return this._convertToUnIndexedMesh()
+       _trackStatusZeroReachability(PP) {
+         this._consecutiveStatusZeroFailures = ql(PP, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
```

#### 256. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5741-L5810` → after: `L9680-L9724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9680-L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9680-L9724) · [Before (L5741-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5741-L5810)

```diff
-       flipFaces() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const px = Hx.b.ExtractFromMesh(this);
-         let gx;
-         if (xx && this.isVerticesDataPresent(Cx.h.NormalKind) && px.normals) {
-           for (gx = 0; gx < px.normals.length; gx++) px.normals[gx] *= -1;
-           this.setVerticesData(Cx.h.NormalKind, px.normals, this.isVertexBufferUpdatable(Cx.h.NormalKind))
-         }
-         if (px.indices) {
-           let xx;
-           for (gx = 0; gx < px.indices.length; gx += 3) xx = px.indices[gx + 1], px.indices[gx + 1] = px.indices[gx + 2], px.indices[gx + 2] = xx;
-           this.setIndices(px.indices, null, this.isVertexBufferUpdatable(Cx.h.PositionKind), !0)
-         }
-         return this
-       }
-       increaseVertices() {
- ... (54 more removed lines; see GitHub link above)
+       getFeatureFlag(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var RP;
+         if (JP.fresh && !this._flagsLoadedFromRemote) return;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + PP + ej);
+         if (this._checkAndTriggerStaleRefresh()) return;
+         const AP = this.getFeatureFlagResult(PP, JP);
+         return null !== (RP = null == AP ? void 0 : AP.variant) && void 0 !== RP ? RP : null == AP ? void 0 : AP.enabled
+       }
+       getFeatureFlagDetails(PP) {
+         return this.getFlagsWithDetails()[PP]
+       }
+       getFeatureFlagPayload(PP) {
+         const JP = this.getFeatureFlagResult(PP, {
+           send_event: !1
+         });
+ ... (29 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5812-L5851` → after: `L9726-L9761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9726-L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9726-L9761) · [Before (L5812-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5812-L5851)

```diff
-           const zx = [],
-             kx = [],
-             sx = [],
-             ax = [],
-             wx = [],
-             Nx = [],
-             lx = [],
-             Ix = [];
-           let cx, vx = 0;
-           const dx = {};
-           let Yx, qx;
-           for (let xx = 0; xx < gx.length; xx += 3) {
-             qx = [gx[xx], gx[xx + 1], gx[xx + 2]], cx = [];
-             for (let xx = 0; xx < 3; xx++) {
-               cx[xx] = "";
-               for (let px = 0; px < 3; px++) Math.abs(Zx[3 * qx[xx] + px]) < 1e-8 && (Zx[3 * qx[xx] + px] = 0), cx[xx] += Zx[3 * qx[xx] + px] + "|"
- ... (24 more removed lines; see GitHub link above)
+           var jP, vP, yP, zP, LP, HP, ZP, nP, DP, TP, hP, aP, YP;
+           HR(IP[PP]) ? IP[PP].push(SP) : IP[PP] = [SP], this._set(Lf({
+             [pP]: IP
+           }, wP ? {
+             [xP]: wP
+           } : {}));
+           const JP = this.getFeatureFlagDetails(PP),
+             RP = [...null !== (jP = this._prop("$feature_flag_errors")) && void 0 !== jP ? jP : []];
+           TR(fP) && RP.push("flag_missing");
+           const AP = {
+             $feature_flag: PP,
+             $feature_flag_response: fP,
+             $feature_flag_payload: null != sP ? sP : null,
+             $feature_flag_request_id: GP,
+             $feature_flag_evaluated_at: lP,
+             $feature_flag_bootstrapped_response: null !== (vP = null === (yP = this._config.bootstrap) || void 0 === yP || null === (yP = yP.featureFlags) || void 0 === yP ? void 0 : yP[PP]) && void 0 !== vP ? vP : null,
+ ... (20 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5854-L5858` → after: `L9764-L9765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9764-L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9764-L9765) · [Before (L5854-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5854-L5858)

```diff
-       static _instancedMeshFactory(xx, px) {
-         throw (0, Ox.m)("InstancedMesh")
-       }
-       static _PhysicsImpostorParser(xx, px, gx) {
-         throw (0, Ox.m)("PhysicsImpostor")
+       getRemoteConfigPayload(PP, JP) {
+         this._getRemoteConfigPayload(PP, JP)
```

#### 259. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5860-L5939` → after: `L9767-L9771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9767-L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9767-L9771) · [Before (L5860-L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5860-L5939)

```diff
-       createInstance(xx) {
-         const px = jx._instancedMeshFactory(xx, this);
-         return px.parent = this.parent, px
-       }
-       synchronizeInstances() {
-         for (let xx = 0; xx < this.instances.length; xx++) {
-           this.instances[xx]._syncSubMeshes()
-         }
-         return this
-       }
-       optimizeIndices(xx) {
-         const px = this.qbx(),
-           gx = this.getVerticesData(Cx.h.PositionKind);
-         if (!gx || !px) return this;
-         const Zx = [];
-         for (let Ux = 0; Ux < gx.length; Ux += 3) Zx.push(ox.o.FromArray(gx, Ux));
- ... (64 more removed lines; see GitHub link above)
+       _getRemoteConfigPayload(PP, JP) {
+         var RP = this;
+         return BR((function*() {
+           const AP = RP._client;
+           if (!AP) return;
```

#### 260. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5941-L6000` → after: `L9773-L9777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9773-L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9773-L9777) · [Before (L5941-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L5941-L6000)

```diff
-             data: {},
-             sizes: {},
-             strides: {}
-           };
-           for (const xx in this._userThinInstanceBuffersStorage.data) px.data[xx] = Array.from(this._userThinInstanceBuffersStorage.data[xx]), px.sizes[xx] = this._userThinInstanceBuffersStorage.sizes[xx], px.strides[xx] = this._userThinInstanceBuffersStorage.strides[xx];
-           xx.thinInstances.userThinInstance = px
-         }
-         return Kx.e.AppendSerializedAnimations(this, xx), xx.hI = this.serializeAnimationRanges(), xx.layerMask = this.layerMask, xx.alphaIndex = this.alphaIndex, xx.hasVertexAlpha = this.hasVertexAlpha, xx.overlayAlpha = this.overlayAlpha, xx.overlayColor = this.overlayColor.dbx … [truncated]
-       }
-       _syncGeometryWithMorphTargetManager() {
-         if (!this.geometry) return;
-         this._markSubMeshesAsAttributesDirty();
-         const xx = this._internalAbstractMeshDataInfo._morphTargetManager;
-         if (xx && xx.vertexCount) {
-           if (xx.vertexCount !== this.getTotalVertices()) return Wx.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
-           if (xx.isUsingTextureForTargets) return;
- ... (44 more removed lines; see GitHub link above)
+               distinct_id: AP.distinctId,
+               token: AP.projectToken,
+               person_properties: {
+                 $lib: AP.library.name,
+                 $lib_version: AP.library.version
```

#### 261. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6002-L6003` → after: `L9779-L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9779-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9779-L9797) · [Before (L6002-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6002-L6003)

```diff
-               Tx.b.ParseAnimationRanges(Px, gx, px), gx.autoAnimate && px.beginAnimation(Px, gx.autoAnimateFrom, gx.autoAnimateTo, gx.autoAnimateLoop, gx.autoAnimateSpeed || 1)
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

#### 262. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6005-L6009` → after: `L9799-L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9799-L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9799-L9802) · [Before (L6005-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6005-L6009)

```diff
-         if (xx.thinInstances) {
-           const px = xx.thinInstances;
-           if (Zx.CPx = !!px.enablePicking, px.matrixData ? (Zx.Mgx("matrix", new Float32Array(px.matrixData), 16, !1), Zx._thinInstanceDataStorage.matrixBufferSize = px.matrixBufferSize, Zx._thinInstanceDataStorage.instancesCount = px.instancesCount) : Zx._thinInstanceDataStorage … [truncated]
-             const px = xx.thinInstances.userThinInstance;
-             for (const xx in px.data) Zx.Mgx(xx, new Float32Array(px.data[xx]), px.strides[xx], !1), Zx._userThinInstanceBuffersStorage.sizes[xx] = px.sizes[xx]
+           try {
+             JP(GP)
+           } catch (PP) {
+             RP._logger.error("Remote config feature flag callback failed", PP)
```

#### 263. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6011-L6012` → after: `L9804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9804) · [Before (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6011-L6012)

```diff
-         }
-         return Zx
+         }))()
```

#### 264. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6014-L6071` → after: `L9806-L9811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9806-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9806-L9811) · [Before (L6014-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6014-L6071)

```diff
-       setPositionsForCPUSkinning() {
-         const xx = this._internalMeshDataInfo;
-         if (!xx._sourcePositions) {
-           const px = this.getVerticesData(Cx.h.PositionKind);
-           if (!px) return xx._sourcePositions;
-           xx._sourcePositions = new Float32Array(px), this.isVertexBufferUpdatable(Cx.h.PositionKind) || this.setVerticesData(Cx.h.PositionKind, px, !0)
-         }
-         return xx._sourcePositions
-       }
-       setNormalsForCPUSkinning() {
-         const xx = this._internalMeshDataInfo;
-         if (!xx._sourceNormals) {
-           const px = this.getVerticesData(Cx.h.NormalKind);
-           if (!px) return xx._sourceNormals;
-           xx._sourceNormals = new Float32Array(px), this.isVertexBufferUpdatable(Cx.h.NormalKind) || this.setVerticesData(Cx.h.NormalKind, px, !0)
-         }
- ... (42 more removed lines; see GitHub link above)
+       isFeatureEnabled(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (JP.fresh && !this._flagsLoadedFromRemote) return JP.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + PP + ej), JP.defaultValue;
+         const RP = this.getFeatureFlag(PP, JP);
+         return TR(RP) ? JP.defaultValue : !!RP
```

#### 265. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6073-L6086` → after: `L9813-L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9813-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9813-L9814) · [Before (L6073-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6073-L6086)

```diff
-       static MinMax(xx) {
-         let px = null,
-           gx = null;
-         for (const Zx of xx) {
-           const xx = Zx.Wm().boundingBox;
-           px && gx ? (px.minimizeInPlace(xx.minimumWorld), gx.maximizeInPlace(xx.maximumWorld)) : (px = xx.minimumWorld.clone(), gx = xx.maximumWorld.clone())
-         }
-         return px && gx ? {
-           min: px,
-           max: gx
-         } : {
-           min: ox.o.Zero(),
-           max: ox.o.Zero()
-         }
+       addFeatureFlagsHandler(PP) {
+         this.featureFlagEventHandlers.push(PP)
```

#### 266. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6088-L6090` → after: `L9816-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9816-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9816-L9817) · [Before (L6088-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6088-L6090)

```diff
-       static Center(xx) {
-         const px = xx instanceof Array ? jx.MinMax(xx) : xx;
-         return ox.o.Center(px.min, px.max)
+       removeFeatureFlagsHandler(PP) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((JP => JP !== PP))
```

#### 267. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6092-L6098` → after: `L9819-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9819-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9819-L9820) · [Before (L6092-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6092-L6098)

```diff
-       static MergeMeshes(xx) {
-         let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           gx = arguments.length > 2 ? arguments[2] : void 0,
-           Zx = arguments.length > 3 ? arguments[3] : void 0,
-           Px = arguments.length > 4 ? arguments[4] : void 0,
-           Ux = arguments.length > 5 ? arguments[5] : void 0;
-         return (0, hx.j)(jx._MergeMeshesCoroutine(xx, px, gx, Zx, Px, Ux, !1))
+       receivedFeatureFlags(PP, JP, RP) {
+         this._receivedFeatureFlags(PP, JP, RP)
```

#### 268. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6100-L6132` → after: `L9822-L9860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9822-L9860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9822-L9860) · [Before (L6100-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6100-L6132)

```diff
-       static async MergeMeshesAsync(xx) {
-         let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           gx = arguments.length > 2 ? arguments[2] : void 0,
-           Zx = arguments.length > 3 ? arguments[3] : void 0,
-           Px = arguments.length > 4 ? arguments[4] : void 0,
-           Ux = arguments.length > 5 ? arguments[5] : void 0;
-         return await (0, hx.i)(jx._MergeMeshesCoroutine(xx, px, gx, Zx, Px, Ux, !0), (0, hx.d)())
-       }
-       static * _MergeMeshesCoroutine(xx) {
-         let px, gx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Zx = arguments.length > 2 ? arguments[2] : void 0,
-           Px = arguments.length > 3 ? arguments[3] : void 0,
-           Ux = arguments.length > 4 ? arguments[4] : void 0,
-           bx = arguments.length > 5 ? arguments[5] : void 0,
-           Fx = arguments.length > 6 ? arguments[6] : void 0;
-         if (0 === (xx = xx.filter(Boolean)).length) return null;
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

#### 269. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6134-L6157` → after: `L9862-L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9862-L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9862-L9867) · [Before (L6134-L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6134-L6157)

```diff
-               if (gx.material) {
-                 const px = gx.material;
-                 if (px instanceof Jx.b) {
-                   for (let xx = 0; xx < px.Sgx.length; xx++) zx.indexOf(px.Sgx[xx]) < 0 && zx.push(px.Sgx[xx]);
-                   for (let Zx = 0; Zx < gx.iH.length; Zx++) kx.push(zx.indexOf(px.Sgx[gx.iH[Zx].materialIndex])), sx.push({
-                     start: xx + gx.iH[Zx].indexStart,
-                     count: gx.iH[Zx].indexCount
-                   })
-                 } else {
-                   zx.indexOf(px) < 0 && zx.push(px);
-                   for (let Zx = 0; Zx < gx.iH.length; Zx++) kx.push(zx.indexOf(px)), sx.push({
-                     start: xx + gx.iH[Zx].indexStart,
-                     count: gx.iH[Zx].indexCount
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
```

#### 270. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6159-L6165` → after: `L9869-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9869-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9869-L9969) · [Before (L6159-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6159-L6165)

```diff
-         }
-         if (bx && sx.length > 1) {
-           let xx = 0;
-           for (let px = 1; px < sx.length; px++) {
-             const gx = sx[xx],
-               Zx = sx[px];
-             kx[px] === kx[xx] && gx.start + gx.count === Zx.start ? gx.count += Zx.count : (xx++, sx[xx] = Zx, kx[xx] = kx[px])
+           let HP = yP,
+             ZP = zP,
+             nP = wP;
+           if (null == fP ? void 0 : fP.partialResponse) {
+             const PP = Object.keys(HP),
+               fP = ZP || {};
+             HP = Lf(Lf({}, JP), HP), ZP = Lf(Lf({}, RP), fP), PP.forEach((PP => {
+               PP in fP || null == ZP || delete ZP[PP]
+             })), nP = Lf(Lf({}, AP), nP)
+           } else if (PP.errorsWhileComputingFlags)
+             if (wP) {
+               const PP = new Set(Object.keys(wP).filter((PP => {
+                 var JP;
+                 return !(null === (JP = wP[PP]) || void 0 === JP ? void 0 : JP.failed)
+               })));
+               HP = Lf(Lf({}, JP), Object.fromEntries(Object.entries(HP).filter((JP => {
+ ... (85 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6169-L6174` → after: `L9972-L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9972-L9978) · [Before (L6169-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6169-L6174)

```diff
-         const wx = xx => {
-             const px = xx.computeWorldMatrix(!0);
-             return {
-               vertexData: Hx.b.ExtractFromMesh(xx, !1, !1),
-               transform: px
-             }
+         return () => this.removeFeatureFlagsHandler(PP)
+       }
+       updateEarlyAccessFeatureEnrollment(PP, JP, RP) {
+         var AP;
+         const fP = (this._prop("$early_access_features") || []).find((JP => JP.flagKey === PP)),
+           sP = {
+             [`$feature_enrollment/${PP}`]: JP
```

#### 272. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6176-L6196` → after: `L9980-L10002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9980-L10002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9980-L10002) · [Before (L6176-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6176-L6196)

```diff
-           {
-             vertexData: Nx,
-             transform: lx
-           } = wx(xx[0]);
-         Fx && (yield);
-         const Ix = new Array(xx.length - 1);
-         for (let hx = 1; hx < xx.length; hx++) Ix[hx - 1] = wx(xx[hx]), Fx && (yield);
-         const cx = Nx._mergeCoroutine(lx, Ix, Zx, Fx, !gx);
-         let vx = cx.next();
-         for (; !vx.done;) Fx && (yield), vx = cx.next();
-         const dx = vx.value;
-         Px || (Px = new jx(fx.name + "_merged", fx.pG()));
-         const Yx = dx._applyToCoroutine(Px, void 0, Fx);
-         let qx = Yx.next();
-         for (; !qx.done;) Fx && (yield), qx = Yx.next();
-         if (Px.checkCollisions = fx.checkCollisions, Px.sideOrientation = fx.sideOrientation, gx)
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

#### 273. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6206-L6207` → after: `L10005-L10009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10005-L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10005-L10009) · [Before (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6206-L6207)

```diff
-       egx(xx) {
-         xx._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(xx)
+       getEarlyAccessFeatures(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         const AP = this._prop(SP);
+         !AP || JP ? this._getEarlyAccessFeatures(PP, RP) : PP(AP)
```

#### 274. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6209-L6214` → after: `L10011-L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10011-L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10011-L10029) · [Before (L6209-L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6209-L6214)

```diff
-       ygx(xx) {
-         const px = xx._indexInSourceMeshInstanceArray;
-         if (-1 != px) {
-           if (px !== this.instances.length - 1) {
-             const xx = this.instances[this.instances.length - 1];
-             this.instances[px] = xx, xx._indexInSourceMeshInstanceArray = px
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
+ ... (3 more added lines; see GitHub link above)
```

#### 275. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6216` → after: `L10031-L10043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10031-L10043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10031-L10043) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6216)

```diff
-           xx._indexInSourceMeshInstanceArray = -1, this.instances.pop()
+           try {
+             PP(sP)
+           } catch (PP) {
+             RP._logger.error("Early access feature callback failed", PP)
+           }
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const PP = this.getFlags(),
+           JP = this.getFlagVariants();
+         return {
+           flags: PP.filter((PP => JP[PP])),
+           flagVariants: Object.keys(JP).filter((PP => JP[PP])).reduce(((PP, RP) => (PP[RP] = JP[RP], PP)), {})
```

#### 276. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6219-L6220` → after: `L10046-L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10046-L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10046-L10089) · [Before (L6219-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6219-L6220)

```diff
-       _shouldConvertRHS() {
-         return this._scene.useRightHandedSystem && this.sideOrientation === yx.b.CounterClockWiseSideOrientation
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

#### 277. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6222-L6224` → after: `L10091-L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10091-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10091-L10108) · [Before (L6222-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6222-L6224)

```diff
-       _getRenderingFillMode(xx) {
-         const px = this.pG();
-         return px.forcePointsCloud ? yx.b.PointFillMode : px.forceWireframe ? yx.b.WireFrameFillMode : this.overrideRenderingFillMode ?? xx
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

#### 278. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6226-L6227` → after: `L10110-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10110-L10111) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6226-L6227)

```diff
-       setMaterialByID(xx) {
-         return this.setMaterialById(xx)
+       reset() {
+         this._requestGeneration++, this._settleReloads(this._pendingReloads, "NR"), this._settleReloads(this._activeReloads, "NR"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
```

#### 279. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6229-L6230` → after: `L10113-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10113-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10113-L10144) · [Before (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6229-L6230)

```diff
-       static CreateRibbon(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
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

#### 280. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6232-L6233` → after: `L10146-L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10146-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10146-L10210) · [Before (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6232-L6233)

```diff
-       static CreateDisc(xx, px, gx, Zx, Px, Ux) {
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

#### 281. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6235-L6236` → after: `L10212-L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10212-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10212-L10233) · [Before (L6235-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6235-L6236)

```diff
-       static CreateBox(xx, px, gx, Zx, Px) {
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

#### 282. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6238-L6239` → after: `L10235-L10240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10235-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10235-L10240) · [Before (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6238-L6239)

```diff
-       static CreateSphere(xx, px, gx, Zx, Px, Ux) {
-         throw new Error("Import MeshBuilder to populate this function")
+       constructor(PP, JP) {
+         var RP;
+         this._configSource = PP, this._getSdkContext = JP, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = dS("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var PP, JP;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (PP = this._core) || void 0 === PP || PP.onReconnect(), null === (JP = this._consoleCore) || void 0 === JP || JP.onReconnect())
+         }, this._isLogsEnabled = !!(null === (RP = PP.get()) || void 0 === RP ? void 0 : RP.captureConsoleLogs)
```

#### 283. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6241-L6242` → after: `L10242-L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10242-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10242-L10243) · [Before (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6241-L6242)

```diff
-       static CreateHemisphere(xx, px, gx, Zx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       get _isRequestReady() {
+         return !0
```

#### 284. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6244-L6245` → after: `L10245-L10254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10245-L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10245-L10254) · [Before (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6244-L6245)

```diff
-       static CreateCylinder(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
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

#### 285. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6247-L6248` → after: `L10256-L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10256-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10256-L10259) · [Before (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6247-L6248)

```diff
-       static CreateTorus(xx, px, gx, Zx, Px, Ux, bx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _buildCore(PP, JP, RP, AP) {
+         this._listenForReconnect();
+         const fP = Sv(this._configSource.get(), RP);
+         return [new oS(this._createHost(PP, JP), fP, this._coreLogger, (() => this._getSdkContext()), (PP => PP()), void 0, AP), fP]
```

#### 286. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6250-L6251` → after: `L10261-L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10261-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10261-L10266) · [Before (L6250-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6250-L6251)

```diff
-       static CreateTorusKnot(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _getCore() {
+         const PP = this._configSource.get();
+         var JP;
+         return this._core && this._resolvedFrom === PP || (null === (JP = this._core) || void 0 === JP || JP.reset(), this._resolvedFrom = PP, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (PP => {
+           this._queue = PP
+         }))), this._core
```

#### 287. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6253-L6254` → after: `L10268-L10281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10268-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10268-L10281) · [Before (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6253-L6254)

```diff
-       static CreateLines(xx, px, gx, Zx, Px) {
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

#### 288. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6256-L6257` → after: `L10283-L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10283-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10283-L10291) · [Before (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6256-L6257)

```diff
-       static CreateDashedLines(xx, px, gx, Zx, Px, Ux, bx, Fx) {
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

#### 289. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6259-L6260` → after: `L10293-L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10293-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10293-L10295) · [Before (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6259-L6260)

```diff
-       static CreatePolygon(xx, px, gx, Zx, Px, Ux, bx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       dispose() {
+         var PP, JP, RP, AP, fP, sP, SP;
+         this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (PP = this._remoteConfigSubscription) || void 0 === PP || PP.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (JP = this._window) || void … [truncated]
```

#### 290. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6262-L6263` → after: `L10297-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10297-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10297-L10301) · [Before (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6262-L6263)

```diff
-       static ExtrudePolygon(xx, px, gx, Zx, Px, Ux, bx, Fx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       onRemoteConfig(PP) {
+         var JP, RP;
+         if (this._disposed) return;
+         const AP = PP.ok ? null === (JP = PP.config.logs) || void 0 === JP ? void 0 : JP.captureConsoleLogs : void 0;
+         iR(AP) ? this._stopRecorderStartedByPersistedHint() : (null === (RP = this._client) || void 0 === RP || RP.kv.set(this._configSource.captureHintKey, !!AP), AP ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRe … [truncated]
```

#### 291. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6265-L6266` → after: `L10303-L10305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10303-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10303-L10305) · [Before (L6265-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6265-L6266)

```diff
-       static ExtrudeShape(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       reset() {
+         var PP, JP, RP, AP;
+         this._stopConsoleRecorder(), null === (PP = this._core) || void 0 === PP || PP.clearQueue(), this._queue = [], null === (JP = this._core) || void 0 === JP || JP.reset(), null === (RP = this._consoleCore) || void 0 === RP || RP.clearQueue(), this._consoleQueue = [], null = … [truncated]
```

#### 292. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6268-L6269` → after: `L10307-L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10307-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10307-L10308) · [Before (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6268-L6269)

```diff
-       static ExtrudeShapeCustom(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureLog(PP) {
+         !this._disposed && this._client && this._getCore().captureLog(PP)
```

#### 293. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6271-L6272` → after: `L10310-L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10310-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10310-L10311) · [Before (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6271-L6272)

```diff
-       static CreateLathe(xx, px, gx, Zx, Px, Ux, bx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureConsoleLog(PP) {
+         !this._disposed && this._client && this._getConsoleCore().captureLog(PP)
```

#### 294. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6274-L6275` → after: `L10313-L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10313-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10313-L10317) · [Before (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6274-L6275)

```diff
-       static CreatePlane(xx, px, gx, Zx, Px) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureBufferedConsoleLog(PP, JP, RP) {
+         !this._disposed && this._client && this._getConsoleCore().captureLog(PP, {
+           context: JP,
+           occurredAtMs: RP
+         })
```

#### 295. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6277-L6278` → after: `L10319-L10354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10319-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10319-L10354) · [Before (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6277-L6278)

```diff
-       static CreateGround(xx, px, gx, Zx, Px, Ux) {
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

#### 296. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6280-L6281` → after: `L10356-L10418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10356-L10418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10356-L10418) · [Before (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6280-L6281)

```diff
-       static CreateTiledGround(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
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

#### 297. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6283-L6284` → after: `L10420-L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10420-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10420-L10421) · [Before (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6283-L6284)

```diff
-       static CreateGroundFromHeightMap(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       flushLogs(PP) {
+         this._client && (PP ? this._flushViaTransport(PP) : (this._core && this._core.flush().catch((PP => this._logFlushError(PP))), this._consoleCore && this._consoleCore.flush().catch((PP => this._logFlushError(PP)))))
```

#### 298. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6286-L6287` → after: `L10423-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10423-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10423-L10452) · [Before (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6286-L6287)

```diff
-       static CreateTube(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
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

#### 299. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6289-L6290` → after: `L10454-L10470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10454-L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10454-L10470) · [Before (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6289-L6290)

```diff
-       static CreatePolyhedron(xx, px, gx) {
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

#### 300. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6292-L6293` → after: `L10472-L10520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10472-L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10472-L10520) · [Before (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6292-L6293)

```diff
-       static CreateIcoSphere(xx, px, gx) {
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

#### 301. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6295-L6296` → after: `L10522-L10523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10522-L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10522-L10523) · [Before (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6295-L6296)

```diff
-       static CreateDecal(xx, px, gx, Zx, Px, Ux) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _trackEndpointReachability(PP, JP) {
+         (0 !== PP || JP) && (this._consecutiveStatusZeroFailures = ql(PP, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. S … [truncated]
```

#### 302. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6298-L6299` → after: `L10525-L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10525-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10525-L10530) · [Before (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6298-L6299)

```diff
-       static CreateCapsule(xx, px, gx) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _flushViaTransport(PP) {
+         this._queue.length > 0 && this._drainQueueViaTransport(PP, this._queue, this._resolvedConfig, this._client.library.name, (PP => {
+           this._queue = PP
+         })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(PP, this._consoleQueue, this._consoleResolvedConfig, wv, (PP => {
+           this._consoleQueue = PP
+         }))
```

#### 303. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6301-L6302` → after: `L10532-L10546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10532-L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10532-L10546) · [Before (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6301-L6302)

```diff
-       static ExtendToGoldberg(xx) {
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

#### 304. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6324-L6350` → after: `L10549-L10564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10549-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10549-L10564) · [Before (L6324-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6324-L6350)

```diff
-     let Rx = !1;
- 
-     function Ax() {
-       Rx || (Rx = !0, (0, tx.f)("BABYLON.Mesh", jx))
-     }(Zx = jx.prototype).Tm ?? (Zx.Tm = (0, Ox.l)("Mesh", "Tm")), (Px = jx.prototype).simplify ?? (Px.simplify = (0, Ox.l)("Mesh", "simplify")), (Ux = jx.prototype).thinInstanceAdd ?? (Ux.thinInstanceAdd = (0, Ox.l)("Mesh", "thinInstanceAdd")), (bx = jx.prototype).thinInstanceAdd … [truncated]
-   },
-   44517: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Nx
-     });
-     var Zx = gx(44117),
-       Px = gx(40666),
-       Ux = gx(44259),
-       bx = gx(44002),
-       Fx = gx(40779),
-       fx = gx(42401),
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

#### 305. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6352-L6395` → after: `L10566-L10628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10566-L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10566-L10628) · [Before (L6352-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6352-L6395)

```diff
-         set(xx, px) {
-           switch (xx.length || fx.c.Warn(`Setting vertex data kind '${px}' with an empty array`), px) {
-             case Ux.h.PositionKind:
-               this.positions = xx;
-               break;
-             case Ux.h.NormalKind:
-               this.normals = xx;
-               break;
-             case Ux.h.TangentKind:
-               this.tangents = xx;
-               break;
-             case Ux.h.UVKind:
-               this.uvs = xx;
-               break;
-             case Ux.h.UV2Kind:
-               this.uvs2 = xx;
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

#### 306. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6397-L6398` → after: `L10630-L10666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10630-L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10630-L10666) · [Before (L6397-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6397-L6398)

```diff
-         applyToMesh(xx, px) {
-           return this._applyTo(xx, px, !1), this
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

#### 307. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6400-L6401` → after: `L10668-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10668-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10668-L10758) · [Before (L6400-L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6400-L6401)

```diff
-         applyToGeometry(xx, px) {
-           return this._applyTo(xx, px, !1), this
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

#### 308. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6403-L6404` → after: `L10760-L10971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10760-L10971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10760-L10971) · [Before (L6403-L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6403-L6404)

```diff
-         updateMesh(xx) {
-           return this._update(xx), this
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

#### 309. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6406-L6413` → after: `L10973-L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10973-L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10973-L10977) · [Before (L6406-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6406-L6413)

```diff
-         updateGeometry(xx) {
-           return this._update(xx), this
-         }* _applyToCoroutine(xx) {
-           let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             gx = arguments.length > 2 ? arguments[2] : void 0;
-           if (this.positions && (xx.setVerticesData(Ux.h.PositionKind, this.positions, px), gx && (yield)), this.normals && (xx.setVerticesData(Ux.h.NormalKind, this.normals, px), gx && (yield)), this.tangents && (xx.setVerticesData(Ux.h.TangentKind, this.tangents, px), gx && (yi … [truncated]
-             const Zx = this.positions && this.colors.length === this.positions.length ? 3 : 4;
-             xx.setVerticesData(Ux.h.ColorKind, this.colors, px, Zx), this.hasVertexAlpha && void 0 !== xx.hasVertexAlpha && (xx.hasVertexAlpha = !0), gx && (yield)
+       },
+       ov = {
+         autocapture: class extends Jj {
+           constructor(PP) {
+             super(new Rj(PP)), this.instance = PP
```

#### 310. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6415-L6465` → after: `L10979-L11017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10979-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L10979-L11017) · [Before (L6415-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6415-L6465)

```diff
-           if (this.matricesIndices && (xx.setVerticesData(Ux.h.MatricesIndicesKind, this.matricesIndices, px), gx && (yield)), this.matricesWeights && (xx.setVerticesData(Ux.h.MatricesWeightsKind, this.matricesWeights, px), gx && (yield)), this.matricesIndicesExtra && (xx.setVert … [truncated]
-             const px = xx;
-             px.iH = [];
-             for (const xx of this.materialInfos) new ax.e(xx.materialIndex, xx.verticesStart, xx.verticesCount, xx.indexStart, xx.indexCount, px)
-           }
-           return this
-         }
-         _update(xx, px, gx) {
-           return this.positions && xx.updateVerticesData(Ux.h.PositionKind, this.positions, px, gx), this.normals && xx.updateVerticesData(Ux.h.NormalKind, this.normals, px, gx), this.tangents && xx.updateVerticesData(Ux.h.TangentKind, this.tangents, px, gx), this.uvs && xx.updat … [truncated]
-         }
-         static _TransformVector3Coordinates(xx, px) {
-           let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-             Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
-           const Ux = Px.i.rN[0],
-             bx = Px.i.rN[1];
-           for (let Fx = gx; Fx < gx + Zx; Fx += 3) Px.o.FromArrayToRef(xx, Fx, Ux), Px.o.TransformCoordinatesToRef(Ux, px, bx), xx[Fx] = bx.x, xx[Fx + 1] = bx.y, xx[Fx + 2] = bx.z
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

#### 311. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6470-L6512` → after: `L11020-L11042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11020-L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11020-L11042) · [Before (L6470-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6470-L6512)

```diff
-           return px
-         }
-         merge(xx) {
-           let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-             Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-             Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           const Ux = Array.isArray(xx) ? xx.map((xx => ({
-             vertexData: xx
-           }))) : [{
-             vertexData: xx
-           }];
-           return (0, kx.j)(this._mergeCoroutine(void 0, Ux, px, !1, gx, Zx, Px))
-         }* _mergeCoroutine(px, gx) {
-           let Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-             Px = arguments.length > 3 ? arguments[3] : void 0,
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

#### 312. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6514-L6524` → after: `L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11044) · [Before (L6514-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6514-L6524)

```diff
-             Fx.sort(((xx, px) => {
-               const gx = xx.vertexData.materialInfos ? xx.vertexData.materialInfos[0].materialIndex : 0,
-                 Zx = px.vertexData.materialInfos ? px.vertexData.materialInfos[0].materialIndex : 0;
-               return gx > Zx ? 1 : gx === Zx ? 0 : -1
-             }));
-             for (const px of Fx) {
-               const gx = px.vertexData;
-               if (xx = gx.materialInfos ? gx.materialInfos[0].materialIndex : 0, bx && bx.materialIndex === xx) bx.indexCount += gx.indices.length, bx.verticesCount += gx.positions.length / 3;
-               else {
-                 const px = new wx;
-                 px.materialIndex = xx, px.indexStart = Zx, px.indexCount = gx.indices.length, px.verticesStart = Px, px.verticesCount = gx.positions.length / 3, Ux.push(px), bx = px
+                 JP ? (this._pendingPageview = RP, Promise.resolve().then((() => this._flushPendingPageview()))) : RP()
```

#### 313. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6526` → after: `L11046-L11048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11046-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11046-L11048) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6526)

```diff
-               Zx += gx.indices.length, Px += gx.positions.length / 3
+               this._lastLocation = RP
+             } catch (JP) {
+               eS.error(`Error capturing ${PP} pageview`, JP)
```

#### 314. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6528-L6539` → after: `L11050-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11050-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11050-L11064) · [Before (L6528-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6528-L6539)

```diff
-             const fx = Fx.splice(0, 1)[0];
-             kx = fx.vertexData, px = fx.transform, zx = Fx.map((xx => xx.vertexData)), gx = Fx, this.materialInfos = Ux
-           }
-           const sx = zx.reduce(((xx, px) => xx + (px.indices?.length ?? 0)), kx.indices?.length ?? 0);
-           let ax = bx || zx.some((xx => xx.indices === kx.indices)) ? kx.indices?.slice() : kx.indices;
-           if (sx > 0) {
-             let Ux = ax?.length ?? 0;
-             if (ax || (ax = new Array(sx)), ax.length !== sx) {
-               if (Array.isArray(ax)) ax.length = sx;
-               else {
-                 const xx = Zx || ax instanceof Uint32Array ? new Uint32Array(sx) : new Uint16Array(sx);
-                 xx.set(ax), ax = xx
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

#### 315. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6541` → after: `L11066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11066) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6541)

```diff
-               px && px.determinant() < 0 && xx._FlipFaces(ax, 0, Ux)
+               this._lastLocation = this._getCurrentLocation()
```

#### 316. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6554-L6575` → after: `L11069-L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11069-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11069-L11075) · [Before (L6554-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6554-L6575)

```diff
-           return this.indices = ax, this.positions = xx._MergeElement(Ux.h.PositionKind, kx.positions, px, gx.map((xx => [xx.vertexData.positions, xx.transform]))), Px && (yield), kx.normals && (this.normals = xx._MergeElement(Ux.h.NormalKind, kx.normals, px, gx.map((xx => [xx.ve … [truncated]
-         }
-         static _MergeElement(px, gx, Zx, Px) {
-           const bx = Px.filter((xx => null !== xx[0] && void 0 !== xx[0]));
-           if (!gx && 0 == bx.length) return gx;
-           if (!gx) return this._MergeElement(px, bx[0][0], bx[0][1], bx.slice(1));
-           const Fx = bx.reduce(((xx, px) => xx + px[0].length), gx.length),
-             fx = px === Ux.h.PositionKind ? xx._TransformVector3Coordinates : px === Ux.h.NormalKind ? xx._TransformVector3Normals : px === Ux.h.TangentKind ? xx._TransformVector4Normals : () => {};
-           if (gx instanceof Float32Array) {
-             const xx = new Float32Array(Fx);
-             xx.set(gx), Zx && fx(xx, Zx, 0, gx.length);
-             let px = gx.length;
-             for (const [gx, Zx] of bx) xx.set(gx, px), Zx && fx(xx, Zx, px, gx.length), px += gx.length;
-             return xx
-           } {
-             const xx = new Array(Fx);
- ... (6 more removed lines; see GitHub link above)
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const PP = () => {
+               this._capturePageview("popstate")
+             };
+             ES(bJ, "popstate", PP), this._popstateListener = () => {
+               bJ && bJ.removeEventListener("popstate", PP)
```

#### 317. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6579-L6590` → after: `L11078-L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11078-L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11078-L11081) · [Before (L6579-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6579-L6590)

```diff
-         }
-         _validate() {
-           if (!this.positions) throw new sx.g("Positions are required", sx.f.MeshInvalidPositionsError);
-           const xx = (xx, px) => {
-               const gx = (0, Ux.g)(xx);
-               if (px.length % gx !== 0) throw new Error("The " + xx + "s array count must be a multiple of " + gx);
-               return px.length / gx
-             },
-             px = xx(Ux.h.PositionKind, this.positions),
-             gx = (gx, Zx) => {
-               const Px = xx(gx, Zx);
-               if (Px !== px) throw new Error("The " + gx + "s element count (" + Px + ") does not match the positions count (" + px + ")")
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const PP = () => {
+               this._capturePageview("hashchange")
```

#### 318. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6592-L6610` → after: `L11083-L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11083-L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11083-L11084) · [Before (L6592-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6592-L6610)

```diff
-           this.normals && gx(Ux.h.NormalKind, this.normals), this.tangents && gx(Ux.h.TangentKind, this.tangents), this.uvs && gx(Ux.h.UVKind, this.uvs), this.uvs2 && gx(Ux.h.UV2Kind, this.uvs2), this.uvs3 && gx(Ux.h.UV3Kind, this.uvs3), this.uvs4 && gx(Ux.h.UV4Kind, this.uvs4),  … [truncated]
-         }
-         clone() {
-           const px = this.serialize();
-           return xx.Parse(px)
-         }
-         serialize() {
-           const xx = {};
-           if (this.positions && (xx.positions = Array.from(this.positions)), this.normals && (xx.normals = Array.from(this.normals)), this.tangents && (xx.tangents = Array.from(this.tangents)), this.uvs && (xx.uvs = Array.from(this.uvs)), this.uvs2 && (xx.uvs2 = Array.from(this.u … [truncated]
-             xx.materialInfos = [];
-             for (const px of this.materialInfos) {
-               const gx = {
-                 indexStart: px.indexStart,
-                 indexCount: px.indexCount,
-                 materialIndex: px.materialIndex,
-                 verticesStart: px.verticesStart,
- ... (3 more removed lines; see GitHub link above)
+             ES(bJ, "hashchange", PP), this._hashchangeListener = () => {
+               bJ && bJ.removeEventListener("hashchange", PP)
```

#### 319. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6613-L6630` → after: `L11087-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11087-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11087-L11109) · [Before (L6613-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6613-L6630)

```diff
-           return xx
-         }
-         static ExtractFromMesh(px, gx, Zx) {
-           return xx._ExtractFrom(px, gx, Zx)
-         }
-         static ExtractFromGeometry(px, gx, Zx) {
-           return xx._ExtractFrom(px, gx, Zx)
-         }
-         static _ExtractFrom(px, gx, Zx) {
-           const Px = new xx;
-           if (px.isVerticesDataPresent(Ux.h.PositionKind) && (Px.positions = px.getVerticesData(Ux.h.PositionKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.NormalKind) && (Px.normals = px.getVerticesData(Ux.h.NormalKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.TangentKind) && (Px. … [truncated]
-             const xx = px.geometry || px,
-               bx = xx.getVertexBuffer(Ux.h.ColorKind),
-               Fx = xx.getVerticesData(Ux.h.ColorKind, gx, Zx);
-             if (3 === bx.getSize()) {
-               const xx = new Float32Array(4 * Fx.length / 3);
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

#### 320. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6632-L6633` → after: `L11111-L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11111-L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11111-L11112) · [Before (L6632-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6632-L6633)

```diff
-               if (4 !== bx.getSize()) throw new Error(`Unexpected number of color components: ${bx.getSize()}`);
-               Px.colors = Fx
+               var PP;
+               clearInterval(null !== (PP = this._flushInterval) && void 0 !== PP ? PP : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 321. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6636-L6733` → after: `L11115-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11115-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11115-L11173) · [Before (L6636-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6636-L6733)

```diff
-           return px.isVerticesDataPresent(Ux.h.MatricesIndicesKind) && (Px.matricesIndices = px.getVerticesData(Ux.h.MatricesIndicesKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.MatricesWeightsKind) && (Px.matricesWeights = px.getVerticesData(Ux.h.MatricesWeightsKind, gx, Zx)), p … [truncated]
-         }
-         static CreateRibbon(xx) {
-           throw (0, bx.m)("ribbonBuilder")
-         }
-         static CreateBox(xx) {
-           throw (0, bx.m)("boxBuilder")
-         }
-         static CreateTiledBox(xx) {
-           throw (0, bx.m)("tiledBoxBuilder")
-         }
-         static CreateTiledPlane(xx) {
-           throw (0, bx.m)("tiledPlaneBuilder")
-         }
-         static CreateSphere(xx) {
-           throw (0, bx.m)("sphereBuilder")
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

#### 322. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6737` → after: `L11176-L11342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11176-L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11176-L11342) · [Before (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6737)

```diff
-           for (Ux = 0; Ux < gx.length / 3; Ux++) ax = gx[3 * Ux], wx = gx[3 * Ux + 1], Nx = gx[3 * Ux + 2], lx = Math.sqrt(ax * ax + wx * wx + Nx * Nx), lx = 0 === lx ? 1 : lx, ax /= lx, wx /= lx, Nx /= lx, gx[3 * Ux] = ax, gx[3 * Ux + 1] = wx, gx[3 * Ux + 2] = Nx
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

#### 323. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6739-L6749` → after: `L11344-L11358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11344-L11358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11344-L11358) · [Before (L6739-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6739-L6749)

```diff
-         static _ComputeSides(px, gx, Zx, Ux, bx, Fx, fx) {
-           const zx = Zx.length,
-             kx = Ux.length;
-           let sx, ax;
-           switch (px = px || xx.DEFAULTSIDE) {
-             case xx.FRONTSIDE:
-               break;
-             case xx.BACKSIDE:
-               for (sx = 0; sx < zx; sx += 3) {
-                 const xx = Zx[sx];
-                 Zx[sx] = Zx[sx + 2], Zx[sx + 2] = xx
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

#### 324. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6751-L6763` → after: `L11360-L11538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11360-L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11360-L11538) · [Before (L6751-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6751-L6763)

```diff
-               for (ax = 0; ax < kx; ax++) Ux[ax] = -Ux[ax];
-               break;
-             case xx.DOUBLESIDE: {
-               const xx = gx.length,
-                 px = xx / 3;
-               for (let Zx = 0; Zx < xx; Zx++) gx[xx + Zx] = gx[Zx];
-               for (sx = 0; sx < zx; sx += 3) Zx[sx + zx] = Zx[sx + 2] + px, Zx[sx + 1 + zx] = Zx[sx + 1] + px, Zx[sx + 2 + zx] = Zx[sx] + px;
-               for (ax = 0; ax < kx; ax++) Ux[kx + ax] = -Ux[ax];
-               const wx = bx.length;
-               let Nx;
-               for (Nx = 0; Nx < wx; Nx++) bx[Nx + wx] = bx[Nx];
-               for (Fx = Fx || new Px.s(0, 0, 1, 1), fx = fx || new Px.s(0, 0, 1, 1), Nx = 0, sx = 0; sx < wx / 2; sx++) bx[Nx] = Fx.x + (Fx.z - Fx.x) * bx[Nx], bx[Nx + 1] = Fx.y + (Fx.w - Fx.y) * bx[Nx + 1], bx[Nx + wx] = fx.x + (fx.z - fx.x) * bx[Nx + wx], bx[Nx + wx + 1] = fx.y … [truncated]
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

#### 325. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6766-L6800` → after: `L11541-L11580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11541-L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11541-L11580) · [Before (L6766-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6766-L6800)

```diff
-         }
-         static Parse(px) {
-           const gx = new xx,
-             Zx = px.positions;
-           Zx && gx.set(Zx, Ux.h.PositionKind);
-           const Px = px.normals;
-           Px && gx.set(Px, Ux.h.NormalKind);
-           const bx = px.tangents;
-           bx && gx.set(bx, Ux.h.TangentKind);
-           const fx = px.uvs;
-           fx && gx.set(fx, Ux.h.UVKind);
-           const zx = px.uvs2;
-           zx && gx.set(zx, Ux.h.UV2Kind);
-           const kx = px.uvs3;
-           kx && gx.set(kx, Ux.h.UV3Kind);
-           const sx = px.uvs4;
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

#### 326. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6803` → after: `L11583-L11688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11583-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11583-L11688) · [Before (L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6803)

```diff
-           return gx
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

#### 327. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6938-L7013` → after: `L11691-L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11691-L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11691-L11710) · [Before (L6938-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6938-L7013)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), bx.b.prototype._thinInstanceCreateMatrixBuffer = function(xx, px) {
-       let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const Zx = new Fx.c(this.uN(), px, !gx, 16, !1, !0);
-       for (let Px = 0; Px < 4; Px++) this.setVerticesBuffer(Zx.createVertexBuffer(xx + Px, 4 * Px, 4));
-       return Zx
-     }, bx.b.prototype.Mgx = function(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       if (gx = gx || 16, "matrix" === xx) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = px ? px.length : 32 * gx, this._thinInstanceDataStorage.matrixData = px, this._thin … [truncated]
-       else if ("previousMatrix" === xx) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = px, null !== px && (this._thinInstanceDataStorage.previousMatrixBuf … [truncated]
-       else if ("splatIndex" === xx && px) {
-         this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = px.length / gx, this._userThinInstanceBuffersStorage.data[xx] = px, this._userThinInstanceBuffersStorage.strides[xx] = gx, this._userThinInstanceBuffersStorage.sizes[xx] = px.length;
-         const Zx = new Fx.c(this.uN(), px, !0, 16, !1, !0);
-         this._thinInstanceDataStorage.matrixBuffer = Zx;
- ... (60 more removed lines; see GitHub link above)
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

#### 328. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7015-L7348` → after: `L11712-L11806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11712-L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11712-L11806) · [Before (L7015-L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7015-L7348)

```diff
-             return !(!isFinite(vx.x) || !isFinite(Yx.x)) && (xx.Wm().reConstruct(Yx, qx), xx.rawBoundingInfo = new Ux.d(vx, dx), function(xx, px) {
-               xx.length = 0;
-               for (let gx = 0; gx < px.boundingBox.vectors.length; ++gx) xx.push(px.boundingBox.vectors[gx].clone())
-             }(px, xx.rawBoundingInfo), xx._updateBoundingInfo(), !0)
-           }(this, bx, gx)) return;
-         Px && this.bakedVertexAnimationManager?.isEnabled && zx(this) ? this.refreshBoundingInfo({
-           applySkeleton: px,
-           applyMorph: gx,
-           applyBakedVertexAnimation: !0,
-           updatePositionsArray: !1
-         }) : this.refreshBoundingInfo(px, gx);
-         const xx = this.Wm();
-         this.rawBoundingInfo = new Ux.d(xx.minimum, xx.maximum)
-       }
-       const Nx = this.Wm(),
-         lx = this._thinInstanceDataStorage.matrixData;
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

#### 329. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7350-L7356` → after: `L11808-L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11808-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11808-L11831) · [Before (L7350-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7350-L7356)

```diff
-         rotate(px, gx, Zx) {
-           let Px;
-           if (px.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.dgx(0)), Zx && 0 !== Zx) {
-             if (this.parent) {
-               const xx = this.parent.getWorldMatrix(),
-                 Zx = sx.i.Matrix[0];
-               xx.invertToRef(Zx), px = sx.o.TransformNormal(px, Zx), xx.determinant() < 0 && (gx *= -1)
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

#### 330. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7381-L7413` → after: `L11834-L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11834-L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11834-L11862) · [Before (L7381-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7381-L7413)

```diff
-           return this
-         }
-         addRotation(xx, px, gx) {
-           let Zx;
-           this.rotationQuaternion ? Zx = this.rotationQuaternion : (Zx = sx.i.Quaternion[1], sx.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Zx));
-           const Px = sx.i.Quaternion[0];
-           return sx.d.RotationYawPitchRollToRef(px, xx, gx, Px), Zx.multiplyInPlace(Px), this.rotationQuaternion || Zx.toEulerAnglesToRef(this.rotation), this
-         }
-         _getEffectiveParent() {
-           return this.parent
-         }
-         isWorldMatrixCameraDependent() {
-           return this._infiniteDistance && !this.parent || this._billboardMode !== xx.BILLBOARDMODE_NONE
-         }
-         computeWorldMatrix() {
-           let px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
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

#### 331. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7415-L7478` → after: `L11864-L11933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11864-L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11864-L11933) · [Before (L7415-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7415-L7478)

```diff
-           } else Fx = xx._TmpRotation, sx.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Fx);
-           if (this._usePivotMatrix) {
-             const xx = sx.i.Matrix[1];
-             sx.b.ScalingToRef(bx.x, bx.y, bx.z, xx);
-             const px = sx.i.Matrix[0];
-             Fx.toRotationMatrix(px), this._pivotMatrix.multiplyToRef(xx, sx.i.Matrix[4]), sx.i.Matrix[4].multiplyToRef(px, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else sx.b.ComposeToRef(bx, Fx, fx, this._localMatrix);
-           if (Ux && Ux.getWorldMatrix) {
-             if (px && Ux.computeWorldMatrix(px), this.billboardMode) {
-               if (this._transformToBoneReferal) {
-                 const xx = this.parent;
-                 xx.getSkeleton().prepare(), xx.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), sx.i.Matrix[7])
-               } else sx.i.Matrix[7].iJ(Ux.getWorldMatrix());
-               const px = sx.i.rN[5],
-                 gx = sx.i.rN[6],
-                 Zx = sx.i.Quaternion[0];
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

#### 332. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7481-L7504` → after: `L11936-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11936-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11936-L11943) · [Before (L7481-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7481-L7504)

```diff
-           this.os.Egx(1, 1, 1), this.position.Egx(0, 0, 0), this.rotation.Egx(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = sx.d.Identity()), this._worldMatrix = sx.b.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(xx) {
-           return this.onAfterWorldMatrixUpdateObservable.add(xx), this
-         }
-         unregisterAfterWorldMatrixUpdate(xx) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(xx), this
-         }
-         getPositionInCameraSpace() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return xx || (xx = this.pG().activeCamera), sx.o.TransformCoordinates(this.getAbsolutePosition(), xx.getViewMatrix())
-         }
-         getDistanceToCamera() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return xx || (xx = this.pG().activeCamera), this.getAbsolutePosition().subtract(xx.globalPosition).length()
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

#### 333. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7507` → after: `L11946-L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11946-L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L11946-L12017) · [Before (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7507)

```diff
-           return Px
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

#### 334. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7509-L7511` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12019-L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12019-L12053) · [Before (L7509-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7509-L7511)

```diff
-         serialize(xx) {
-           const px = zx.e.Serialize(this, xx);
-           return px.type = this.getClassName(), px.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(px), px.localMatrix = this.getPivotMatrix().dbx(), px.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (px.YG = !0), zx.e.AppendSerializedAnimation … [truncated]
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

#### 335. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7513-L7515` → after: `L12055-L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12055-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12055-L12084) · [Before (L7513-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7513-L7515)

```diff
-         getChildTransformNodes(px, gx) {
-           const Zx = [];
-           return this._getDescendants(Zx, px, (px => (!gx || gx(px)) && px instanceof xx)), Zx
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

#### 336. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7517-L7521` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12086-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12086-L12090) · [Before (L7517-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7517-L7521)

```diff
-         dispose(xx) {
-           let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this.pG().stopAnimation(this), this.pG().removeTransformNode(this), this._parentContainer) {
-             const xx = this._parentContainer.transformNodes.indexOf(this);
-             xx > -1 && this._parentContainer.transformNodes.splice(xx, 1), this._parentContainer = null
+       }, rv),
+       ev = {
+         toolbar: class {
+           constructor(PP) {
+             this.instance = PP
```

#### 337. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7523-L7525` → after: `L12092-L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12092-L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12092-L12093) · [Before (L7523-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7523-L7525)

```diff
-           if (this.onAfterWorldMatrixUpdateObservable.clear(), xx) {
-             const xx = this.getChildTransformNodes(!0);
-             for (const px of xx) px.parent = null, px.computeWorldMatrix(!0)
+           _setToolbarState(PP) {
+             GR.ph_toolbar_state = PP
```

#### 338. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7527-L7557` → after: `L12095-L12124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12095-L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12095-L12124) · [Before (L7527-L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7527-L7557)

```diff
-           super.dispose(xx, px)
-         }
-         normalizeToUnitCube() {
-           let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             gx = arguments.length > 2 ? arguments[2] : void 0,
-             Zx = null,
-             Px = null;
-           px && (this.rotationQuaternion ? (Px = this.rotationQuaternion.clone(), this.rotationQuaternion.Egx(0, 0, 0, 1)) : this.rotation && (Zx = this.rotation.clone(), this.rotation.Egx(0, 0, 0)));
-           const Ux = this.getHierarchyBoundingVectors(xx, gx),
-             bx = Ux.max.subtract(Ux.min),
-             Fx = Math.max(bx.x, bx.y, bx.z);
-           if (0 === Fx) return this;
-           const fx = 1 / Fx;
-           return this.os.scaleInPlace(fx), px && (this.rotationQuaternion && Px ? this.rotationQuaternion.iJ(Px) : this.rotation && Zx && this.rotation.iJ(Zx)), this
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

#### 339. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7559-L7570` → after: `L12126-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12126-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12126-L12152) · [Before (L7559-L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7559-L7570)

```diff
-           },
-           metadata: zx
-         }, cx, vx), (0, Fx.h)(null, null, gx, {
-           kind: "field",
-           name: "_rotation",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "_rotation" in xx,
-             get: xx => xx._rotation,
-             set: (xx, px) => {
-               xx._rotation = px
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

#### 340. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7572-L7583` → after: `L12154-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12154-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12154-L12207) · [Before (L7572-L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7572-L7583)

```diff
-           },
-           metadata: zx
-         }, dx, Yx), (0, Fx.h)(null, null, Zx, {
-           kind: "field",
-           name: "_rotationQuaternion",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "_rotationQuaternion" in xx,
-             get: xx => xx._rotationQuaternion,
-             set: (xx, px) => {
-               xx._rotationQuaternion = px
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

#### 341. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7585-L7596` → after: `L12209-L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12209-L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12209-L12217) · [Before (L7585-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7585-L7596)

```diff
-           },
-           metadata: zx
-         }, qx, hx), (0, Fx.h)(null, null, Px, {
-           kind: "field",
-           name: "_scaling",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "_scaling" in xx,
-             get: xx => xx._scaling,
-             set: (xx, px) => {
-               xx._scaling = px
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

#### 342. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7598-L7609` → after: `L12219-L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12219-L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12219-L12248) · [Before (L7598-L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7598-L7609)

```diff
-           },
-           metadata: zx
-         }, nx, ox), (0, Fx.h)(null, null, Ux, {
-           kind: "field",
-           name: "_billboardMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "_billboardMode" in xx,
-             get: xx => xx._billboardMode,
-             set: (xx, px) => {
-               xx._billboardMode = px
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

#### 343. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7611-L7622` → after: `L12250-L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12250-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12250-L12265) · [Before (L7611-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7611-L7622)

```diff
-           },
-           metadata: zx
-         }, Lx, Tx), (0, Fx.h)(null, null, bx, {
-           kind: "field",
-           name: "scalingDeterminant",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "scalingDeterminant" in xx,
-             get: xx => xx.scalingDeterminant,
-             set: (xx, px) => {
-               xx.scalingDeterminant = px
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

#### 344. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7624-L7635` → after: `L12267-L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12267-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12267-L12533) · [Before (L7624-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7624-L7635)

```diff
-           },
-           metadata: zx
-         }, Cx, Hx), (0, Fx.h)(null, null, wx, {
-           kind: "field",
-           name: "_infiniteDistance",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "_infiniteDistance" in xx,
-             get: xx => xx._infiniteDistance,
-             set: (xx, px) => {
-               xx._infiniteDistance = px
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

#### 345. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7637-L7648` → after: `L12535-L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12535-L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12535-L12557) · [Before (L7637-L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7637-L7648)

```diff
-           },
-           metadata: zx
-         }, Bx, ex), (0, Fx.h)(null, null, Nx, {
-           kind: "field",
-           name: "ignoreNonUniformScaling",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "ignoreNonUniformScaling" in xx,
-             get: xx => xx.ignoreNonUniformScaling,
-             set: (xx, px) => {
-               xx.ignoreNonUniformScaling = px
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

#### 346. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7650-L7661` → after: `L12559-L12765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12559-L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12559-L12765) · [Before (L7650-L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7650-L7661)

```diff
-           },
-           metadata: zx
-         }, Xx, yx), (0, Fx.h)(null, null, lx, {
-           kind: "field",
-           name: "reIntegrateRotationIntoRotationQuaternion",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "reIntegrateRotationIntoRotationQuaternion" in xx,
-             get: xx => xx.reIntegrateRotationIntoRotationQuaternion,
-             set: (xx, px) => {
-               xx.reIntegrateRotationIntoRotationQuaternion = px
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

#### 347. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7663-L7680` → after: `L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12767) · [Before (L7663-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7663-L7680)

```diff
-           },
-           metadata: zx
-         }, Dx, Jx), zx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: zx
-         })
-       })(), xx.BILLBOARDMODE_NONE = 0, xx.BILLBOARDMODE_X = 1, xx.BILLBOARDMODE_Y = 2, xx.BILLBOARDMODE_Z = 4, xx.BILLBOARDMODE_ALL = 7, xx.BILLBOARDMODE_USE_POSITION = 128, xx.BillboardUseParentOrientation = !1, xx._TmpRotation = sx.d.Zero(), xx._TmpScaling = sx.o.Zero(), xx._Tm … [truncated]
-     })();
- 
-     function Ix(xx, px, gx) {
-       const Zx = zx.e.Parse((() => new lx(xx.name, px)), xx, px, gx);
-       if (xx.localMatrix ? Zx.setPreTransformMatrix(sx.b.FromArray(xx.localMatrix)) : xx.pivotMatrix && Zx.setPivotMatrix(sx.b.FromArray(xx.pivotMatrix)), Zx.pT(xx.isEnabled), Zx._waitingParsedUniqueId = xx.uniqueId, void 0 !== xx.parentId && (Zx._waitingParentId = xx.parentId),  … [truncated]
-         for (let px = 0; px < xx.animations.length; px++) {
-           const gx = xx.animations[px],
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 348. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7724-L7739` → after: `L12770-L12773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12770-L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12770-L12773) · [Before (L7724-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7724-L7739)

```diff
-       Ux()
-     }
- 
-     function bx(xx, px) {
-       let gx;
-       return Ux(xx, Zx, (xx => gx = xx), (xx => {
-         throw xx
-       }), px), gx
-     }
-     async function Fx(xx, px, gx) {
-       return await new Promise(((Zx, Px) => {
-         Ux(xx, px, Zx, Px, gx)
-       }))
-     }
- 
-     function fx(xx, px) {
+     tg.__defaultExtensionClasses = Lf({}, Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf({}, rv), Xv), ov), Nv), cv), Fv), qv), kv), ev), dv), Kv), Bv), Qv), Cv));
+     const Mv = function() {
+       sP.SDK_DIST_CHANNEL = "npm";
+       const PP = ig[Kg] = new tg;
```

#### 349. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7741-L7749` → after: `L12775-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L12775-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L12775-L12783) · [Before (L7741-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L7741-L7749)

```diff
-         return bx(xx(...arguments), px)
-       }
-     }
-     gx.d(px, {
-       d: () => Px,
-       f: () => fx,
-       i: () => Fx,
-       j: () => bx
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/320.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/320.js#L4-L9)

```diff
-   44259: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Fx,
-       e: () => lx,
-       g: () => zx,
-       h: () => fx
+   44360: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       playDocsSound: () => lP
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L11-L616` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/320.js#L8-L12) · [Before (L11-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/320.js#L11-L616)

```diff
-     var Zx = gx(44047),
-       Px = gx(42401),
-       Ux = gx(44181),
-       bx = gx(44085);
-     class Fx {
-       get Iy() {
-         return this._isDisposed
-       }
-       constructor(xx, px, gx) {
-         let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Fx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           zx = arguments.length > 7 ? arguments[7] : void 0,
-           kx = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, bx.d)(), xx && xx.pG ? this._engine = xx.pG().uN() : this._engine = xx, this._updatable = gx, this._instanced = Fx, this._divisor = zx || 1, this._label = kx, px instanceof Zx.b ? (this._data = null, this._buffer = px) … [truncated]
- ... (590 more removed lines; see GitHub link above)
+     var AP = RP(6921),
+       fP = RP(40004),
+       sP = RP(1453),
+       SP = RP(40009);
+     const GP = new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L618-L906` → after: `L14-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/320.js#L14-L48) · [Before (L618-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/320.js#L618-L906)

```diff
-     function cx(xx, px) {
-       if (px) {
-         const {
-           requestAnimationFrame: gx
-         } = px;
-         if ("function" === typeof gx) return gx(xx)
-       }
-       if ((0, lx.o)()) {
-         const {
-           requestAnimationFrame: gx
-         } = px || window;
-         if ("function" === typeof gx) return gx(xx)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(xx);
-       return setTimeout(xx, 16)
-     }
-     class vx {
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

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L908-L1047` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/320.js#L50-L71) · [Before (L908-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/320.js#L908-L1047)

```diff
-         if (Cx) {
-           const px = async xx => {
-             (await Cx).loadData(xx, nx, ((xx, px, gx, Ux, bx, Fx) => {
-               Fx ? Bx("TextureLoader failed to load data") : zx(nx, Tx, Zx, {
-                 width: xx,
-                 height: px
-               }, nx.invertY, !gx, Ux, (() => (bx(), !1)), Px)
-             }), cx)
-           };
-           if (sx) {
-             const xx = async xx => {
-               try {
-                 await px(xx)
-               } catch (gx) {
-                 Bx("Failed to parse texture data", gx)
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [321, 713];
+ export const ids = [321];
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/321.js#L4-L2529) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   43975: (xx, px, gx) => {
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

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L9-L10` → after: `L4619-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4619-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/321.js#L4619-L5073) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/321.js#L9-L10)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.ShadersRepository : Zx.ShadersRepositoryWGSL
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

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L12-L13` → after: `L5075-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/321.js#L5075-L5078) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/321.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.ShadersStore : Zx.ShadersStoreWGSL
+       markVerticesDataAsUpdatable(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const RP = this.getVertexBuffer(PP);
+         RP && RP.isUpdatable() !== JP && this.setVerticesData(PP, this.getVerticesData(PP), JP)
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L15-L16` → after: `L5080-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L5080-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/321.js#L5080-L6302) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/321.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.IncludesShadersStore : Zx.IncludesShadersStoreWGSL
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

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L19` → after: `L6305-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6305-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/321.js#L6305-L6328) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/321.js#L19)

```diff
-     Zx.ShadersRepository = "src/Shaders/", Zx.ShadersStore = {}, Zx.IncludesShadersStore = {}, Zx.ShadersRepositoryWGSL = "src/ShadersWGSL/", Zx.ShadersStoreWGSL = {}, Zx.IncludesShadersStoreWGSL = {}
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

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L21-L23` → after: `L6330-L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6330-L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/321.js#L6330-L6332) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/321.js#L21-L23)

```diff
-   67621: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       postprocessVertexShader: () => bx
+   44969: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => yP
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L25-L31` → after: `L6334-L7701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6334-L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/321.js#L6334-L7701) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/321.js#L25-L31)

```diff
-     var Zx = gx(43975);
-     const Px = "postprocessVertexShader",
-       Ux = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   44181: (xx, px, gx) => {
+   44680: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L6)

```diff
-       d: () => ax,
+       c: () => GP,
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L8-L9) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L8-L12)

```diff
-       g: () => fx,
-       k: () => wx,
-       l: () => zx,
-       n: () => Fx,
-       p: () => kx
+       h: () => wP,
+       k: () => lP
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L14-L44` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L11-L17) · [Before (L14-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L14-L44)

```diff
-     var Zx = gx(42401),
-       Px = gx(44190);
- 
-     function Ux(xx, px, gx, Zx) {
-       switch (px) {
-         case 5120: {
-           let px = xx.getInt8(gx);
-           return Zx && (px = Math.max(px / 127, -1)), px
-         }
-         case 5121: {
-           let px = xx.getUint8(gx);
-           return Zx && (px /= 255), px
-         }
-         case 5122: {
-           let px = xx.getInt16(gx, !0);
-           return Zx && (px = Math.max(px / 32767, -1)), px
- ... (15 more removed lines; see GitHub link above)
+     var AP = RP(44479),
+       fP = RP(42702),
+       sP = RP(44616),
+       SP = RP(44523);
+     class GP {
+       get qm() {
+         return this._isDisposed
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L46-L75` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L19-L26) · [Before (L46-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L46-L75)

```diff
-     }
- 
-     function bx(xx, px, gx, Zx, Ux) {
-       switch (px) {
-         case 5120:
-           Zx && (Ux = Math.round(127 * Ux)), xx.setInt8(gx, Ux);
-           break;
-         case 5121:
-           Zx && (Ux = Math.round(255 * Ux)), xx.setUint8(gx, Ux);
-           break;
-         case 5122:
-           Zx && (Ux = Math.round(32767 * Ux)), xx.setInt16(gx, Ux, !0);
-           break;
-         case 5123:
-           Zx && (Ux = Math.round(65535 * Ux)), xx.setUint16(gx, Ux, !0);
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

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L77-L93` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L28-L33) · [Before (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L77-L93)

```diff
-     }
- 
-     function Fx(xx) {
-       switch (xx) {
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

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L95-L117` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L35-L36) · [Before (L95-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L95-L117)

```diff
-     }
- 
-     function fx(xx, px, gx, Zx, Px, fx, zx, kx) {
-       const sx = new Array(Zx),
-         ax = new Array(Zx);
-       if (xx instanceof Array) {
-         let Px = px / 4;
-         const Ux = gx / 4;
-         for (let px = 0; px < fx; px += Zx) {
-           for (let px = 0; px < Zx; px++) sx[px] = ax[px] = xx[Px + px];
-           kx(ax, px);
-           for (let px = 0; px < Zx; px++) sx[px] !== ax[px] && (xx[Px + px] = ax[px]);
-           Px += Ux
-         }
-       } else {
-         const wx = ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
- ... (7 more removed lines; see GitHub link above)
+       isUpdatable() {
+         return this._updatable
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L119-L128` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L38-L39) · [Before (L119-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L119-L128)

```diff
-     }
- 
-     function zx(xx, px, gx, Px, Ux, bx, zx, kx) {
-       const sx = px * Fx(gx),
-         ax = zx * px;
-       if (5126 !== gx || Ux !== sx) {
-         const Zx = new Float32Array(ax);
-         return fx(xx, Px, Ux, px, gx, ax, bx, ((xx, gx) => {
-           for (let Px = 0; Px < px; Px++) Zx[gx + Px] = xx[Px]
-         })), Zx
+       getData() {
+         return this._data
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L130-L137` → after: `L41-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L41-L56) · [Before (L130-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L130-L137)

```diff
-       if (!(xx instanceof Array || xx instanceof Float32Array) || 0 !== Px || xx.length !== ax) {
-         if (xx instanceof Array) {
-           const px = Px / 4;
-           return xx.slice(px, px + ax)
-         }
-         if (ArrayBuffer.isView(xx)) {
-           const px = xx.byteOffset + Px;
-           return 0 !== (3 & px) && (Zx.c.Warn("Float array must be aligned to 4-bytes border"), kx = !0), kx ? new Float32Array(xx.buffer.slice(px, px + ax * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(xx.buffer, px, ax)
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

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L141-L193` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L59-L60) · [Before (L141-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L141-L193)

```diff
-       return kx ? xx.slice() : xx
-     }
- 
-     function kx(xx, px, gx, Px, Ux, bx, zx) {
-       const kx = Fx(gx),
-         sx = function(xx) {
-           switch (xx) {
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

#### 11. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L195-L225` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L62-L70) · [Before (L195-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L195-L225)

```diff
-       return 1 !== kx && 0 !== (Nx & kx - 1) && (Zx.c.Warn("Array must be aligned to border of element size. Data will be copied."), zx = !0), zx ? new sx(wx.slice(Nx, Nx + ax * kx)) : new sx(wx, Nx, ax)
-     }
- 
-     function sx(xx, px, gx, Px, Ux, bx, zx, kx) {
-       const sx = px * Fx(gx),
-         ax = zx * px;
-       if (kx.length !== ax) throw new Error("Output length is not valid");
-       if (5126 === gx && Ux === sx)
-         if (xx instanceof Array) {
-           const px = Px / 4;
-           kx.set(xx, px)
-         } else if (ArrayBuffer.isView(xx)) {
-         const px = xx.byteOffset + Px;
-         if (0 !== (3 & px)) return Zx.c.Warn("Float array must be aligned to 4-bytes border"), void kx.set(new Float32Array(xx.buffer.slice(px, px + ax * Float32Array.BYTES_PER_ELEMENT)));
-         const gx = new Float32Array(xx.buffer, px, ax);
-         kx.set(gx)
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

#### 12. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L246-L247` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L74-L75) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L246-L247)

```diff
-       constructor() {
-         this.children = []
+       get qm() {
+         return this._isDisposed
```

#### 13. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L249-L250` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L77-L78) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L249-L250)

```diff
-       isValid(xx) {
-         return !0
+       get instanceDivisor() {
+         return this._instanceDivisor
```

#### 14. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L252-L271` → after: `L80-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L80-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L80-L119) · [Before (L252-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L252-L271)

```diff
-       process(xx, px, gx) {
-         let Zx = "";
-         if (this.line) {
-           let gx = this.line;
-           const Px = px.processor;
-           if (Px) {
-             Px.lineProcessor && (gx = Px.lineProcessor(gx, px.isFragment, px.processingContext));
-             const Zx = px.processor?.attributeKeywordName ?? "attribute",
-               Ux = px.isFragment && px.processor?.varyingFragmentKeywordName ? px.processor?.varyingFragmentKeywordName : !px.isFragment && px.processor?.varyingVertexKeywordName ? px.processor?.varyingVertexKeywordName : "varying";
-             if (!px.isFragment && Px.attributeProcessor && this.line.startsWith(Zx)) gx = Px.attributeProcessor(this.line, xx, px.processingContext);
-             else if (Px.varyingProcessor && (Px.varyingCheck?.(this.line, px.isFragment) || !Px.varyingCheck && this.line.startsWith(Ux))) gx = Px.varyingProcessor(this.line, px.isFragment, xx, px.processingContext);
-             else if (Px.uniformProcessor && Px.uniformRegexp && Px.uniformRegexp.test(this.line)) px.lookForClosingBracketForUniformBuffer || (gx = Px.uniformProcessor(this.line, px.isFragment, xx, px.processingContext));
-             else if (Px.uniformBufferProcessor && Px.uniformBufferRegexp && Px.uniformBufferRegexp.test(this.line)) px.lookForClosingBracketForUniformBuffer || (gx = Px.uniformBufferProcessor(this.line, px.isFragment, px.processingContext), px.lookForClosingBracketForUniformBuffe … [truncated]
-             else if (Px.textureProcessor && Px.textureRegexp && Px.textureRegexp.test(this.line)) gx = Px.textureProcessor(this.line, px.isFragment, xx, px.processingContext);
-             else if ((Px.uniformProcessor || Px.uniformBufferProcessor) && this.line.startsWith("uniform") && !px.lookForClosingBracketForUniformBuffer) {
-               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Px.uniformProcessor && (gx = Px.uniformProcessor(this.line, px.isFragment, xx, px.processingContext)) : Px.uniformBufferProcessor && (gx = Px.uniformBufferProcessor(this.line, px.isFragment,  … [truncated]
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

#### 15. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L276-L279` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L122-L123) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L276-L279)

```diff
-     }
-     class Px {
-       constructor() {
-         this._lines = []
+       _computeHashCode() {
+         this.hashCode = (lP._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 16. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L281-L282` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L125-L126) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L281-L282)

```diff
-       get currentLine() {
-         return this._lines[this.lineIndex]
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 17. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L284-L285` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L128-L129) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L284-L285)

```diff
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+       getKind() {
+         return this._kind
```

#### 18. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L287-L311` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L131-L132) · [Before (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L287-L311)

```diff
-       set lines(xx) {
-         this._lines.length = 0;
-         for (const px of xx) {
-           if (!px || "\r" === px) continue;
-           if ("#" === px[0]) {
-             this._lines.push(px);
-             continue
-           }
-           const xx = px.trim();
-           if (!xx) continue;
-           if (xx.startsWith("//")) {
-             this._lines.push(px);
-             continue
-           }
-           const gx = xx.indexOf(";");
-           if (-1 === gx) this._lines.push(xx);
- ... (9 more removed lines; see GitHub link above)
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 19. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L313-L320` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L134-L135) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L313-L320)

```diff
-     }
-     class Ux extends Zx {
-       process(xx, px, gx) {
-         for (let Zx = 0; Zx < this.children.length; Zx++) {
-           const Px = this.children[Zx];
-           if (Px.isValid(xx)) return Px.process(xx, px, gx)
-         }
-         return ""
+       getData() {
+         return this._buffer.getData()
```

#### 20. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L322-L325` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L137-L139) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L322-L325)

```diff
-     }
-     class bx extends Zx {
-       isValid(xx) {
-         return this.testExpression.isTrue(xx)
+       getFloatData(PP, JP) {
+         const RP = this.getData();
+         return RP ? (0, sP.q)(RP, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, PP, JP) : null
```

#### 21. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L327-L330` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L141-L142) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L327-L330)

```diff
-     }
-     class Fx {
-       isTrue(xx) {
-         return !0
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 22. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L332-L391` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L144-L145) · [Before (L332-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L332-L391)

```diff
-       static postfixToInfix(xx) {
-         const px = [];
-         for (const gx of xx)
-           if (void 0 === Fx._OperatorPriority[gx]) px.push(gx);
-           else {
-             const xx = px[px.length - 1],
-               Zx = px[px.length - 2];
-             px.length -= 2, px.push(`(${Zx}${gx}${xx})`)
-           } return px[px.length - 1]
-       }
-       static infixToPostfix(xx) {
-         const px = Fx._InfixToPostfixCache.get(xx);
-         if (px) return px.accessTime = Date.now(), px.result;
-         if (!xx.includes("&&") && !xx.includes("||") && !xx.includes(")") && !xx.includes("(")) return [xx];
-         const gx = [];
-         let Zx = -1;
- ... (44 more removed lines; see GitHub link above)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 23. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L393-L395` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L147-L148) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L393-L395)

```diff
-       isTrue(xx) {
-         let px = void 0 !== xx[this.define];
-         return this.not && (px = !px), px
+       getStrideSize() {
+         return this.byteStride / (0, sP.t)(this.type)
```

#### 24. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L397-L400` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L150-L151) · [Before (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L397-L400)

```diff
-     }
-     class zx extends Fx {
-       isTrue(xx) {
-         return this.leftOperand.isTrue(xx) || this.rightOperand.isTrue(xx)
+       CsP() {
+         return this.byteOffset / (0, sP.t)(this.type)
```

#### 25. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L402-L405` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L153-L154) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L402-L405)

```diff
-     }
-     class kx extends Fx {
-       isTrue(xx) {
-         return this.leftOperand.isTrue(xx) && this.rightOperand.isTrue(xx)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, sP.t)(this.type) : this._size
```

#### 26. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L407-L410` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L156-L157) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L407-L410)

```diff
-     }
-     class sx extends Fx {
-       constructor(xx, px, gx) {
-         super(), this.define = xx, this.operand = px, this.testValue = gx
+       getIsInstanced() {
+         return this._instanced
```

#### 27. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L412-L413` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L159-L160) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L412-L413)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       getInstanceDivisor() {
+         return this._instanceDivisor
```

#### 28. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L415-L439` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L162-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L162-L170) · [Before (L415-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L415-L439)

```diff
-       isTrue(xx) {
-         let px = !1;
-         const gx = parseInt(void 0 != xx[this.define] ? xx[this.define] : this.define),
-           Zx = parseInt(void 0 != xx[this.testValue] ? xx[this.testValue] : this.testValue);
-         if (isNaN(gx) || isNaN(Zx)) return !1;
-         switch (this.operand) {
-           case ">":
-             px = gx > Zx;
-             break;
-           case "<":
-             px = gx < Zx;
-             break;
-           case "<=":
-             px = gx <= Zx;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       create(PP) {
+         this._buffer.create(PP), this._alignBuffer()
+       }
+       update(PP) {
+         this._buffer.update(PP), this._alignBuffer()
+       }
+       updateDirectly(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._buffer.updateDirectly(PP, JP, void 0, RP), this._alignBuffer()
```

#### 29. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L454-L485` → after: `L184-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L184-L204) · [Before (L454-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L454-L485)

```diff
-       xx.processor && xx.processor.initializeShaders && xx.processor.initializeShaders(xx.processingContext)
-     }
- 
-     function nx(xx, px, gx, Zx) {
-       px.processor?.preProcessShaderCode && (xx = px.processor.preProcessShaderCode(xx, px.isFragment)), Xx(xx, px, (xx => {
-         px.processCodeAfterIncludes && (xx = px.processCodeAfterIncludes(px.isFragment ? "fragment" : "vertex", xx, px.defines));
-         const Px = function(xx, px, gx) {
-           let Zx = function(xx, px) {
-             if (px.processor?.noPrecision) return xx;
-             const gx = px.shouldUseHighPrecisionShader; - 1 === xx.indexOf("precision highp float") ? xx = gx ? "precision highp float;\n" + xx : "precision mediump float;\n" + xx : gx || (xx = xx.replace("precision highp float", "precision mediump float"));
-             return xx
-           }(xx, px);
-           if (!px.processor) return Zx;
-           if (0 === px.processor.shaderLanguage && -1 !== Zx.indexOf("#version 3") && (Zx = Zx.replace("#version 300 es", ""), !px.processor.parseGLES3)) return Zx;
-           const Px = px.defines,
-             Ux = ex(px, gx);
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

#### 30. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L490-L500` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L209) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L490-L500)

```diff
-       const px = /defined\((.+)\)/.exec(xx);
-       if (px && px.length) return new fx(px[1].trim(), "!" === xx[0]);
-       const gx = ["==", "!=", ">=", "<=", "<", ">"];
-       let Zx = "",
-         Px = 0;
-       for (Zx of gx)
-         if (Px = xx.indexOf(Zx), Px > -1) break;
-       if (-1 === Px) return new fx(xx);
-       const Ux = xx.substring(0, Px).trim(),
-         bx = xx.substring(Px + Zx.length).trim();
-       return new sx(Ux, Zx, bx)
+       return PP instanceof Int8Array ? lP.BYTE : PP instanceof Uint8Array ? lP.UNSIGNED_BYTE : PP instanceof Int16Array ? lP.SHORT : PP instanceof Uint16Array ? lP.UNSIGNED_SHORT : PP instanceof Int32Array ? lP.INT : PP instanceof Uint32Array ? lP.UNSIGNED_INT : lP.FLOAT
```

#### 31. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L503-L522` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L212-L213) · [Before (L503-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L503-L522)

```diff
-     function Tx(xx, px) {
-       const gx = new bx,
-         Zx = xx.substring(0, px);
-       let Px = xx.substring(px);
-       return Px = Px.substring(0, (Px.indexOf("//") + 1 || Px.length + 1) - 1).trim(), gx.testExpression = "#ifdef" === Zx ? new fx(Px) : "#ifndef" === Zx ? new fx(Px, !0) : function(xx) {
-         xx = xx.replace(Nx, "defined[$1]");
-         const px = Fx.infixToPostfix(xx),
-           gx = [];
-         for (const Px of px)
-           if ("||" !== Px && "&&" !== Px) gx.push(Px);
-           else if (gx.length >= 2) {
-           let xx = gx[gx.length - 1],
-             px = gx[gx.length - 2];
-           gx.length -= 2;
-           const Zx = "&&" == Px ? new kx : new zx;
-           "string" === typeof xx && (xx = xx.replace(lx, "defined($1)")), "string" === typeof px && (px = px.replace(lx, "defined($1)")), Zx.leftOperand = "string" === typeof px ? Lx(px) : px, Zx.rightOperand = "string" === typeof xx ? Lx(xx) : xx, gx.push(Zx)
- ... (4 more removed lines; see GitHub link above)
+     function gP(PP) {
+       return (0, sP.t)(PP)
```

#### 32. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L525-L538` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L216-L219) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L525-L538)

```diff
-     function Cx(xx, px, gx, Px) {
-       let Ux;
-       for (; Hx(xx, gx, Px);) {
-         Ux = xx.currentLine;
-         const bx = Ux.substring(0, 5).toLowerCase();
-         if ("#else" === bx) {
-           const gx = new Zx;
-           return px.children.push(gx), void Hx(xx, gx, Px)
-         }
-         if ("#elif" === bx) {
-           const xx = Tx(Ux, 5);
-           px.children.push(xx), gx = xx
-         }
-       }
+     function jP(PP, JP, RP, AP, fP, SP, GP, lP) {
+       (0, sP.m)(PP, JP, RP, AP, fP, SP, GP, ((PP, JP) => {
+         for (let RP = 0; RP < AP; RP++) lP(PP[RP], JP + RP)
+       }))
```

#### 33. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L541-L584` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L222-L223) · [Before (L541-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L541-L584)

```diff
-     function Hx(xx, px, gx) {
-       for (; xx.canRead;) {
-         xx.lineIndex++;
-         const Px = xx.currentLine;
-         if (Px.indexOf("#") >= 0) {
-           const Zx = qx.exec(Px);
-           if (Zx && Zx.length) {
-             switch (Zx[0]) {
-               case "#ifdef": {
-                 const Zx = new Ux;
-                 px.children.push(Zx);
-                 const bx = Tx(Px, 6);
-                 Zx.children.push(bx), Cx(xx, Zx, bx, gx);
-                 break
-               }
-               case "#else":
- ... (28 more removed lines; see GitHub link above)
+     function vP(PP, JP, RP, AP, fP, SP, GP, lP) {
+       return (0, sP.q)(PP, JP, RP, AP, fP, SP, GP, lP)
```

#### 34. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L587-L590` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L228-L229) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L587-L590)

```diff
-     function Bx(xx, px, gx, Ux) {
-       const bx = new Zx,
-         Fx = new Px;
-       return Fx.lineIndex = -1, Fx.lines = xx.split("\n"), Hx(Fx, bx, Ux), bx.process(px, gx, Ux)
+     function zP() {
+       yP || (yP = !0, lP.DeduceStride = wP, lP.GetDataType = IP, lP.GetTypeByteLength = gP, lP.ForEach = jP, lP.GetFloatData = vP)
```

#### 35. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L592-L598` → after: `L231-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L231-L241) · [Before (L592-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L592-L598)

```diff
- 
-     function ex(xx, px) {
-       const gx = xx.defines,
-         Zx = {};
-       for (const Px of gx) {
-         const xx = Px.replace("#define", "").replace(";", "").trim().split(" ");
-         Zx[xx[0]] = xx.length > 1 ? xx[1] : ""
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

#### 36. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L602-L622` → after: `L244-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L244-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L244-L286) · [Before (L602-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L602-L622)

```diff
- 
-     function Xx(xx, px, gx) {
-       let Zx;
-       for (Yx.length = 0; null !== (Zx = Ix.exec(xx));) Yx.push(Zx);
-       let Px = [xx],
-         Ux = !1;
-       for (const Fx of Yx) {
-         let xx = Fx[1];
-         if (-1 !== xx.indexOf("__decl__") && (xx = xx.replace(cx, ""), px.supportsUniformBuffers && (xx = xx.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), xx += "Declaration"), !px.includesShadersStore[xx]) {
-           const Zx = px.shadersRepository + "ShadersInclude/" + xx + ".fx";
-           return void yx.loadFile(Zx, (Zx => {
-             px.includesShadersStore[xx] = Zx, Xx(Px.join(""), px, gx)
-           }))
-         } {
-           let gx = px.includesShadersStore[xx];
-           if (Fx[2]) {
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

#### 37. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L625-L642` → after: `L289-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L289-L294) · [Before (L625-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L625-L642)

```diff
-           if (Fx[4]) {
-             const xx = Fx[5];
-             if (-1 !== xx.indexOf("..")) {
-               const Zx = xx.split(".."),
-                 Px = parseInt(Zx[0]);
-               let Ux = parseInt(Zx[1]),
-                 bx = gx.slice(0);
-               gx = "", isNaN(Ux) && (Ux = px.indexParameters[Zx[1]]);
-               for (let xx = Px; xx < Ux; xx++) px.supportsUniformBuffers || (bx = bx.replace(vx, ((xx, px) => px + "{X}"))), gx += bx.replace(dx, xx.toString()) + "\n"
-             } else px.supportsUniformBuffers || (gx = gx.replace(vx, ((xx, px) => px + "{X}"))), gx = gx.replace(dx, xx)
-           }
-           const Zx = [];
-           for (const xx of Px) {
-             const px = xx.split(Fx[0]);
-             for (let xx = 0; xx < px.length - 1; xx++) Zx.push(px[xx]), Zx.push(gx);
-             Zx.push(px[px.length - 1])
- ... (2 more removed lines; see GitHub link above)
+           let RP = PP.getWorldMatrix();
+           PP.nonUniformScaling && (AP.m.Matrix[0].Wk(RP), RP = AP.m.Matrix[0], RP.setTranslationFromFloats(0, 0, 0), RP.invert(), RP.transposeToRef(AP.m.Matrix[1]), RP = AP.m.Matrix[1]), AP.s.TransformNormalToRef(JP, RP, JP)
+         };
+         if (PP && wP(this.pickedMesh, RP), this.ray) {
+           const JP = AP.m.Cy[0].Wk(RP);
+           PP || wP(this.pickedMesh, JP), AP.s.Dot(JP, this.ray.direction) > 0 && RP.negateInPlace()
```

#### 38. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L645-L651` → after: `L298-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L298-L308) · [Before (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L645-L651)

```diff
-       Yx.length = 0;
-       const bx = Px.join("");
-       Ux ? Xx(bx.toString(), px, gx) : gx(bx)
-     }
-     const yx = {
-       loadFile: (xx, px, gx, Zx, Px, Ux) => {
-         throw (0, ax.m)("FileTools")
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

#### 39. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L655` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L312) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L655)

```diff
-   43995: (xx, px, gx) => {
+   44523: (PP, JP, RP) => {
```

#### 40. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L657-L661` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L314) · [Before (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L657-L661)

```diff
-       e: () => Px,
-       f: () => Ux,
-       i: () => Fx,
-       l: () => bx,
-       p: () => fx
+       e: () => sP
```

#### 41. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L663-L682` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L316-L317) · [Before (L663-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L663-L682)

```diff
-     var Zx = gx(44002);
-     const Px = {};
- 
-     function Ux(xx, px) {
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (px ? px + "\n" : "") + xx
-     }
- 
-     function bx(xx, px, gx, Ux, bx, Fx, fx) {
-       const zx = fx || Px.loadFile;
-       if (!zx) throw (0, Zx.m)("FileTools");
-       return zx(xx, px, gx, Ux, bx, Fx)
-     }
- 
-     function Fx(xx, px, gx, Zx) {
-       if (xx) return px ? xx.IS_NDC_HALF_ZRANGE = "" : delete xx.IS_NDC_HALF_ZRANGE, gx ? xx.USE_REVERSE_DEPTHBUFFER = "" : delete xx.USE_REVERSE_DEPTHBUFFER, void(Zx ? xx.USE_EXACT_SRGB_CONVERSIONS = "" : delete xx.USE_EXACT_SRGB_CONVERSIONS);
-       {
- ... (4 more removed lines; see GitHub link above)
+     var AP = RP(44395);
+     let fP = !1;
```

#### 42. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L684-L727` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L319-L327) · [Before (L684-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L684-L727)

```diff
-     function fx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Zx = arguments.length > 3 ? arguments[3] : void 0;
-       switch (xx) {
-         case 3: {
-           const xx = new Int8Array(px);
-           return Zx && xx.set(new Int8Array(Zx)), xx
-         }
-         case 0: {
-           const xx = new Uint8Array(px);
-           return Zx && xx.set(new Uint8Array(Zx)), xx
-         }
-         case 4: {
-           const xx = "number" !== typeof px ? new Int16Array(px) : new Int16Array(gx ? px / 2 : px);
-           return Zx && xx.set(new Int16Array(Zx)), xx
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

#### 43. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L730` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L330) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L730)

```diff
-   44002: (xx, px, gx) => {
+   44486: (PP, JP, RP) => {
```

#### 44. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L732-L735` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L332) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L732-L735)

```diff
-       d: () => zx,
-       h: () => kx,
-       l: () => fx,
-       m: () => Px
+       b: () => AP
```

#### 45. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L737-L751` → after: `L334-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L334-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L334-L357) · [Before (L737-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L737-L751)

```diff
-     const Zx = {};
- 
-     function Px(xx) {
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Zx[xx]) return Zx[xx] = !0, `${xx} needs to be imported before as it contains a side-effect required by your code.`
-     }
-     const Ux = {};
-     let bx = !1,
-       Fx = 0;
- 
-     function fx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const Zx = function() {
-         if ((gx || bx) && 0 === Fx) {
-           const gx = `${xx}.${px}`;
-           Ux[gx] || (Ux[gx] = !0, console.warn(`[Babylon.js] ${gx}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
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

#### 46. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L753-L773` → after: `L359-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L359-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L359-L365) · [Before (L753-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L753-L773)

```diff
-       };
-       return Zx.__isSideEffectStub = !0, Zx
-     }
- 
-     function zx(xx) {
-       return !!xx && !xx.__isSideEffectStub
-     }
- 
-     function kx(xx, px) {
-       return {
-         get() {},
-         set(xx) {
-           Object.defineProperty(this, px, {
-             value: xx,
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

#### 47. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L777-L795` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L369) · [Before (L777-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L777-L795)

```diff
-   43985: (xx, px, gx) => {
-     function Zx() {
-       return "undefined" !== typeof window
-     }
- 
-     function Px() {
-       return "undefined" !== typeof navigator
-     }
- 
-     function Ux() {
-       return "undefined" !== typeof document
-     }
- 
-     function bx(xx) {
-       let px = "",
-         gx = xx.firstChild;
- ... (3 more removed lines; see GitHub link above)
+   44448: (PP, JP, RP) => {
```

#### 48. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L797-L801` → after: `L371-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L371-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L371-L1151) · [Before (L797-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L797-L801)

```diff
-       e: () => bx,
-       h: () => Ux,
-       k: () => Px,
-       o: () => Zx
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
+ ... (765 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L803` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L1153) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L803)

```diff
-   44175: (xx, px, gx) => {
+   44399: (PP, JP, RP) => {
```

#### 50. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L805-L807` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L1155) · [Before (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L805-L807)

```diff
-       d: () => Zx,
-       f: () => Px,
-       g: () => Ux
+       c: () => AP
```

#### 51. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L809-L822` → after: `L1157-L9114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1157-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L1157-L9114) · [Before (L809-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L809-L822)

```diff
-     class Zx extends Error {}
-     Zx._setPrototypeOf = Object.setPrototypeOf || ((xx, px) => (xx.__proto__ = px, xx));
-     const Px = {
-       MeshInvalidPositionsError: 0,
-       UnsupportedTextureError: 1e3,
-       GLTFLoaderUnexpectedMagicError: 2e3,
-       SceneLoaderError: 3e3,
-       LoadFileError: 4e3,
-       RequestFileError: 4001,
-       ReadFileError: 4002
-     };
-     class Ux extends Zx {
-       constructor(xx, px, gx) {
-         super(xx), this.errorCode = px, this.innerError = gx, this.name = "RuntimeError", Zx._setPrototypeOf(this, Ux.prototype)
+     class AP {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
+       }
+     }
+     AP.ShadersRepository = "src/Shaders/", AP.ShadersStore = {}, AP.IncludesShadersStore = {}, AP.ShadersRepositoryWGSL = "src/ShadersWGSL/", AP.ShadersStoreWGSL = {}, AP.IncludesShadersStoreWGSL = {}
+   },
+   44419: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => jP,
+ ... (7942 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L824-L855` → after: `L9116-L9131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9116-L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9116-L9131) · [Before (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L824-L855)

```diff
-     }
-   },
-   44160: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => ex,
-       f: () => dx,
-       i: () => Tx,
-       l: () => Hx,
-       p: () => ox,
-       q: () => hx,
-       s: () => nx,
-       u: () => Qx,
-       v: () => Lx,
-       z: () => Yx
-     });
-     var Zx = gx(44167),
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

#### 53. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L857-L860` → after: `L9133-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9133-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9133-L9134) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L857-L860)

```diff
-     }
-     class cx extends Fx.g {
-       constructor(xx, px) {
-         super(xx, Fx.f.RequestFileError), this.request = px, this.name = "RequestFileError", Fx.d._setPrototypeOf(this, cx.prototype)
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
```

#### 54. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L862-L906` → after: `L9136-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9136-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9136-L9140) · [Before (L862-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L862-L906)

```diff
-     }
-     class vx extends Fx.g {
-       constructor(xx, px) {
-         super(xx, Fx.f.ReadFileError), this.file = px, this.name = "ReadFileError", Fx.d._setPrototypeOf(this, vx.prototype)
-       }
-     }
-     const dx = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (gx, Zx, Px) => 0 !== Zx.status || Px >= xx || -1 !== gx.indexOf("file:") ? -1 : Math.pow(2, Px) * px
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

#### 55. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L908-L914` → after: `L9142-L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9142-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9142-L9158) · [Before (L908-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L908-L914)

```diff
-           return sx.createImageBitmap(Zx, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             ...kx
-           }).then(px).catch((px => {
-             gx && gx("Error while trying to load image: " + xx, px)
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

#### 56. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L916-L928` → after: `L9160-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9160-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9160-L9169) · [Before (L916-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L916-L928)

```diff
-         let ax = !1;
-         if (xx instanceof ArrayBuffer || ArrayBuffer.isView(xx))
-           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
-             let px;
-             px = xx instanceof ArrayBuffer ? xx : (0, Nx.k)(xx), Ux = URL.createObjectURL(new Blob([px], {
-               type: Fx
-             })), ax = !0
-           } else Ux = `data:${Fx};base64,` + (0, fx.i)(xx);
-         else xx instanceof Blob ? (Ux = URL.createObjectURL(xx), ax = !0) : (Ux = dx.CleanUrl(xx), Ux = dx.PreprocessUrl(Ux));
-         const wx = px => {
-           if (gx) {
-             const Zx = Ux || xx.toString();
-             gx(`Error while trying to load image: ${0===Zx.indexOf("http")||Zx.length<=128?Zx:Zx.slice(0,128)+"..."}`, px)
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

#### 57. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L930-L949` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9171) · [Before (L930-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L930-L949)

```diff
-         };
-         if (sx?._features.forceBitmapOverHTMLImageElement) return ox(Ux, (Zx => {
-           sx.createImageBitmap(new Blob([Zx], {
-             type: Fx
-           }), {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             ...kx
-           }).then((xx => {
-             px(xx), ax && URL.revokeObjectURL(Ux)
-           })).catch((px => {
-             gx && gx("Error while trying to load image: " + xx, px)
-           }))
-         }), void 0, Px || void 0, !0, ((xx, px) => {
-           wx(px)
-         })), null;
- ... (4 more removed lines; see GitHub link above)
+           AP.e.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 58. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L951-L997` → after: `L9173-L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9173-L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9173-L9177) · [Before (L951-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L951-L997)

```diff
-         Yx(Ux, lx);
-         const Ix = [],
-           cx = () => {
-             for (const xx of Ix) xx.target.removeEventListener(xx.name, xx.handler);
-             Ix.length = 0
-           };
-         Ix.push({
-           target: lx,
-           name: "load",
-           handler: () => {
-             cx(), px(lx), ax && lx.src && URL.revokeObjectURL(lx.src)
-           }
-         }), Ix.push({
-           target: lx,
-           name: "error",
-           handler: xx => {
- ... (31 more removed lines; see GitHub link above)
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let RP = 0, AP = this._beforeClearStage; RP < AP.length; RP++) {
+           AP[RP].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
```

#### 59. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L999-L1011` → after: `L9179-L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9179-L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9179-L9185) · [Before (L999-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L999-L1011)

```diff
-           if (-1 !== Ux.indexOf("file:")) {
-             const xx = decodeURIComponent(Ux.substring(5).toLowerCase());
-             if (bx.FilesToLoad[xx] && "undefined" !== typeof URL) {
-               try {
-                 let px;
-                 try {
-                   px = URL.createObjectURL(bx.FilesToLoad[xx])
-                 } catch (Tx) {
-                   px = URL.createObjectURL(bx.FilesToLoad[xx])
-                 }
-                 lx.src = px, ax = !0
-               } catch (Cx) {
-                 lx.src = ""
+           const JP = this.getActiveMeshCandidates(),
+             RP = JP.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let PP = 0; PP < RP; PP++) {
+                 const RP = JP.data[PP];
+                 RP._internalAbstractMeshDataInfo._wasActiveLastFrame && RP.computeWorldMatrix()
```

#### 60. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1013` → after: `L9187-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9187-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9187-L9189) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1013)

```diff
-               return lx
+             if (this.particlesEnabled) {
+               const PP = this._activeParticleSystems.length;
+               for (let JP = 0; JP < PP; JP++) this._activeParticleSystems.data[JP].animate()
```

#### 61. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1018-L1041` → after: `L9206-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9206-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9206-L9213) · [Before (L1018-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1018-L1041)

```diff
-         return lx
-       },
-       nx = (xx, px, gx, Zx, Px) => {
-         const bx = new FileReader,
-           Fx = {
-             onCompleteObservable: new Ux.d,
-             abort: () => bx.abort()
-           };
-         return bx.onloadend = () => Fx.onCompleteObservable.notifyObservers(Fx), Px && (bx.onerror = () => {
-           Px(new vx(`Unable to read ${xx.name}`, xx))
-         }), bx.onload = xx => {
-           px(xx.target.result)
-         }, gx && (bx.onprogress = gx), Zx ? bx.readAsArrayBuffer(xx) : bx.readAsText(xx), Fx
-       },
-       ox = (xx, px, gx, Zx, Px, fx, zx) => {
-         if (xx.name) return nx(xx, px, gx, Px, fx ? xx => {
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

#### 62. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1043-L1181` → after: `L9215-L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9215-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9215-L9225) · [Before (L1043-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1043-L1181)

```diff
-         const {
-           match: sx,
-           type: Nx
-         } = Bx(kx);
-         if (sx) {
-           const xx = {
-             onCompleteObservable: new Ux.d,
-             abort: () => () => {}
-           };
-           try {
-             const xx = Px ? ex(kx) : Xx(kx);
-             px(xx, void 0, Nx)
-           } catch (Fx) {
-             fx ? fx(void 0, Fx) : ax.c.Error(Fx.message || "Failed to parse the Data URL")
-           }
-           return wx.b.SetImmediate((() => {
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

#### 63. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1183-L1231` → after: `L9227-L9233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9227-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9227-L9233) · [Before (L1183-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1183-L1231)

```diff
-       };
- 
-     function ex(xx) {
-       return (0, fx.e)(xx.split(",")[1])
-     }
-     const Xx = xx => (0, fx.h)(xx.split(",")[1]);
-     let yx;
-     const Dx = (xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) => {
-       yx = {
-         DecodeBase64UrlToBinary: xx,
-         DecodeBase64UrlToString: px,
-         DefaultRetryStrategy: gx.DefaultRetryStrategy,
-         BaseUrl: gx.BaseUrl,
-         CorsBehavior: gx.CorsBehavior,
-         PreprocessUrl: gx.PreprocessUrl,
-         IsBase64DataUrl: Zx,
- ... (33 more removed lines; see GitHub link above)
+       }
+       _renderFrame(PP, JP) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), pP.c.YM = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const RP of this.activeCameras) this._checkCameraRenderTarget(RP);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let RP = 0, AP = this._beforeCameraUpdateStage; RP < AP.length; RP++) {
+           AP[RP].action()
```

#### 64. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1233-L1337` → after: `L9235-L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9235-L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9235-L9282) · [Before (L1233-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1233-L1337)

```diff
-       })
-     };
-     let Jx = !1;
- 
-     function Qx() {
-       Jx || (Jx = !0, Dx(ex, Xx, dx, Hx, Cx, ox, hx, nx, Lx, Yx), kx.e.loadFile = ox, kx.e.loadImage = hx, sx.n.loadFile = ox)
-     }
-   },
-   44190: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Fx,
-       f: () => Ux,
-       g: () => bx
-     });
-     let Zx = null;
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

#### 65. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1339-L1345` → after: `L9284-L9285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9284-L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9284-L9285) · [Before (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1339-L1345)

```diff
-     }
- 
-     function Ux(xx, px, gx) {
-       try {
-         if (xx()) return px(), !0
-       } catch (Zx) {
-         return gx?.(Zx), !0
+       freezeMaterials() {
+         for (let PP = 0; PP < this.materials.length; PP++) this.materials[PP].freeze()
```

#### 66. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1347-L1366` → after: `L9287-L9288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9287-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9287-L9288) · [Before (L1347-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1347-L1366)

```diff
-       return !1
-     }
-     const bx = function(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
-         Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
-         bx = arguments.length > 6 ? arguments[6] : void 0;
-       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Ux(xx, px, gx)) return null;
-       const Fx = setInterval((() => {
-         Ux(xx, px, gx) ? clearInterval(Fx) : (Px -= Zx, Px < 0 && (clearInterval(Fx), gx?.(new Error("Operation timed out after maximum retries. " + (bx || "")), !0)))
-       }), Zx);
-       return () => clearInterval(Fx)
-     }
-   },
-   44167: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx
- ... (4 more removed lines; see GitHub link above)
+       unfreezeMaterials() {
+         for (let PP = 0; PP < this.materials.length; PP++) this.materials[PP].unfreeze()
```

#### 67. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1368-L1369` → after: `L9290-L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9290-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9290-L9325) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1368-L1369)

```diff
-       static get IsCustomRequestAvailable() {
-         return Object.keys(Zx.CustomRequestHeaders).length > 0 || Zx.CustomRequestModifiers.length > 0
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

#### 68. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1371-L1372` → after: `L9327-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9327-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9327-L9331) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1371-L1372)

```diff
-       static _CleanUrl(xx) {
-         return xx = (xx = xx.replace("file:http:", "http:")).replace("file:https:", "https:")
+       _disposeList(PP, JP) {
+         const RP = PP.slice(0);
+         JP = JP ?? (PP => PP.dispose());
+         for (const AP of RP) JP(AP);
+         PP.length = 0
```

#### 69. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1374-L1375` → after: `L9333-L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9333-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9333-L9334) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1374-L1375)

```diff
-       static _ShouldSkipRequestModifications(xx) {
-         return Zx.SkipRequestModificationForBabylonCDN && (xx.includes("preview.babylonjs.com") || xx.includes("cdn.babylonjs.com"))
+       get qm() {
+         return this._isDisposed
```

#### 70. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1377-L1387` → after: `L9336-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9336-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9336-L9339) · [Before (L1377-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1377-L1387)

```diff
-       static _CollectCustomizations(xx) {
-         const px = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (Zx._ShouldSkipRequestModifications(xx)) return {
-           url: xx,
-           headers: px
-         };
-         for (const Px in Zx.CustomRequestHeaders) {
-           const xx = Zx.CustomRequestHeaders[Px];
-           xx && (px[Px] = xx)
+       clearCachedVertexData() {
+         for (let PP = 0; PP < this.meshes.length; PP++) {
+           const JP = this.meshes[PP].geometry;
+           JP && JP.clearCachedData()
```

#### 71. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1389-L1397` → after: `L9341-L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9341-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9341-L9344) · [Before (L1389-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1389-L1397)

```diff
-         const gx = {
-           setRequestHeader: (xx, gx) => {
-             px[xx] = gx
-           }
-         };
-         for (const Px of Zx.CustomRequestModifiers) {
-           if (Zx._ShouldSkipRequestModifications(xx)) break;
-           const px = Px(gx, xx);
-           "string" === typeof px && (xx = px)
+       }
+       cleanCachedTextureBuffer() {
+         for (const PP of this.textures) {
+           PP._buffer && (PP._buffer = null)
```

#### 72. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1399-L1416` → after: `L9346-L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9346-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9346-L9493) · [Before (L1399-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1399-L1416)

```diff
-         return {
-           url: xx,
-           headers: px
-         }
-       }
-       static async FetchAsync(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const gx = px.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: Px,
-             headers: Ux
-           } = Zx._CollectCustomizations(Zx._CleanUrl(xx), px.headers ?? {});
-           return await fetch(Px, {
-             method: gx,
-             headers: Ux,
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

#### 73. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1419-L1439` → after: `L9505-L9524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9505-L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9505-L9524) · [Before (L1419-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1419-L1439)

```diff
-           const bx = new Zx;
-           bx.responseType = "arraybuffer", bx.addEventListener("readystatechange", (() => {
-             if (4 === bx.readyState)
-               if (bx.status >= 200 && bx.status < 300) {
-                 const xx = "undefined" !== typeof Headers ? new Headers : void 0,
-                   px = bx.getResponseHeader("Content-Type");
-                 px && xx && xx.set("Content-Type", px), "undefined" !== typeof Response ? Px(new Response(bx.response, {
-                   status: bx.status,
-                   statusText: bx.statusText,
-                   headers: xx
-                 })) : Px({
-                   ok: !0,
-                   status: bx.status,
-                   statusText: bx.statusText,
-                   headers: {
-                     get: xx => bx.getResponseHeader(xx)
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

#### 74. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1442-L1443` → after: `L9527-L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9527-L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9527-L9528) · [Before (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1442-L1443)

```diff
-       get requestURL() {
-         return this._requestURL
+       getPerfCollector() {
+         throw (0, nP.m)("performanceViewerSceneExtension")
```

#### 75. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1445-L1446` → after: `L9530-L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9530-L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9530-L9531) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1445-L1446)

```diff
-       get onprogress() {
-         return this._xhr.onprogress
+       setActiveCameraByID(PP) {
+         return this.setActiveCameraById(PP)
```

#### 76. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1448-L1449` → after: `L9533-L9534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9533-L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9533-L9534) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1448-L1449)

```diff
-       set onprogress(xx) {
-         this._xhr.onprogress = xx
+       getMaterialByID(PP) {
+         return this.getMaterialById(PP)
```

#### 77. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1451-L1452` → after: `L9536-L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9536-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9536-L9537) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1451-L1452)

```diff
-       get readyState() {
-         return this._xhr.readyState
+       getLastMaterialByID(PP) {
+         return this.getLastMaterialById(PP)
```

#### 78. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1454-L1455` → after: `L9539-L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9539-L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9539-L9540) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1454-L1455)

```diff
-       get status() {
-         return this._xhr.status
+       getTextureByUniqueID(PP) {
+         return this.getTextureByUniqueId(PP)
```

#### 79. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1457-L1458` → after: `L9542-L9543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9542-L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/322.js#L9542-L9543) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/322.js#L1457-L1458)

```diff
-       get statusText() {
-         return this._xhr.statusText
+       getCameraByID(PP) {
+         return this.getCameraById(PP)
```
