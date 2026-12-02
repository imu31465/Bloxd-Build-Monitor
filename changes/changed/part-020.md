# Changed — Bundle Modifications Report (Part 020 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `20 / 83` (**266** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (485 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 295. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8257-L8273` → after: `L13386-L13417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13386-L13417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13386-L13417) · [Before (L8257-L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8257-L8273)

```diff
-         isBrowserSupported() {
-           return YP(null == mX ? void 0 : mX.querySelectorAll)
-         }
-       },
-       Xb = class {
-         constructor(VV) {
-           this._instance = VV
-         }
-         refresh(VV) {
-           const XV = this._instance.config,
-             PV = UP(XV.autocapture) ? XV.autocapture : void 0;
-           VV.enabled = !!XV.autocapture, VV.rageclick = XV.rageclick, VV.maskAllElementAttributes = XV.mask_all_element_attributes, VV.maskAllText = XV.mask_all_text, VV.disableCaptureUrlHashes = XV.disable_capture_url_hashes, VV.getCurrentUrl = XV.get_current_url, VV.remoteReque … [truncated]
-         }
-       };
-     const Pb = hI("[ExceptionAutocapture]"),
-       tb = () => {},
- ... (1 more removed lines; see GitHub link above)
+       }
+       build(UU, oU, yU) {
+         let {
+           ghost: qU,
+           dim: RU
+         } = oU;
+         const {
+           size: DU,
+           colour: VU,
+           alpha: kU
+         } = yp[qU], MU = yU[0], ZU = [], nU = [];
+         for (const [TU, hU, PU] of yU)(0, SP.e)(ZU, nU, [TU - MU[0] + .5, hU - MU[1] + .5, PU - MU[2] + .5], [DU, DU, DU]);
+         return UU.createGameMesh({
+           positions: ZU,
+           indices: nU
+         }, {
+ ... (16 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8275-L8276` → after: `L13419-L13468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13419-L13468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13419-L13468) · [Before (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8275-L8276)

```diff
-         if (YP(VV)) return null !== (XV = VV.__posthog_layer__) && void 0 !== XV ? XV : VV.__rrweb_layer__
-       };
+         const RU = performance.now();
+         if (RU - this.lastCheckMs < 150) return;
+         this.lastCheckMs = RU;
+         const DU = oU => Mp(UU, oU),
+           VU = null === (qU = UU.PDU(oU)) || void 0 === qU ? void 0 : qU.name,
+           kU = VU && "Reactor Frame" === sy(VU) ? UU.getTargetedBlock() : null,
+           MU = kU ? [kU.OC[0], kU.OC[1], kU.OC[2]] : null,
+           ZU = null !== MU && "Air" === DU(MU) && MU.every(((UU, oU) => Math.abs(UU + .5 - yU[oU]) <= 8)) ? op(MU, yU, DU, (UU => this.inPlan(UU))) : null,
+           nU = ZU ? `${ZU.box.ctrl.join()}|${ZU.box.rot}|${ZU.fits}` : "";
+         nU !== this.shownKey && this.show(UU, nU, ZU)
+       }
+       dispose(UU) {
+         this.clear(UU), this.shownKey = ""
+       }
+       inPlan(UU) {
+         return this.plans.all().some((oU => Sy(oU.box, UU) >= 0))
+ ... (34 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8279-L8308` → after: `L13471-L13534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13471-L13534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13471-L13534) · [Before (L8279-L8308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8279-L8308)

```diff
-       try {
-         if (!(XV in VV)) return tb;
-         const tV = {
-             next: VV[XV]
-           },
-           pV = PV((function() {
-             for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-             return tV.next.apply(this, XV)
-           }));
-         return YP(pV) && (pV.prototype = pV.prototype || {}, Object.defineProperties(pV, {
-           __posthog_wrapped__: {
-             enumerable: !1,
-             value: !0
-           },
-           __posthog_layer__: {
-             enumerable: !1,
- ... (14 more removed lines; see GitHub link above)
+       const qU = UU => {
+           const [yU, qU, RU] = UU.box.ctrl;
+           return yU === oU[0] && qU === oU[1] && RU === oU[2]
+         },
+         RU = UU.find((UU => qU(UU) || Sy(UU.box, oU) >= 0));
+       if (!RU) return null;
+       const DU = function(UU, oU, yU) {
+         const {
+           w: qU,
+           h: RU,
+           d: DU
+         } = UU.box, VU = "reactor" === UU.kind ? `${wp}rxTitle` : `${wp}batTitle`;
+         if (UU.formed) return {
+           key: `${wp}lookPlanFormed`,
+           kindKey: VU,
+           w: qU,
+ ... (48 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8322-L8323` → after: `L13537-L13538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13537-L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13537-L13538) · [Before (L8322-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8322-L8323)

```diff
-     function nb(VV) {
-       return UP(VV) && "clientX" in VV && "clientY" in VV && rP(VV.clientX) && rP(VV.clientY)
+     function Fp(UU, oU) {
+       return UU === oU || null !== UU && null !== oU && UU.key === oU.key && UU.kindKey === oU.kindKey && UU.w === oU.w && UU.h === oU.h && UU.d === oU.d && UU.count === oU.count && UU.why === oU.why && UU.ctrl === oU.ctrl
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8325-L8358` → after: `L13540-L13547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13540-L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13540-L13547) · [Before (L8325-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8325-L8358)

```diff
-     const eb = hI("[Product Tours]"),
-       sb = VV => {
-         var XV;
-         return !VV.config.disable_product_tours && !!(null === (XV = VV.persistence) || void 0 === XV ? void 0 : XV.get_property(hV))
-       },
-       Yb = ["$set_once", "$set"],
-       Ub = hI("[SiteApps]"),
-       Cb = "Error while initializing PostHog app with config id ",
-       lb = (VV, XV) => (null == VV ? void 0 : VV.then) ? VV.then(XV) : XV(VV),
-       Eb = "SDK is not enabled or survey functionality is not yet loaded",
-       Ob = "Disabled. Not loading surveys.";
-     var Fb = class {
-       constructor(VV, XV) {
-         this._configSource = VV, this._initialClientState = XV, this.name = lc, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = … [truncated]
-           if (this._disposed) return;
-           if (this._config.disableSurveys) return;
- ... (18 more removed lines; see GitHub link above)
+ 
+     function ep() {
+       return performance.now()
+     }
+     class lp {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ep;
+         this.now = UU, this.sentAt = void 0, this.sentAt = UU()
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8360-L8364` → after: `L13549-L13550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13549-L13550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13549-L13550) · [Before (L8360-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8360-L8364)

```diff
-       dispose() {
-         var VV, XV, PV, tV, pV;
-         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, null === (XV = this._surveyEventReceiver) || void 0  … [truncated]
-           VV.active = !1
-         })), this._activeMatchingSurveyCallbacks = [], null === (pV = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === pV || pV.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
+       answered() {
+         return this.age() > lR.b
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8366-L8367` → after: `L13552-L13558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13552-L13558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13552-L13558) · [Before (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8366-L8367)

```diff
-       get _config() {
-         return this._configSource.get()
+       age() {
+         return this.now() - this.sentAt
+       }
+     }
+     class sp {
+       constructor() {
+         this.echoes = []
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8369-L8370` → after: `L13560-L13561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13560-L13561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13560-L13561) · [Before (L8369-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8369-L8370)

```diff
-       initialize() {
-         this.loadIfEnabled()
+       add(UU) {
+         this.echoes = this.echoes.filter((UU => !UU.answered())), this.echoes.push(UU)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8372` → after: `L13563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13563) · [Before (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8372)

```diff
-       reset() {
+       answered() {
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8374-L8415` → after: `L13565-L13568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13565-L13568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13565-L13568) · [Before (L8374-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8374-L8415)

```diff
-         null === (VV = this._surveyManager) || void 0 === VV || null === (XV = VV.clearInMemoryInProgressSurveyState) || void 0 === XV || XV.call(VV);
-         try {
-           var PV;
-           null === (PV = this._surveyEventReceiver) || void 0 === PV || PV.reset(), localStorage.removeItem("lastSeenSurveyDate");
-           const VV = [];
-           for (let XV = 0; XV < localStorage.length; XV++) {
-             const PV = localStorage.key(XV);
-             ((null == PV ? void 0 : PV.startsWith("seenSurvey_")) || (null == PV ? void 0 : PV.startsWith("inProgressSurvey_"))) && VV.push(PV)
-           }
-           VV.forEach((VV => localStorage.removeItem(VV)))
-         } catch (VV) {}
-         this._notifyActiveMatchingSurveyCallbacks()
-       }
-       loadIfEnabled() {
-         if (this._disposed || !this._client) return;
-         const VV = this._config;
- ... (26 more removed lines; see GitHub link above)
+         return null === (UU = null === (oU = this.echoes.at(-1)) || void 0 === oU ? void 0 : oU.answered()) || void 0 === UU || UU
+       }
+       agreeCounts() {
+         return this.echoes.slice(0, -1).every((UU => UU.answered()))
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8417` → after: `L13570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13570) · [Before (L8417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8417)

```diff
-       _completeSurveyInitialization(VV, XV) {
+       age() {
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8419-L8424` → after: `L13572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13572) · [Before (L8419-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8419-L8424)

```diff
-         if (this._disposed) return;
-         this._surveyManager = VV(XV), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
-         const pV = null === (PV = null !== (tV = this._client) && void 0 !== tV ? tV : this._initialClientState) || void 0 === PV ? void 0 : PV.kv.get(IX);
-         pV && this._registerEventOrActionBasedSurveys(pV), kc.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
-           isLoaded: !0
-         })
+         return null !== (UU = null === (oU = this.echoes.at(-1)) || void 0 === oU ? void 0 : oU.age()) && void 0 !== UU ? UU : null
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8426-L8433` → after: `L13574-L13575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13574-L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13574-L13575) · [Before (L8426-L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8426-L8433)

```diff
-       _handleSurveyLoadError(VV, XV) {
-         this._surveyInitializationFailed = !0, kc.error(VV, XV), this._notifyActiveMatchingSurveyCallbacks({
-           isLoaded: !1,
-           error: VV
-         }), this._notifySurveyCallbacks({
-           isLoaded: !1,
-           error: VV
-         })
+       clear() {
+         this.echoes = []
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8435-L8440` → after: `L13577-L13617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13577-L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13577-L13617) · [Before (L8435-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8435-L8440)

```diff
-       onSurveysLoaded(VV) {
-         return this._surveyCallbacks.push(VV), this._surveyManager && this._notifySurveyCallbacks({
-           isLoaded: !0
-         }), () => {
-           this._surveyCallbacks = this._surveyCallbacks.filter((XV => XV !== VV))
-         }
+     }
+     class rp {
+       constructor(UU) {
+         this.send = UU, this.value = null, this.sent = null, this.echoes = new sp, this.down = !1, this.timer = null
+       }
+       shown(UU) {
+         return null === this.value ? UU : this.down || this.value !== this.sent ? this.value : UU === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), UU) : this.value
+       }
+       pendingFor(UU) {
+         return null !== this.value && this.value === this.sent && UU !== this.value ? this.echoes.age() : null
+       }
+       assume(UU, oU) {
+         this.disarm(), this.down = !1, this.value = UU, this.sent = UU, this.echoes.clear(), this.echoes.add(oU)
+       }
+       press() {
+         this.down = !0
+ ... (25 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8442-L8443` → after: `L13619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13619) · [Before (L8442-L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8442-L8443)

```diff
-       getSurveys(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       set(UU, oU, yU) {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8445-L8481` → after: `L13621-L13623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13621-L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13621-L13623) · [Before (L8445-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8445-L8481)

```diff
-         const tV = null !== (PV = this._client) && void 0 !== PV ? PV : this._initialClientState;
-         if (!tV || this._disposed) return;
-         if (this._config.disableSurveys) return kc.info(Ob), VV([]);
-         const pV = tV.kv.get(IX);
-         if (pV && !XV) return VV(pV, {
-           isLoaded: !0
-         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
-         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((XV => {
-           let {
-             surveys: PV,
-             context: tV
-           } = XV;
-           this._disposed || VV(PV, tV)
-         })).catch((VV => kc.error("Error in survey callback", VV)));
-         const fV = this._sendSurveysRequest("/api/surveys/", {
-           method: "GET",
- ... (21 more removed lines; see GitHub link above)
+         const RU = null !== (qU = this.pending.get(UU)) && void 0 !== qU ? qU : {
+           on: oU,
+           echoes: new sp
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8483-L8492` → after: `L13625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13625) · [Before (L8483-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8483-L8492)

```diff
-         fV.then((XV => {
-           IV(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(XV.context), VV(XV.surveys, XV.context))
-         }), IV).catch((VV => kc.error("Error in survey callback", VV)))
-       }
-       _sendSurveysRequest(VV, XV) {
-         const PV = this._client;
-         return PV ? PV.sendRequest(VV, XV) : new Promise((VV => VV({
-           statusCode: 0,
-           error: new Error(Eb)
-         })))
+         RU.on = oU, RU.echoes.add(yU), this.pending.set(UU, RU)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8494-L8522` → after: `L13627-L13649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13627-L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13627-L13649) · [Before (L8494-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8494-L8522)

```diff
-       _handleSurveyResponse(VV, XV) {
-         if (this._disposed) return {
-           surveys: [],
-           context: {
-             isLoaded: !1,
-             error: Eb
-           }
-         };
-         const PV = XV.statusCode;
-         if (200 !== PV || !XV.json) {
-           const VV = `Surveys API could not be loaded, status: ${PV}`;
-           return 0 !== PV ? kc.error(VV) : XV.error || kc.warn(VV), this._lastSurveyRefreshFailedAt = Date.now(), {
-             surveys: [],
-             context: {
-               isLoaded: !1,
-               error: VV
- ... (13 more removed lines; see GitHub link above)
+       shown(UU) {
+         let oU = UU;
+         for (const [yU, {
+             on: qU,
+             echoes: RU
+           }] of this.pending) 0 !== (UU & yU) === qU && RU.agreeCounts() || RU.answered() ? this.pending.delete(yU) : oU = qU ? oU | yU : oU & ~yU;
+         return oU
+       }
+       pendingMask() {
+         let UU = 0;
+         for (const oU of this.pending.keys()) UU |= oU;
+         return UU
+       }
+       pendingFor(UU) {
+         let oU = null;
+         for (const [qU, {
+ ... (7 more added lines; see GitHub link above)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8525` → after: `L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13661) · [Before (L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8525)

```diff
-       _registerEventOrActionBasedSurveys(VV) {
+       shown(UU) {
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8527-L8529` → after: `L13663-L13769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13663-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13663-L13769) · [Before (L8527-L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8527-L8529)

```diff
-         const PV = VV.filter((VV => function(VV) {
-           return !(!VV.start_date || VV.end_date)
-         }(VV) && (Pc(VV) || function(VV) {
+         return this.dims && (Jp(this.dims, UU) && this.echoes.agreeCounts() || this.echoes.answered()) && (Jp(this.dims, UU) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (oU = this.dims) && void 0 !== oU ? oU : UU
+       }
+       takeUnmet() {
+         const UU = this.unmet;
+         return this.unmet = null, UU
+       }
+       set(UU, oU) {
+         this.dims = UU, this.echoes.add(oU)
+       }
+       pendingFor(UU) {
+         return null === this.dims || UU && Jp(this.dims, UU) ? null : this.echoes.age()
+       }
+       clear() {
+         this.dims = null, this.unmet = null, this.echoes.clear()
+       }
+     }
+ ... (91 more added lines; see GitHub link above)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8531-L8533` → after: `L13771-L13778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13771-L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13771-L13778) · [Before (L8531-L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8531-L8533)

```diff
-           return !!(null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.actions) || void 0 === XV || null === (XV = XV.values) || void 0 === XV ? void 0 : XV.length)
-         }(VV))));
-         null === (XV = this._surveyEventReceiver) || void 0 === XV || XV.replace(PV)
+           const {
+             plans: oU,
+             ctrl: qU,
+             at: RU
+           } = this.picked;
+           this.picked = null, oU.unpredict(qU), null === (yU = this.notTaken) || void 0 === yU || yU.call(this, UU, RU)
+         }
+         return oU
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8535-L8536` → after: `L13780-L13781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13780-L13781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13780-L13781) · [Before (L8535-L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8535-L8536)

```diff
-       _shouldBackgroundRefreshSurveys() {
-         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
+       pendingFor(UU) {
+         return this.hold.pendingFor(UU)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8538-L8541` → after: `L13783-L13800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13783-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13783-L13800) · [Before (L8538-L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8538-L8541)

```diff
-       _isSurveyCacheStale() {
-         var VV, XV;
-         const PV = null === (VV = null !== (XV = this._client) && void 0 !== XV ? XV : this._initialClientState) || void 0 === VV ? void 0 : VV.kv.get(SX);
-         return rP(PV) && Date.now() - PV > 3e5
+       OP(UU, oU, yU) {
+         UU.predictSize(oU, yU), this.picked = {
+           plans: UU,
+           ctrl: oU,
+           at: this.now()
+         }, this.send(HU(oU, "plan", ...yU)), this.hold.set(yU, new lp(this.now))
+       }
+       clear() {
+         this.hold.clear(), this.picked = null
+       }
+     }
+     class vp {
+       constructor(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yp;
+         this.plans = UU, this.readInterior = oU, this.sendRequest = yU, this.now = qU, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new ap, this.throttle = void 0, this.oneShots = void 0, th … [truncated]
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8543-L8544` → after: `L13802-L13854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13802-L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13802-L13854) · [Before (L8543-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8543-L8544)

```diff
-       _isSurveyRefreshBackingOff() {
-         return rP(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
+       get() {
+         return this.view
+       }
+       onSizeNotTaken(UU) {
+         this.size.notTaken = UU
+       }
+       resize(UU) {
+         this.raw && (this.size.OP(this.plans, this.raw.baf2RxAt, UU), this.MT(this.raw))
+       }
+       toggleStarter() {
+         if (!this.raw) return;
+         const UU = this.raw.baf2RxAt;
+         this.plans.setStarter(UU, !this.plans.showsStarter(UU)), this.MT(this.raw)
+       }
+       toggleGuide() {
+         this.plans.setGuide(!this.plans.guideOn()), this.raw && this.MT(this.raw)
+ ... (37 more added lines; see GitHub link above)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8546` → after: `L13856-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13856-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13856-L13869) · [Before (L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8546)

```diff
-       markSurveyAsSeen(VV, XV) {
+       subscribe(UU) {
+         return this.listeners.subscribe(UU)
+       }
+       closed() {
+         this.throttle.release()
+       }
+       dispose() {
+         this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
+       }
+       sendEchoed(UU) {
+         for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
+         return this.sendRequest(HU(this.raw.baf2RxAt, UU, ...yU)), new lp(this.now)
+       }
+       MT(UU) {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8548-L8556` → after: `L13871-L13919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13871-L13919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13871-L13919) · [Before (L8548-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8548-L8556)

```diff
-         const tV = {
-           id: VV,
-           current_iteration: null !== (PV = null == XV ? void 0 : XV.iteration) && void 0 !== PV ? PV : null
-         };
-         Lc(tV);
-         try {
-           localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
-         } catch (VV) {}
-         this._notifyActiveMatchingSurveyCallbacks()
+         this.raw = UU;
+         const yU = this.flags.shown(UU.baf2RxFlags),
+           qU = {
+             ...UU,
+             baf2RxFlags: yU,
+             baf2RxTarget: this.throttle.shown(UU.baf2RxTarget),
+             baf2RxState: Ap(UU, yU)
+           },
+           RU = this.size.shown(qU.baf2RxDims),
+           DU = this.throttle.pendingFor(),
+           VU = [this.throttle.pendingFor(UU.baf2RxTarget), this.flags.pendingFor(UU.baf2RxFlags), this.size.pendingFor(UU.baf2RxDims)].some((UU => null !== UU)),
+           kU = this.oneShots.busyIds(),
+           MU = qU.baf2RxAt;
+         let ZU, nU, TU = null,
+           hU = [Math.max(0, RU[0] - 2), Math.max(0, RU[1] - 2), Math.max(0, RU[2] - 2)];
+         if (qU.baf2RxFormed) {
+ ... (33 more added lines; see GitHub link above)
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8558-L8564` → after: `L13921-L13922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13921-L13922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13921-L13922) · [Before (L8558-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8558-L8564)

```diff
-       _notifySurveyCallbacks(VV) {
-         for (const XV of this._surveyCallbacks) try {
-           if (!VV.isLoaded) return XV([], VV);
-           this.getSurveys(XV)
-         } catch (VV) {
-           kc.error("Error in survey callback", VV)
-         }
+       set(UU) {
+         !UU.baf2BatOpen && this.view && bp(this.view.status.baf2BatAt) === bp(UU.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(UU), this.MT(UU)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8566-L8569` → after: `L13924-L13927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13924-L13927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13924-L13927) · [Before (L8566-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8566-L8569)

```diff
-       getActiveMatchingSurveys(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (!KP(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(VV, XV);
-         kc.warn("init was not called")
+       tap(UU, oU) {
+         if (!this.view) return;
+         const yU = Hp(this.view.status);
+         this.oneShots.tap(UU, (UU => Hp(UU) !== yU), oU) && this.MT(this.view.status)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8571-L8586` → after: `L13929-L13930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13929-L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13929-L13930) · [Before (L8571-L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8571-L8586)

```diff
-       onActiveMatchingSurveysChanged(VV) {
-         var XV, PV;
-         if (this._disposed) return () => {};
-         const tV = {
-           callback: VV,
-           active: !0,
-           revision: 0
-         };
-         this._activeMatchingSurveyCallbacks.push(tV), this._startActiveMatchingSurveyConditions();
-         const pV = null === (XV = null !== (PV = this._client) && void 0 !== PV ? PV : this._initialClientState) || void 0 === XV ? void 0 : XV.kv.get(IX);
-         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !pV && !KP(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(tV, {
-           isLoaded: !1
-         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(tV), () => {
-           var VV;
-           tV.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((VV => VV !== tV)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (VV = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === VV || VV.call(this), t … [truncated]
-         }
+       get() {
+         return this.view
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8588-L8611` → after: `L13932-L13933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13932-L13933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13932-L13933) · [Before (L8588-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8588-L8611)

```diff
-       _startActiveMatchingSurveyConditions() {
-         var VV, XV, PV;
-         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (VV = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== VV || (this._activeMatchingSurveyConditionsUnsubscribe = null === (XV = (PV = this._configSource).onMatchingConditionsCh … [truncated]
-       }
-       _notifyActiveMatchingSurveyCallback(VV, XV) {
-         if (this._disposed || !VV.active) return;
-         const PV = ++VV.revision,
-           tV = tV => {
-             if (!this._disposed && VV.active && PV === VV.revision) try {
-               const PV = null != XV ? XV : {
-                   isLoaded: !0
-                 },
-                 pV = JSON.stringify([tV, PV]);
-               if (pV === VV.lastResult) return;
-               VV.lastResult = pV, VV.callback(tV, PV)
-             } catch (VV) {
- ... (8 more removed lines; see GitHub link above)
+       onSizeNotTaken(UU) {
+         this.size.notTaken = UU
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8613-L8618` → after: `L13935-L13936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13935-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13935-L13936) · [Before (L8613-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8613-L8618)

```diff
-       _getSurveyById(VV) {
-         let XV = null;
-         return this.getSurveys((PV => {
-           var tV;
-           XV = null !== (tV = PV.find((XV => XV.id === VV))) && void 0 !== tV ? tV : null
-         })), XV
+       resize(UU) {
+         this.view && (this.size.OP(this.plans, this.view.status.baf2BatAt, UU), this.MT(this.view.status))
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8620-L8629` → after: `L13938-L13939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13938-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13938-L13939) · [Before (L8620-L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8620-L8629)

```diff
-       _checkSurveyEligibility(VV) {
-         if (KP(this._surveyManager)) return {
-           eligible: !1,
-           reason: Eb
-         };
-         const XV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
-         return XV ? this._surveyManager.checkSurveyEligibility(XV) : {
-           eligible: !1,
-           reason: "Survey not found"
-         }
+       toggleGuide() {
+         this.plans.setGuide(!this.plans.guideOn()), this.view && this.MT(this.view.status)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8631-L8644` → after: `L13941-L13942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13941-L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13941-L13942) · [Before (L8631-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8631-L8644)

```diff
-       _checkSurveyRenderability(VV) {
-         if (!this._configSource.isCapturing()) return {
-           eligible: !1,
-           reason: "PostHog is not capturing, so a survey response cannot be recorded"
-         };
-         if (KP(this._surveyManager)) return {
-           eligible: !1,
-           reason: Eb
-         };
-         const XV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
-         return XV ? this._surveyManager.checkSurveyRenderability(XV) : {
-           eligible: !1,
-           reason: "Survey not found"
-         }
+       subscribe(UU) {
+         return this.listeners.subscribe(UU)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8646-L8651` → after: `L13944-L13969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13944-L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13944-L13969) · [Before (L8646-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8646-L8651)

```diff
-       canRenderSurvey(VV) {
-         if (KP(this._surveyManager)) return kc.warn("init was not called"), {
-           visible: !1,
-           disabledReason: Eb
-         };
-         const XV = this._checkSurveyRenderability(VV);
+       dispose() {
+         this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
+       }
+       MT(UU) {
+         const oU = this.size.shown(UU.baf2BatDims),
+           yU = this.oneShots.busyIds();
+         this.view = {
+           status: UU,
+           dims: oU,
+           capacity: ik(oU, UU.baf2BatDims) ? UU.baf2BatCapacity : Lk(...oU),
+           guide: this.plans.guideOn(),
+           busy: yU
+         }, this.listeners.notify(), yU.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
+           this.redraw = null, this.view && this.MT(this.view.status)
+         }), 250))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8653-L8654` → after: `L13971-L14052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13971-L14052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13971-L14052) · [Before (L8653-L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8653-L8654)

```diff
-           visible: XV.eligible,
-           disabledReason: XV.reason
+           left: UU.left,
+           top: UU.top,
+           width: Math.max(0, yU - UU.left),
+           height: UU.height
+         }
+       }(oU.getBoundingClientRect(), null !== (UU = null === yU || void 0 === yU ? void 0 : yU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
+     }
+     const Ip = (0, qU.memo)((function(UU) {
+       let {
+         store: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, PR.J)(), [RU, DU] = (0, qU.useState)((() => oU.get())), [VU, kU] = (0, qU.useState)((() => performance.now()));
+       (0, qU.useEffect)((() => (DU(oU.get()), oU.subscribe((() => {
+         DU(oU.get()), kU(performance.now())
+ ... (66 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8657-L8676` → after: `L14056-L14059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14056-L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14056-L14059) · [Before (L8657-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8657-L8676)

```diff
-       canRenderSurveyAsync(VV, XV) {
-         return KP(this._surveyManager) ? (kc.warn("init was not called"), Promise.resolve({
-           visible: !1,
-           disabledReason: Eb
-         })) : new Promise((PV => {
-           this.getSurveys((XV => {
-             var tV;
-             const pV = null !== (tV = XV.find((XV => XV.id === VV))) && void 0 !== tV ? tV : null;
-             if (pV) {
-               const VV = this._checkSurveyRenderability(pV);
-               PV({
-                 visible: VV.eligible,
-                 disabledReason: VV.reason
-               })
-             } else PV({
-               visible: !1,
- ... (4 more removed lines; see GitHub link above)
+       retain(UU) {
+         let oU = !1;
+         for (const yU of [...this.byReactor.keys()]) UU.has(yU) || (this.byReactor.delete(yU), oU = !0);
+         oU && this.MT(this.snapshot.boomAt)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8678-L8696` → after: `L14061-L14062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14061-L14062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14061-L14062) · [Before (L8678-L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8678-L8696)

```diff
-       renderSurvey(VV, XV, PV) {
-         var tV;
-         if (!this._configSource.isCapturing()) return;
-         if (KP(this._surveyManager)) return void kc.warn("init was not called");
-         const pV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
-         if (!(null == pV ? void 0 : pV.id)) return void kc.warn("Survey not found");
-         if (!Tc.includes(pV.type)) return void kc.warn(`Surveys of type ${pV.type} cannot be rendered in the app`);
-         const fV = null == mX ? void 0 : mX.querySelector(XV);
-         if (fV) {
-           if (null === (tV = pV.appearance) || void 0 === tV ? void 0 : tV.surveyPopupDelaySeconds) {
-             kc.info(`Rendering survey ${pV.id} with delay of ${pV.appearance.surveyPopupDelaySeconds} seconds`);
-             const VV = setTimeout((() => {
-               var XV, tV;
-               this._renderTimeouts.delete(VV), !this._disposed && this._configSource.isCapturing() && (kc.info(`Rendering survey ${pV.id} with delay of ${null===(XV=pV.appearance)||void 0===XV?void 0:XV.surveyPopupDelaySeconds} seconds`), null === (tV = this._surveyManager) || vo … [truncated]
-             }), 1e3 * pV.appearance.surveyPopupDelaySeconds);
-             return void this._renderTimeouts.add(VV)
- ... (3 more removed lines; see GitHub link above)
+       has(UU) {
+         return this.byReactor.has(UU)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8698-L8711` → after: `L14064-L14069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14064-L14069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14064-L14069) · [Before (L8698-L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8698-L8711)

```diff
-       displaySurvey(VV, XV) {
-         var PV;
-         if (!this._configSource.isCapturing()) return;
-         if (KP(this._surveyManager)) return void kc.warn("init was not called");
-         const tV = this._getSurveyById(VV);
-         if (!tV) return void kc.warn("Survey not found");
-         let pV = tV;
-         if ((null === (PV = tV.appearance) || void 0 === PV ? void 0 : PV.surveyPopupDelaySeconds) && XV.ignoreDelay && (pV = sp(sp({}, tV), {}, {
-             appearance: sp(sp({}, tV.appearance), {}, {
-               surveyPopupDelaySeconds: 0
-             })
-           })), XV.displayType !== aj && XV.initialResponses && kc.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === XV.ignoreConditions) {
-           const VV = this._checkSurveyEligibility(tV);
-           if (!VV.eligible) return void kc.warn("Survey is not eligible to be displayed: ", VV.reason)
+       get() {
+         return this.snapshot
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8715-L8716` → after: `L14072-L14082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14072-L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14072-L14082) · [Before (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8715-L8716)

```diff
-       cancelPendingSurvey(VV) {
-         KP(this._surveyManager) ? kc.warn("init was not called") : this._surveyManager.cancelSurvey(VV)
+       dispose() {
+         this.listeners.clear(), this.byReactor.clear()
+       }
+       MT(UU) {
+         let oU = null;
+         for (const yU of this.byReactor.values())(!oU || yU.damage > oU.damage) && (oU = yU);
+         this.snapshot = {
+           alarm: oU,
+           boomAt: UU
+         };
+         for (const yU of this.listeners) yU()
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8718-L8720` → after: `L14084-L14094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14084-L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14084-L14094) · [Before (L8718-L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8718-L8720)

```diff
-       handlePageUnload() {
-         var VV, XV;
-         null === (VV = this._surveyManager) || void 0 === VV || null === (XV = VV.handlePageUnload) || void 0 === XV || XV.call(VV)
+     }
+     const jp = {
+       formed: {
+         colour: [1, 1, .85],
+         ms: 1200,
+         thick: .18
+       },
+       on: {
+         colour: [.45, 1, .35],
+         ms: 900,
+         thick: .14
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8724-L8741` → after: `L14098-L14099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14098-L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14098-L14099) · [Before (L8724-L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8724-L8741)

```diff
-     function Kb(VV, XV, PV) {
-       if (KP(VV)) return !1;
-       switch (PV) {
-         case "exact":
-           return VV === XV;
-         case "contains": {
-           const PV = XV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
-           return new RegExp(PV, "i").test(VV)
-         }
-         case "regex":
-           try {
-             return new RegExp(XV).test(VV)
-           } catch (VV) {
-             return !1
-           }
-         default:
- ... (2 more removed lines; see GitHub link above)
+     function Sp(UU) {
+       return [UU[0], UU[1], UU[2]]
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8743-L8795` → after: `L14101-L14107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14101-L14107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14101-L14107) · [Before (L8743-L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8743-L8795)

```diff
-     var rb = class {
-         constructor(VV) {
-           this._instance = VV, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new AZ, this._checkStep = (VV, XV) => this._checkStepEvent(VV, XV) && this._checkStepUrl(VV, XV) && this._checkStepElement(VV, XV) && this._checkStepProperties(V … [truncated]
-         }
-         init() {
-           var VV, XV;
-           lP(null === (VV = this._instance) || void 0 === VV ? void 0 : VV._addCaptureHook) || (this._captureHookUnsubscribe = null === (XV = this._instance) || void 0 === XV ? void 0 : XV._addCaptureHook(((VV, XV) => {
-             this.on(VV, XV)
-           })))
-         }
-         dispose() {
-           var VV, XV;
-           null === (VV = this._captureHookUnsubscribe) || void 0 === VV || VV.call(this), this._captureHookUnsubscribe = void 0, null === (XV = this._instance) || void 0 === XV || null === (XV = XV.autocapture) || void 0 === XV || XV.setElementSelectors(new Set, this), this._debu … [truncated]
-         }
-         register(VV) {
-           var XV, PV;
- ... (37 more removed lines; see GitHub link above)
+ 
+     function dp(UU) {
+       return `${UU[0]},${UU[1]},${UU[2]}`
+     }
+     class Xp {
+       constructor(UU) {
+         if (this.plans = UU, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8797-L8804` → after: `L14109-L14119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14109-L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14109-L14119) · [Before (L8797-L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8797-L8804)

```diff
-             const tV = null == VV || null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$current_url;
-             if (!tV || "string" != typeof tV) return !1;
-             if (!Kb(tV, XV.url, XV.url_matching || "contains")) return !1
-           }
-           return !0
-         }
-         _checkStepElement(VV, XV) {
-           return !!this._checkStepHref(VV, XV) && !!this._checkStepText(VV, XV) && !!this._checkStepSelector(VV, XV)
+             return {
+               active: this.glows.flatMap((UU => {
+                 let {
+                   record: oU
+                 } = UU;
+                 return oU ? [oU] : []
+               })),
+               log: [...null !== (UU = this.devLog) && void 0 !== UU ? UU : []]
+             }
+           }, this.devLog && "undefined" !== typeof window) {
+           window.baf2Glows = this.devAccessor
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8806-L8823` → after: `L14121-L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14121-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14121-L14128) · [Before (L8806-L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8806-L8823)

```diff
-         _checkStepHref(VV, XV) {
-           var PV;
-           if (!(null == XV ? void 0 : XV.href)) return !0;
-           const tV = this._getElementsList(VV);
-           if (tV.length > 0) return tV.some((VV => Kb(VV.href, XV.href, XV.href_matching || "exact")));
-           const pV = (null == VV || null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$elements_chain) || "";
-           return !!pV && Kb(function(VV) {
-             const XV = VV.match(/(?::|")href="(.*?)"/);
-             return XV ? XV[1] : ""
-           }(pV), XV.href, XV.href_matching || "exact")
-         }
-         _checkStepText(VV, XV) {
-           var PV;
-           if (!(null == XV ? void 0 : XV.text)) return !0;
-           const tV = this._getElementsList(VV);
-           if (tV.length > 0) return tV.some((VV => Kb(VV.text, XV.text, XV.text_matching || "exact") || Kb(VV.$el_text, XV.text, XV.text_matching || "exact")));
- ... (2 more removed lines; see GitHub link above)
+       }
+       glowLog() {
+         var UU;
+         return null !== (UU = this.devLog) && void 0 !== UU ? UU : []
+       }
+       check(UU, oU, yU) {
+         const qU = new Set(oU.map((UU => dp(UU.box.ctrl))));
+         for (const VU of function(UU, oU) {
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8825-L8827` → after: `L14130-L14136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14130-L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14130-L14136) · [Before (L8825-L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8825-L8827)

```diff
-               PV = /(?::|")text="(.*?)"/g;
-             let tV;
-             for (; !KP(tV = PV.exec(VV));) XV.includes(tV[1]) || XV.push(tV[1]);
+               qU = new Map(UU);
+             UU.clear();
+             for (const RU of oU) {
+               const oU = LP(RU.box.ctrl),
+                 DU = RU.formed ? RU.level : 0;
+               UU.set(oU, DU), DU > 0 && 0 === qU.get(oU) && yU.push(RU)
+             }
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8829-L9071` → after: `L14138-L14142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14138-L14142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14138-L14142) · [Before (L8829-L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8829-L9071)

```diff
-           }(pV), IV = XV.text, SV = XV.text_matching || "exact", fV.some((VV => Kb(VV, IV, SV))));
-           var fV, IV, SV
-         }
-         _checkStepSelector(VV, XV) {
-           var PV, tV;
-           if (!(null == XV ? void 0 : XV.selector)) return !0;
-           const pV = null == VV || null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$element_selectors;
-           if (null == pV ? void 0 : pV.includes(XV.selector)) return !0;
-           const fV = (null == VV || null === (tV = VV.properties) || void 0 === tV ? void 0 : tV.$elements_chain) || "";
-           if (XV.selector_regex && fV) try {
-             return new RegExp(XV.selector_regex).test(fV)
-           } catch (VV) {
-             return !1
-           }
-           return !1
-         }
- ... (227 more removed lines; see GitHub link above)
+           }(this.levels, this.plans.all())) qU.has(dp(VU.box.ctrl)) && this.show(UU, VU, "on", yU);
+         const RU = this.plans.lastFormed();
+         if (null === RU || RU.receivedAt <= this.flashedAt) return null;
+         this.flashedAt = RU.receivedAt;
+         const DU = function(UU, oU) {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9073-L9077` → after: `L14144-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14144-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14144-L14165) · [Before (L9073-L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9073-L9077)

```diff
-           const PV = null === (XV = this._instance) || void 0 === XV || null === (XV = XV.persistence) || void 0 === XV ? void 0 : XV.props[this._getActivatedSessionKey()];
-           if (PV && PV !== VV) {
-             const VV = this._getRawPersistedActivatedIds(),
-               XV = this._getRawActivationTimestamps();
-             VV.length > 0 && (this._setActivatedItems([]), VV.filter((VV => rP(XV[VV]))).forEach((VV => this._cancelPendingItem(VV)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), VV.length > 0 && this._notifyActivationChanged()
+           const qU = LP(UU);
+           return null !== (yU = oU.find((UU => LP(UU.box.ctrl) === qU))) && void 0 !== yU ? yU : null
+         }(RU.ctrl, oU);
+         return DU && this.show(UU, DU, "formed", yU), DU
+       }
+       fade(UU, oU) {
+         0 !== this.glows.length && (this.glows = this.glows.filter((yU => {
+           let {
+             mesh: qU,
+             glow: RU,
+             startMs: DU,
+             record: VU
+           } = yU;
+           const kU = (oU - DU) / jp[RU].ms;
+           return kU >= 1 ? (UU.disposeGameMesh(qU), VU && (VU.endMs = oU), !1) : (UU.setGameMesh(qU, {
+             visibility: "formed" === RU ? 1 - kU : Math.sin(Math.PI * kU)
+ ... (6 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9079-L9095` → after: `L14167-L14216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14167-L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14167-L14216) · [Before (L9079-L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9079-L9095)

```diff
-         }
-         getActivatedIds() {
-           return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((VV => !this._isItemPermanentlyIneligible(VV)))
-         }
-         dispose() {
-           var VV, XV, PV;
-           null === (VV = this._sessionIdUnsubscribe) || void 0 === VV || VV.call(this), this._sessionIdUnsubscribe = void 0, null === (XV = this._captureHookUnsubscribe) || void 0 === XV || XV.call(this), this._captureHookUnsubscribe = void 0, null === (PV = this._actionMatcher)  … [truncated]
-         }
-         reset() {
-           this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
-         }
-         getEventToItemsMap() {
-           return this._eventToItems
-         }
-         _getActionMatcher() {
-           return this._actionMatcher
- ... (1 more removed lines; see GitHub link above)
+           of this.glows) UU.disposeGameMesh(yU);
+         this.glows = [], this.levels.clear();
+         const oU = "undefined" !== typeof window ? window : null;
+         (null === oU || void 0 === oU ? void 0 : oU.baf2Glows) === this.devAccessor && delete oU.baf2Glows
+       }
+       show(UU, oU, yU, qU) {
+         const {
+           lo: RU,
+           hi: DU
+         } = ZM(oU.box);
+         let VU = null;
+         this.devLog && (VU = {
+           glow: yU,
+           ctrl: Sp(oU.box.ctrl),
+           lo: Sp(RU),
+           hi: Sp(DU),
+ ... (34 more added lines; see GitHub link above)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9097-L9147` → after: `L14218-L14318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14218-L14318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14218-L14318) · [Before (L9097-L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9097-L9147)

```diff
-       db = class extends Wb {
-         constructor(VV, XV) {
-           super(VV, XV)
-         }
-         _getActivatedKey() {
-           return gX
-         }
-         _getActivatedSessionKey() {
-           return jX
-         }
-         _getActivationTimestampsKey() {
-           return ZX
-         }
-         _writeActivationTimestamps(VV) {
-           var XV;
-           null === (XV = this._instance) || void 0 === XV || null === (XV = XV.persistence) || void 0 === XV || XV.register({
- ... (35 more removed lines; see GitHub link above)
+       cp = {
+         ...Wp,
+         size: [.25, .4],
+         count: 2
+       };
+ 
+     function ip(UU) {
+       return {
+         colours: [UU, UU],
+         alpha: 1,
+         size: [.05, .08],
+         life: [.4, .7],
+         power: [.8, 1.4],
+         lift: -3,
+         spread: .6,
+         count: 2,
+ ... (85 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9149-L9152` → after: `L14320-L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14320-L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14320-L14347) · [Before (L9149-L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9149-L9152)

```diff
-         _setActivatedSession(VV) {
-           var XV;
-           null === (XV = this._instance) || void 0 === XV || null === (XV = XV.persistence) || void 0 === XV || XV.register({
-             $surveys_activated_session: VV
+       }
+       onAfterRender(UU, oU) {
+         this.indexed || this.index(UU);
+         const yU = performance.now(),
+           qU = 0 === this.lastMs ? 0 : Math.min(yU - this.lastMs, 250) / 1e3;
+         this.lastMs = yU, this.frame++, UU.particlesEnabled() ? (this.scan(UU, oU), this.puff(UU, qU)) : this.sources = []
+       }
+       dispose() {
+         for (const UU of this.pufferList) UU.dispose();
+         this.sources = [], this.found = []
+       }
+       scan(UU, oU) {
+         0 === this.scanRow && (this.origin = [Math.floor(oU[0]) - 12, Math.floor(oU[1]) - 6, Math.floor(oU[2]) - 12]);
+         const yU = Math.min(this.scanRow + 16, 325),
+           [qU, RU, DU] = this.origin,
+           VU = this.hits;
+ ... (12 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9155-L9178` → after: `L14350-L14368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14350-L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14350-L14368) · [Before (L9155-L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9155-L9178)

```diff
-         _clearActivatedSession() {
-           var VV;
-           null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV || VV.unregister("$surveys_activated_session")
-         }
-         _isItemPermanentlyIneligible() {
-           return !1
-         }
-         _activationOutcome(VV, XV, PV) {
-           var tV;
-           if (VV === Kj && !1 === (null == PV || null === (tV = PV.properties) || void 0 === tV ? void 0 : tV.$survey_completed)) return "ignore";
-           let pV;
-           return this._getItems((VV => {
-             pV = VV.find((VV => VV.id === XV))
-           })), !pV || function(VV) {
-             var XV;
-             return Pc(VV) && !!(null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.events) || void 0 === XV ? void 0 : XV.repeatedActivation) || "always" === VV.schedule
- ... (8 more removed lines; see GitHub link above)
+         this.scanRow = yU, 325 === yU && (this.sources = this.found, this.found = [], this.scanRow = 0)
+       }
+       puff(UU, oU) {
+         const yU = this.sources.length;
+         if (0 !== yU) {
+           this.budget = Math.min(this.budget + Math.min(yU / 1.2, 12) * oU, 2);
+           for (let oU = 0; oU < yU && this.budget >= 1; oU++) {
+             const oU = this.sources[this.cursor % yU];
+             this.cursor = (this.cursor + 1) % yU, UU.getBlockId(oU.pos[0], oU.pos[1], oU.pos[2]) === oU.Wn && (oU.puffer.puff(UU, oU.pos, this.frame) && this.budget--)
+           }
+         } else this.budget = 0
+       }
+     }
+     const Mm = {
+         ...ip([190, 255, 150]),
+         size: [.16, .26],
+ ... (3 more added lines; see GitHub link above)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9180-L9187` → after: `L14370-L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14370-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14370-L14403) · [Before (L9180-L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9180-L9187)

```diff
-       ab = class {
-         constructor(VV) {
-           this._instance = VV
-         }
-         initialize() {}
-         get(VV) {
-           if ("string" == typeof VV) return this._instance.get_property(VV);
-           const XV = {};
+       Zm = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ];
+ 
+     function nm(UU) {
+       return 0 === UU.spots.length ? 0 : Math.min(1 * UU.level, 4)
+     }
+ 
+     function Tm(UU) {
+       return 0 === UU.glass.length ? 0 : Math.min(.75 * UU.level, 3)
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9189-L9190` → after: `L14405-L14424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14405-L14424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14405-L14424) · [Before (L9189-L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9189-L9190)

```diff
-             const VV = this._instance.get_property(PV);
-             lP(VV) || (XV[PV] = VV)
+             const yU = [nU[0] + oU[0], nU[1] + oU[1], nU[2] + oU[2]];
+             mm(UU, yU) && DU.push(Cm(yU, oU))
+           }
+       }
+       return DU
+     }
+ 
+     function pm(UU, oU) {
+       const {
+         lo: yU,
+         hi: qU
+       } = ZM(oU), RU = [];
+       for (let DU = yU[0]; DU < qU[0]; DU++)
+         for (let oU = yU[1]; oU < qU[1]; oU++) {
+           const VU = DU === yU[0] || DU === qU[0] - 1 || oU === yU[1] || oU === qU[1] - 1 ? 1 : Math.max(1, qU[2] - 1 - yU[2]);
+           for (let kU = yU[2]; kU < qU[2]; kU += VU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9199-L9200` → after: `L14427-L14471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14427-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14427-L14471) · [Before (L9199-L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9199-L9200)

```diff
-         remove(VV) {
-           "string" != typeof VV ? VV.forEach((VV => this._instance.unregister(VV))) : this._instance.unregister(VV)
+       return RU
+     }
+ 
+     function mm(UU, oU) {
+       const yU = Mp(UU, oU);
+       return null !== yU && "Reactor Glass" === sy(yU)
+     }
+ 
+     function Cm(UU, oU) {
+       return [
+         [UU[0] + .5 + .55 * oU[0], UU[1] + .5 + .55 * oU[1], UU[2] + .5 + .55 * oU[2]],
+         [0 === oU[0] ? .4 : .02, 0 === oU[1] ? .4 : .02, 0 === oU[2] ? .4 : .02]
+       ]
+     }
+     class wm {
+       constructor() {
+ ... (29 more added lines; see GitHub link above)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9202-L9205` → after: `L14473-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14473-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14473-L14491) · [Before (L9202-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9202-L9205)

```diff
-       },
-       ib = class {
-         constructor(VV) {
-           this._instance = VV
+         for (const ZU of this.spots.keys()) DU.has(ZU) || this.spots.delete(ZU);
+         this.sparking = RU
+       }
+       emit(UU, oU, yU) {
+         var qU;
+         if (0 === this.sparking.length || !UU.particlesEnabled() || yU === this.lastFrame) return;
+         this.lastFrame = yU;
+         let RU = 0,
+           DU = 0;
+         for (const pU of this.sparking) RU += nm(pU), DU += Tm(pU);
+         const VU = RU > 8 ? 8 / RU : 1,
+           kU = DU > 6 ? 6 / DU : 1;
+         let MU, ZU = null,
+           nU = null;
+         for (const pU of this.sparking) pU.budget = Math.min(pU.budget + nm(pU) * VU * oU, 2), pU.budget >= 1 && (!ZU || pU.budget > ZU.budget) && (ZU = pU), pU.glassBudget = Math.min(pU.glassBudget + Tm(pU) * kU * oU, 2), pU.glassBudget >= 1 && (!nU || pU.glassBudget > nU.glassB … [truncated]
+         if (ZU) ZU.budget--, MU = ZU.spots[ZU.cursor++ % ZU.spots.length];
+ ... (3 more added lines; see GitHub link above)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9207-L9213` → after: `L14493-L14575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14493-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14493-L14575) · [Before (L9207-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9207-L9213)

```diff
-         get() {
-           const VV = this._instance.config;
-           return {
-             disableSurveys: VV.disable_surveys,
-             cookielessMode: !!VV.cookieless_mode,
-             advancedEnableSurveys: VV.advanced_enable_surveys,
-             requestTimeoutMs: VV.surveys_request_timeout_ms
+         const [TU, hU] = MU, PU = null !== (qU = this.emitter) && void 0 !== qU ? qU : this.create(UU, TU, hU);
+         PU.moveTo(TU, hU), PU.emit(Mm.count)
+       }
+       dispose() {
+         var UU;
+         null === (UU = this.emitter) || void 0 === UU || UU.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
+       }
+       create(UU, oU, yU) {
+         const qU = Math.ceil(14 * Mm.count * Mm.life[1]) + Mm.count;
+         return this.emitter = UU.createParticles(Dm(Mm, qU), {
+           pos: oU,
+           half: yU
+         }), this.emitter
+       }
+     }
+     const Km = [2, 3.2],
+ ... (67 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9216-L9224` → after: `L14579-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14579-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14579-L14601) · [Before (L9216-L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9216-L9224)

```diff
-         isOptedOut() {
-           return this._instance.consent.isOptedOut()
-         }
-         isCapturing() {
-           return this._instance.is_capturing()
-         }
-         getExtensions() {
-           const VV = null == SP ? void 0 : SP.__PosthogExtensions__;
-           if (!VV) return;
+         const {
+           lo: kU,
+           hi: MU
+         } = ZM(VU.box);
+         if (function(UU, oU, yU) {
+             const qU = Math.max(UU[0] - yU[0], 0, yU[0] - oU[0]),
+               RU = Math.max(UU[2] - yU[2], 0, yU[2] - oU[2]);
+             return Math.hypot(qU, yU[1] - oU[1], RU)
+           }(kU, MU, yU) < 6 && Math.random() > Fm) return;
+         const ZU = [(kU[0] + MU[0]) / 2, MU[1] + .05, (kU[2] + MU[2]) / 2],
+           nU = [(MU[0] - kU[0]) / 2 - .5, .05, (MU[2] - kU[2]) / 2 - .5];
+         this.steam ??= UU.createParticles(lm, {
+           pos: ZU,
+           half: nU
+         }), this.steam.moveTo(ZU, nU), this.steam.emit(1)
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9226-L9232` → after: `L14603-L14610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14603-L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14603-L14610) · [Before (L9226-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9226-L9232)

```diff
-             generateSurveys: XV,
-             loadExternalDependency: PV
-           } = VV;
-           return {
-             generateSurveys: XV ? VV => XV(this._instance, VV) : void 0,
-             loadExternalDependency: PV ? VV => PV(this._instance, "surveys", VV) : void 0
-           }
+             lo: yU,
+             hi: qU
+           } = ZM(kU.box), RU = [(yU[0] + qU[0]) / 2, yU[1], (yU[2] + qU[2]) / 2], DU = UU.playSound(oU, "rocketEngineLoop", .08 + .06 * kU.level, .55, {
+             PU: RU,
+             maxHearDist: 26,
+             refDistance: 4
+           }, !0);
+           DU && this.hums.set(VU, DU)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9234-L9235` → after: `L14612-L14655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14612-L14655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14612-L14655) · [Before (L9234-L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9234-L9235)

```diff
-         createEventReceiver(VV) {
-           return new db(this._instance, VV)
+       }
+     }
+ 
+     function rm(UU, oU) {
+       return (UU[0] - oU[0]) ** 2 + (UU[1] - oU[1]) ** 2 + (UU[2] - oU[2]) ** 2
+     }
+     class am {
+       constructor() {
+         this.snapshot = {
+           fuse: null,
+           blast: null
+         }, this.listeners = new Set
+       }
+       iC(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
+         const qU = [UU.baf2BombAt[0], UU.baf2BombAt[1], UU.baf2BombAt[2]],
+ ... (28 more added lines; see GitHub link above)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9237-L9249` → after: `L14657-L14661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14657-L14661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14657-L14661) · [Before (L9237-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9237-L9249)

```diff
-         onMatchingConditionsChanged(VV) {
-           const XV = this._instance._addCaptureHook((XV => {
-               "$pageview" !== XV && XV !== Oj && XV !== Fj && XV !== Kj || VV()
-             })),
-             PV = () => VV();
-           HI(yX, "PHSurveyShown", PV);
-           let tV = !1;
-           const pV = this._instance.onFeatureFlags((() => {
-             tV && VV()
-           }));
-           return tV = !0, () => {
-             tV = !1, XV(), pV(), null == yX || yX.removeEventListener("PHSurveyShown", PV)
-           }
+       }
+       dispose() {
+         this.listeners.clear(), this.snapshot = {
+           fuse: null,
+           blast: null
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9251-L9266` → after: `L14663-L14763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14663-L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14663-L14763) · [Before (L9251-L9266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9251-L9266)

```diff
-       };
-     const zb = (null == yX ? void 0 : yX.location) ? Jg(yX.location.hash, "__posthog") || Jg(location.hash, "state") : null,
-       ub = "_postHogToolbarParams",
-       vb = hI("[Toolbar]"),
-       Db = hI("[FeatureFlags]"),
-       Bb = hI("[FeatureFlags]", {
-         debugEnabled: !0
-       }),
-       Qb = "\" failed. Feature flags didn't load in time.",
-       ob = [502, 504],
-       hb = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
-       qb = "connection_error",
-       Gb = VV => {
-         const XV = {};
-         for (let PV = 0; VV.length > PV; PV++) XV[VV[PV]] = !0;
-         return XV
+       }
+       MT(UU) {
+         this.snapshot = UU;
+         for (const oU of this.listeners) oU()
+       }
+     }
+     const Om = (0, qU.memo)((function(UU) {
+       var oU;
+       let {
+         store: yU
+       } = UU;
+       const {
+         t: RU
+       } = (0, PR.J)(), [DU, VU] = (0, qU.useState)((() => yU.get())), [kU, MU] = (0, qU.useState)((() => performance.now()));
+       (0, qU.useEffect)((() => (VU(yU.get()), yU.subscribe((() => {
+         VU(yU.get()), MU(performance.now())
+ ... (85 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9268-L9271` → after: `L14765-L14818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14765-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14765-L14818) · [Before (L9268-L9271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9268-L9271)

```diff
-       Jb = VV => {
-         const XV = {};
-         for (const [PV, tV] of NI(VV || {})) tV && (XV[PV] = tV);
-         return XV
+       bm = {
+         count: 280,
+         fromMs: 2e3,
+         toMs: 2e4,
+         life: [10, 12],
+         size: [7, 11],
+         blend: hk.f.Standard,
+         from: [
+           [255, 190, 110, .9],
+           [200, 150, 110, .85]
+         ],
+         to: [
+           [80, 76, 72, 0],
+           [60, 58, 56, 0]
+         ],
+         gravity: .08
+ ... (38 more added lines; see GitHub link above)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9273` → after: `L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14820) · [Before (L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9273)

```diff
-     var Nb = class {
+     class zm {
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9275-L9288` → after: `L14822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14822) · [Before (L9275-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9275-L9288)

```diff
-         this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Db, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = ne … [truncated]
-           const VV = this._hasStatusZeroCircuitBreakerTripped();
-           this._consecutiveStatusZeroFailures = 0, VV && this.reloadFeatureFlags()
-         }, this._refreshIfDue = () => {
-           var VV, XV;
-           const PV = this._refreshIntervalMs,
-             tV = null !== (VV = this._dueRefreshIntervalMs) && void 0 !== VV ? VV : PV;
-           lP(PV) || lP(tV) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (XV = this._lastRefreshAt) && void 0 !== XV ? XV : 0) < tV || (this._dueRefreshIntervalMs = this._hadUserInteraction || !t … [truncated]
-         }, this._onUserInteraction = () => {
-           this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
-         }, this._onVisibilityChange = () => {
-           var VV;
-           "visible" === (null === (VV = this._document) || void 0 === VV ? void 0 : VV.visibilityState) && this._resumeConfiguredInterval()
-         }, this._configSource = VV
+         this.store = UU, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Gm, this.timers = []
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9290-L9292` → after: `L14824-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14824-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14824-L14875) · [Before (L9290-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9290-L9292)

```diff
-       get _crossTabPersistence() {}
-       _onConfigUpdated() {
-         this._client && this._syncAutomaticRefresh()
+       onAfterRender(UU, oU) {
+         const yU = performance.now(),
+           qU = 0 === this.lastMs ? 0 : Math.min(yU - this.lastMs, 250) / 1e3;
+         this.lastMs = yU;
+         const {
+           fuse: RU,
+           blast: DU
+         } = this.store.get();
+         null !== DU && DU !== this.shownBlast && (this.shownBlast = DU, this.startBlast(UU, oU, DU, yU));
+         const VU = UU.particlesEnabled();
+         null !== RU && RU.endsAt > yU && VU ? this.emitBeacon(UU, RU, qU, yU) : this.beaconBudget = 0, null !== this.cloud && (yU - this.cloud.startMs > 33e3 ? this.disposeCloud(UU) : (this.far.hold(UU), VU && this.emitCloud(UU, qU, yU)))
+       }
+       dispose(UU) {
+         var oU;
+         null === (oU = this.beacon) || void 0 === oU || oU.dispose(), this.beacon = null, this.disposeCloud(UU);
+         for (const yU of this.timers) clearTimeout(yU);
+ ... (36 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9294-L9302` → after: `L14877-L14950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14877-L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14877-L14950) · [Before (L9294-L9302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9294-L9302)

```diff
-       setup(VV) {
-         try {
-           this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
-         } catch (VV) {
-           this._window = void 0, this._document = void 0
-         }
-         return this._initializingClient = VV, this._logger = VV.logger.createLogger("[FeatureFlags]"), lb(VV.kv.initialize(), (() => {
-           this._initializingClient === VV && (this._initializingClient = void 0, this._client = VV, this._finishSetup(VV))
-         }))
+       emitCloud(UU, oU, yU) {
+         const {
+           blast: qU,
+           startMs: RU
+         } = this.cloud, DU = yU - RU, [VU, kU, MU] = qU.at, ZU = Jm(qU.r);
+         for (const nU of this.streams) {
+           const {
+             spec: yU
+           } = nU;
+           if (nU.left <= 0 || DU < yU.fromMs) continue;
+           nU.budget += nU.rate * oU;
+           const RU = Math.min(Math.floor(nU.budget), nU.left);
+           if (RU < 1) continue;
+           nU.budget -= RU, nU.left -= RU;
+           const TU = nU.particles ??= this.createStream(UU, yU, qU);
+           if (yU === Hm) {
+ ... (58 more added lines; see GitHub link above)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9304-L9308` → after: `L14952-L14957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14952-L14957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14952-L14957) · [Before (L9304-L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9304-L9308)

```diff
-       _finishSetup(VV) {
-         var XV;
-         if (this._client === VV) return this._window && HI(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = VV.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagVal … [truncated]
-           this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
-         })), this._rebuildEventProperties(), this.initialize()
+       disposeCloud(UU) {
+         for (const yU of this.streams) {
+           var oU;
+           null === (oU = yU.particles) || void 0 === oU || oU.dispose()
+         }
+         this.streams = [], this.cloud = null, this.far.release(UU)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9310-L9311` → after: `L14959-L14969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14959-L14969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14959-L14969) · [Before (L9310-L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9310-L9311)

```diff
-       _resumeConfiguredInterval() {
-         this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
+     }
+ 
+     function tm(UU, oU) {
+       return [(UU[0] + oU[0]) / 2, (UU[1] + oU[1]) / 2, (UU[2] + oU[2]) / 2, .75 * UU[3]]
+     }
+ 
+     function gm(UU, oU, yU, qU, RU) {
+       try {
+         UU.playSound(oU, yU, qU, RU)
+       } catch (DU) {
+         console.error(DU)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9313-L9321` → after: `L14971-L14982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14971-L14982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14971-L14982) · [Before (L9313-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9313-L9321)

```diff
-       _syncAutomaticRefresh() {
-         var VV;
-         const XV = this._config.refreshIntervalMs,
-           PV = !this._config.remoteRequestsDisabled && this._document && !lP(XV) && XV > 0 ? XV : void 0;
-         this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = PV), PV !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), lP(PV) || (this._refreshIntervalMs = PV, this._dueRefreshIntervalMs = PV, this._scheduleNextRefresh(), (null === (VV = this._document) || … [truncated]
-           HI(this._document, VV, this._onUserInteraction, {
-             capture: !0
-           })
-         })))))
+     }
+     const Lm = {
+         capacity: 720,
+         perS: 100
+       },
+       Im = {
+         capacity: 320,
+         perS: 44
+       };
+     class Bm {
+       constructor() {
+         this.zone = null, this.endsAt = 0
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9323-L9324` → after: `L14984-L14989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14984-L14989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14984-L14989) · [Before (L9323-L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9323-L9324)

```diff
-       _scheduleNextRefresh() {
-         lP(this._refreshIntervalMs) || (lP(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
+       start(UU, oU) {
+         this.zone = {
+           centre: [...UU.centre],
+           r: UU.r,
+           band: UU.band ? [UU.band[0], UU.band[1]] : void 0
+         }, this.endsAt = oU
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9326-L9333` → after: `L14991-L14992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14991-L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14991-L14992) · [Before (L9326-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9326-L9333)

```diff
-       _stopAutomaticRefresh() {
-         var VV, XV;
-         lP(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (VV = this._document) || void 0 === VV || null === (XV = VV.removeEventListener) || void 0 === XV || XV.call(VV, "visibilitychange", this._onVisibilityChange), qI( … [truncated]
-           var XV, PV;
-           null === (XV = this._document) || void 0 === XV || null === (PV = XV.removeEventListener) || void 0 === PV || PV.call(XV, VV, this._onUserInteraction, {
-             capture: !0
-           })
-         }))), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0
+       stop() {
+         this.zone = null
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9335-L9336` → after: `L14994-L15005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14994-L15005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L14994-L15005) · [Before (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9335-L9336)

```diff
-       destroy() {
-         this._dispose()
+       iC(UU, oU) {
+         const {
+           baf2FalloutMs: yU,
+           baf2FalloutAt: qU,
+           baf2FalloutR: RU,
+           baf2FalloutY: DU
+         } = UU;
+         yU > 0 && qU && void 0 !== RU ? this.start({
+           centre: qU,
+           r: RU,
+           band: DU
+         }, oU + yU) : this.stop()
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9338-L9339` → after: `L15007-L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15007-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15007-L15011) · [Before (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9338-L9339)

```diff
-       dispose() {
-         this._dispose()
+       perS(UU, oU, yU) {
+         const qU = this.zone;
+         if (!qU) return 0;
+         const RU = this.endsAt - UU;
+         return RU <= 0 ? (this.zone = null, 0) : qU.band && (oU[1] < qU.band[0] || oU[1] > qU.band[1]) || Math.hypot(oU[0] - qU.centre[0], oU[2] - qU.centre[2]) > qU.r ? 0 : yU.perS * Math.min(1, RU / 5e3)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9341-L9343` → after: `L15013-L15030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15013-L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15013-L15030) · [Before (L9341-L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9341-L9343)

```diff
-       _dispose() {
-         var VV, XV, PV;
-         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "iV"), this._settleReloads(this._activeReloads, "iV"), this._client && (this._clearDebouncer(), null … [truncated]
+     }
+     const jm = [5, 7],
+       Sm = [24, 8, 24],
+       dm = .5,
+       um = 1 / .6,
+       Xm = [{
+         rgba: [150, 150, 140, .85],
+         share: .7
+       }, {
+         rgba: [120, 225, 90, .9],
+         share: .3
+       }];
+     class Em {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nk.isMobile)();
+         this.state = new Bm, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(UU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9345-L9346` → after: `L15032-L15033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15032-L15033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15032-L15033) · [Before (L9345-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9345-L9346)

```diff
-       get _config() {
-         return this._configSource.get()
+       startFallout(UU, oU) {
+         this.state.start(UU, oU)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9348-L9350` → after: `L15035-L15036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15035-L15036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15035-L15036) · [Before (L9348-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9348-L9350)

```diff
-       _prop(VV) {
-         var XV;
-         return this._bootstrapState && VV in this._bootstrapState ? this._bootstrapState[VV] : null === (XV = this._client) || void 0 === XV ? void 0 : XV.kv.get(VV)
+       stopFallout() {
+         this.state.stop()
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9352-L9353` → after: `L15038-L15039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15038-L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15038-L15039) · [Before (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9352-L9353)

```diff
-       _clearBootstrapState() {
-         return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
+       iC(UU) {
+         this.state.iC(UU, performance.now())
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9355` → after: `L15041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15041) · [Before (L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9355)

```diff
-       _fallBackToPersistedFlags() {
+       onAfterRender(UU, oU) {
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9357` → after: `L15043-L15058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15043-L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15043-L15058) · [Before (L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9357)

```diff
-         return !lP(null === (VV = this._client) || void 0 === VV ? void 0 : VV.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
+         const qU = performance.now(),
+           RU = 0 === this.lastMs ? 0 : Math.min(qU - this.lastMs, 250) / 1e3;
+         this.lastMs = qU;
+         const DU = this.state.perS(qU, oU, this.tier);
+         if (DU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + DU * RU, DU / 4);
+         const VU = Math.floor(this.budget);
+         if (VU < 1) return;
+         this.budget -= VU;
+         const kU = this.at;
+         kU[0] = oU[0], kU[1] = oU[1] + 12, kU[2] = oU[2];
+         const MU = null !== (yU = this.systems) && void 0 !== yU ? yU : this.create(UU, kU),
+           ZU = this.amounts;
+         ZU[0] = 0, ZU[1] = 0;
+         for (let nU = 0; nU < VU; nU++) ZU[Math.random() < .3 ? 1 : 0]++;
+         for (let nU = 0; nU < MU.length; nU++) ZU[nU] > 0 && (MU[nU].moveTo(kU, Sm), MU[nU].emit(ZU[nU]))
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9359-L9360` → after: `L15060-L15061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15060-L15061) · [Before (L9359-L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9359-L9360)

```diff
-       _set(VV) {
-         this._persist((() => {
+       dispose() {
+         for (const oU of null !== (UU = this.systems) && void 0 !== UU ? UU : []) {
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9362-L9363` → after: `L15063-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15063-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15063-L15065) · [Before (L9362-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9362-L9363)

```diff
-           return null === (XV = this._client) || void 0 === XV ? void 0 : XV.kv.set(VV)
-         }))
+           oU.dispose()
+         }
+         this.systems = null, this.state.stop()
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9365-L9388` → after: `L15067-L15099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15067-L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15067-L15099) · [Before (L9365-L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9365-L9388)

```diff
-       _markCrossTabFeatureFlagSnapshot(VV, XV, PV) {
-         if (!this._crossTabPersistence || !VV.$enabled_feature_flags) return;
-         const tV = this._prop("$enabled_feature_flags") || {},
-           pV = VV.$enabled_feature_flags || {},
-           fV = XV.flags || XV.featureFlags,
-           IV = XV.flags ? Object.entries(XV.flags).filter((VV => {
-             let [, XV] = VV;
-             return !(null == XV ? void 0 : XV.failed)
-           })).map((VV => {
-             let [XV] = VV;
-             return XV
-           })) : [],
-           jV = !!XV.errorsWhileComputingFlags && !!XV.flags,
-           LV = jV ? IV : PV && !sP(fV) ? Object.keys(fV || {}) : Array.from(new Set([...Object.keys(tV), ...Object.keys(pV)])),
-           TV = this._prop("$feature_flag_payloads") || {},
-           wV = VV.$feature_flag_payloads || {},
- ... (8 more removed lines; see GitHub link above)
+       create(UU, oU) {
+         return this.systems = Xm.map((yU => {
+           let {
+             rgba: [qU, RU, DU, VU],
+             share: kU
+           } = yU;
+           const MU = {
+             texture: "square_particle",
+             capacity: Math.ceil(this.tier.capacity * kU),
+             minLifeTime: jm[0] / um,
+             maxLifeTime: jm[1] / um,
+             minEmitPower: 1.3333333333333335,
+             maxEmitPower: 1.3333333333333335,
+             minSize: .16,
+             maxSize: .36,
+             emitRate: 0,
+ ... (17 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9390-L9392` → after: `L15101-L15105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15101-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15101-L15105) · [Before (L9390-L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9390-L9392)

```diff
-         VV.$feature_flag_details && (CV[gV] = YV);
-         for (const SV of [cV, ZV, bV]) lP(VV[SV]) || (CV[SV] = !0);
-         this._crossTabPersistence.markCrossTabFeatureFlagChanges(CV)
+           return UU.createParticles(MU, {
+             pos: oU,
+             half: Sm
+           })
+         })), this.systems
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9394-L9397` → after: `L15107-L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15107-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15107-L15157) · [Before (L9394-L9397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9394-L9397)

```diff
-       _remove(VV) {
-         this._persist((() => {
-           var XV;
-           return null === (XV = this._client) || void 0 === XV ? void 0 : XV.kv.remove(VV)
+     }
+     const Wm = {
+       1: [0, 0, 1],
+       2: [1, 0, 0],
+       3: [0, 0, -1],
+       4: [-1, 0, 0]
+     };
+ 
+     function cm(UU) {
+       const oU = /\|rot(\d)/.exec(UU);
+       return Wm[oU ? Number(oU[1]) : 1]
+     }
+     var im = yU(730),
+       fm = yU(41396);
+     const UC = new Set(im.k);
+ 
+ ... (35 more added lines; see GitHub link above)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9400-L9441` → after: `L15160-L15165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15160-L15165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15160-L15165) · [Before (L9400-L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9400-L9441)

```diff
-       _persist(VV) {
-         try {
-           VV()
-         } catch (VV) {
-           this._logger.error("Failed to update feature flag persistence", VV)
-         }
-       }
-       _rebuildEventProperties() {
-         const VV = {};
-         for (const tV of [SV, eV, cV, sV]) {
-           const XV = this._prop(tV);
-           lP(XV) || (VV[tV] = XV)
-         }
-         this._baseEventProperties = VV;
-         const XV = sp({}, VV),
-           PV = this._prop(kV);
- ... (26 more removed lines; see GitHub link above)
+       onAfterRender(UU, oU) {
+         if (0 === this.farms.size) return;
+         const yU = this.now(),
+           qU = Number.isNaN(this.frameMs) ? 0 : Math.min(yU - this.frameMs, 100);
+         this.frameMs = yU, yU - this.checkedMs >= 1e3 && (this.checkedMs = yU, this.check(UU, oU));
+         for (const RU of this.farms.values()) RU.shown && RU.running && null !== RU.model && qU > 0 && (RU.spin = DC(RU.spin, qU), RU.model.setPose(RU.feet, RC(RU.front, RU.spin)))
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9443-L9456` → after: `L15167-L15190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15167-L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15167-L15190) · [Before (L9443-L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9443-L9456)

```diff
-       initialize() {
-         var VV, XV;
-         const PV = this._config,
-           tV = null !== (VV = null === (XV = PV.bootstrap) || void 0 === XV ? void 0 : XV.featureFlags) && void 0 !== VV ? VV : {};
-         if (Object.keys(tV).length) {
-           var pV, fV;
-           const VV = null !== (pV = null === (fV = PV.bootstrap) || void 0 === fV ? void 0 : fV.featureFlagPayloads) && void 0 !== pV ? pV : {},
-             XV = Object.keys(tV).filter((VV => !lP(tV[VV]))).reduce(((VV, XV) => (VV[XV] = tV[XV], VV)), {}),
-             IV = Object.keys(VV).filter((VV => XV[VV])).reduce(((XV, PV) => (XV[PV] = VV[PV], XV)), {});
-           return this._receivedFeatureFlags({
-             featureFlags: XV,
-             featureFlagPayloads: IV
-           }, void 0, {
-             persist: !1
+       dispose() {
+         this.unsubscribe();
+         for (const UU of this.farms.values()) this.drop(UU);
+         this.farms.clear()
+       }
+       sync() {
+         const UU = new Set;
+         for (const oU of this.labels.list()) {
+           const yU = oC(oU);
+           if (null === yU) continue;
+           UU.add(oU.key);
+           const qU = this.farms.get(oU.key);
+           if ((null === qU || void 0 === qU ? void 0 : qU.mob) === yU) continue;
+           qU && this.drop(qU);
+           const [RU, DU, VU] = oU.pos;
+           this.farms.set(oU.key, {
+ ... (8 more added lines; see GitHub link above)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9460-L9487` → after: `L15196-L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15196-L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15196-L15200) · [Before (L9460-L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9460-L9487)

```diff
-       updateFlags(VV, XV, PV) {
-         var tV, pV;
-         const fV = (null == PV ? void 0 : PV.merge) && null !== (tV = this._prop("$enabled_feature_flags")) && void 0 !== tV ? tV : {},
-           IV = (null == PV ? void 0 : PV.merge) && null !== (pV = this._prop("$feature_flag_payloads")) && void 0 !== pV ? pV : {},
-           SV = sp(sp({}, fV), VV),
-           gV = sp(sp({}, IV), XV),
-           jV = {};
-         for (const [ZV, cV] of Object.entries(SV)) jV[ZV] = {
-           key: ZV,
-           enabled: wf(cV),
-           variant: nf(cV),
-           reason: void 0,
-           metadata: lP(null == gV ? void 0 : gV[ZV]) ? void 0 : {
-             id: 0,
-             version: void 0,
-             description: void 0,
- ... (12 more removed lines; see GitHub link above)
+       check(UU, oU) {
+         for (const yU of this.farms.values()) {
+           const [qU, RU, DU] = yU.pos, VU = Mp(UU, yU.pos);
+           null !== VU && sy(VU) === jU && qC(yU.pos, oU, "Air" === Mp(UU, [qU, RU + 1, DU])) ? (yU.running = VU.endsWith("|Running"), yU.front = cm(VU), null === yU.model && (yU.model = UU.createMobModel(yU.mob, yC(yU.mob)), null === yU.model) || (yU.model.setPose(yU.feet, RC(yU. … [truncated]
+         }
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9489-L9529` → after: `L15202-L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15202-L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15202-L15204) · [Before (L9489-L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9489-L9529)

```diff
-       getFlagsWithDetails() {
-         const VV = this._prop(gV),
-           XV = this._prop(sV),
-           PV = this._prop(YV);
-         if (!PV && !XV) return VV || {};
-         const tV = JI({}, VV || {}),
-           pV = [...new Set([...Object.keys(PV || {}), ...Object.keys(XV || {})])];
-         for (const SV of pV) {
-           var fV, IV;
-           const VV = tV[SV],
-             pV = null == XV ? void 0 : XV[SV],
-             gV = lP(pV) ? null !== (fV = null == VV ? void 0 : VV.enabled) && void 0 !== fV && fV : !!pV,
-             jV = lP(pV) ? null == VV ? void 0 : VV.variant : "string" == typeof pV ? pV : void 0,
-             ZV = null == PV ? void 0 : PV[SV],
-             cV = sp(sp({}, VV), {}, {
-               enabled: gV,
- ... (25 more removed lines; see GitHub link above)
+       drop(UU) {
+         var oU;
+         null === (oU = UU.model) || void 0 === oU || oU.dispose(), UU.model = null, UU.shown = !1
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9531-L9573` → after: `L15206-L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15206-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15206-L15209) · [Before (L9531-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9531-L9573)

```diff
-       getFlagVariants() {
-         const VV = this._prop(kV),
-           XV = this._prop(sV);
-         if (!XV) return VV || {};
-         const PV = JI({}, VV || {}),
-           tV = Object.keys(XV);
-         for (let pV = 0; tV.length > pV; pV++) PV[tV[pV]] = XV[tV[pV]];
-         return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
-           enabledFlags: VV,
-           overriddenFlags: XV,
-           finalFlags: PV
-         }), this._override_warning = !0), PV
-       }
-       getFlagPayloads() {
-         const VV = this._prop(eV),
-           XV = this._prop(YV);
- ... (27 more removed lines; see GitHub link above)
+     }
+     class kC {
+       constructor() {
+         this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9575-L9578` → after: `L15211-L15220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15211-L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15211-L15220) · [Before (L9575-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9575-L9578)

```diff
-       _settleReloads(VV, XV) {
-         VV.forEach((VV => VV({
-           status: XV
-         }))), VV.clear()
+       onBeams(UU) {
+         var oU;
+         this.island = UU.baf2ColIsland, this.islandSite = (oU = UU.baf2ColSite) && 8 === oU.length ? {
+           spawnXZ: [oU[0], oU[1]],
+           coreXZ: [oU[2], oU[3]],
+           minXZ: [oU[4], oU[5]],
+           maxXZ: [oU[6], oU[7]]
+         } : null, this.views = UU.baf2ColList.map((UU => ({
+           entry: no(UU)
+         }))), this.beamsVersion++, this.emit()
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9580-L9581` → after: `L15222-L15223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15222-L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15222-L15223) · [Before (L9580-L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9580-L9581)

```diff
-       _clearDebouncer() {
-         clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
+       onStatus(UU) {
+         this.status = UU, this.emit()
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9583-L9586` → after: `L15225-L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15225-L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15225-L15226) · [Before (L9583-L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9583-L9586)

```diff
-       onReloading(VV) {
-         return this._reloadingHandlers.push(VV), () => {
-           this._reloadingHandlers = this._reloadingHandlers.filter((XV => XV !== VV))
-         }
+       onOpen(UU) {
+         this.openHeld = UU
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9588-L9589` → after: `L15228-L15229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15228-L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15228-L15229) · [Before (L9588-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9588-L9589)

```diff
-       ensureFlagsLoaded() {
-         this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
+       heldAtOpen() {
+         return this.openHeld
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9591-L9592` → after: `L15231-L15232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15231-L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15231-L15232) · [Before (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9591-L9592)

```diff
-       setAnonymousDistinctId(VV) {
-         this.$anon_distinct_id = VV
+       site() {
+         return this.islandSite
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9594-L9595` → after: `L15234-L15235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15234-L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15234-L15235) · [Before (L9594-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9594-L9595)

```diff
-       setReloadingPaused(VV) {
-         this._reloadingDisabled = VV
+       colliders() {
+         return this.views
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9597-L9598` → after: `L15237-L15238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15237-L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15237-L15238) · [Before (L9597-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9597-L9598)

```diff
-       resetFlagCallReported() {
-         this._remove(wV)
+       entries() {
+         return this.views.map((UU => UU.entry))
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9600` → after: `L15240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15240) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9600)

```diff
-       _callFlagsEndpoint(VV) {
+       entryAtRoot(UU) {
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9602-L9672` → after: `L15242-L15247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15242-L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15242-L15247) · [Before (L9602-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9602-L9672)

```diff
-         this._clearDebouncer();
-         const PV = this._client;
-         if (!PV || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
-         if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
-         const tV = {
-           token: PV.projectToken,
-           distinct_id: PV.distinctId,
-           groups: PV.groups,
-           $anon_distinct_id: this.$anon_distinct_id,
-           person_properties: sp(sp(sp({}, PV.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
-             $lib: PV.library.name,
-             $lib_version: PV.library.version
-           }),
-           group_properties: this._prop(LV),
-           timezone: vg()
-         };
- ... (55 more removed lines; see GitHub link above)
+         return null === (oU = this.views.find((oU => {
+           let {
+             entry: yU
+           } = oU;
+           return yU.focus[0] === UU[0] && yU.focus[1] === UU[1] + 1 && yU.focus[2] === UU[2]
+         }))) || void 0 === oU ? void 0 : oU.entry
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9674-L9675` → after: `L15249-L15250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15249-L15250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15249-L15250) · [Before (L9674-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9674-L9675)

```diff
-       _hasStatusZeroCircuitBreakerTripped() {
-         return Bg(this._consecutiveStatusZeroFailures, 3)
+       getStatus() {
+         return this.status
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9677-L9678` → after: `L15252-L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15252-L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15252-L15253) · [Before (L9677-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9677-L9678)

```diff
-       _trackStatusZeroReachability(VV) {
-         this._consecutiveStatusZeroFailures = Qg(VV, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
+       version() {
+         return this.beamsVersion
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9680-L9754` → after: `L15255-L15256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15255-L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15255-L15256) · [Before (L9680-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9680-L9754)

```diff
-       getFeatureFlag(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         var PV;
-         if (XV.fresh && !this._flagsLoadedFromRemote) return;
-         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + VV + Qb);
-         if (this._checkAndTriggerStaleRefresh()) return;
-         const tV = this.getFeatureFlagResult(VV, XV);
-         return null !== (PV = null == tV ? void 0 : tV.variant) && void 0 !== PV ? PV : null == tV ? void 0 : tV.enabled
-       }
-       getFeatureFlagDetails(VV) {
-         return this.getFlagsWithDetails()[VV]
-       }
-       getFeatureFlagPayload(VV) {
-         const XV = this.getFeatureFlagResult(VV, {
-           send_event: !1
-         });
- ... (59 more removed lines; see GitHub link above)
+       lookLine(UU, oU) {
+         return pM(this.entries(), UU, oU)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9756-L9761` → after: `L15258-L15262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15258-L15262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15258-L15262) · [Before (L9756-L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9756-L9761)

```diff
-       _captureFeatureFlagCalled(VV) {
-         try {
-           var XV;
-           null === (XV = this._client) || void 0 === XV || XV.capture("$feature_flag_called", VV)
-         } catch (VV) {
-           this._logger.error("Failed to capture feature flag call", VV)
+       lookSource() {
+         return {
+           handles: UU => Rq(UU) >= 0 || Dq(UU),
+           line: (UU, oU) => this.lookLine(UU, oU),
+           version: () => this.beamsVersion
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9764-L9811` → after: `L15265-L15268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15265-L15268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15265-L15268) · [Before (L9764-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9764-L9811)

```diff
-       getRemoteConfigPayload(VV, XV) {
-         this._getRemoteConfigPayload(VV, XV)
-       }
-       _getRemoteConfigPayload(VV, XV) {
-         var PV = this;
-         return GP((function*() {
-           const tV = PV._client;
-           if (!tV) return;
-           const pV = {
-               distinct_id: tV.distinctId,
-               token: tV.projectToken,
-               person_properties: {
-                 $lib: tV.library.name,
-                 $lib_version: tV.library.version
-               }
-             },
- ... (32 more removed lines; see GitHub link above)
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9813-L9814` → after: `L15270-L15271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15270-L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15270-L15271) · [Before (L9813-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9813-L9814)

```diff
-       addFeatureFlagsHandler(VV) {
-         this.featureFlagEventHandlers.push(VV)
+       dispose() {
+         this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9816-L9817` → after: `L15273-L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15273-L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15273-L15274) · [Before (L9816-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9816-L9817)

```diff
-       removeFeatureFlagsHandler(VV) {
-         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((XV => XV !== VV))
+       emit() {
+         for (const UU of this.listeners) UU()
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9819-L9820` → after: `L15276-L15294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15276-L15294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15276-L15294) · [Before (L9819-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9819-L9820)

```diff
-       receivedFeatureFlags(VV, XV, PV) {
-         this._receivedFeatureFlags(VV, XV, PV)
+     }
+     const MC = {
+       positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((UU => … [truncated]
+       indices: [0, 4, 8, 12, 16, 20].flatMap((UU => [UU, UU + 1, UU + 2, UU, UU + 2, UU + 3]))
+     };
+ 
+     function ZC(UU, oU, yU, qU, RU, DU, VU) {
+       let kU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
+       const MU = Math.cos(kU),
+         ZU = Math.sin(kU),
+         nU = UU.positions.length / 3,
+         {
+           positions: TU,
+           indices: hU
+         } = MC;
+       for (let PU = 0; PU < TU.length; PU += 3) {
+ ... (3 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9822-L9924` → after: `L15296-L15307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15296-L15307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15296-L15307) · [Before (L9822-L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9822-L9924)

```diff
-       _receivedFeatureFlags(VV, XV, PV) {
-         if (!this._client) return;
-         this._hasLoadedFlags = !0;
-         const tV = function(VV) {
-           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-             PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-             tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
-             pV = arguments.length > 4 ? arguments[4] : void 0,
-             fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Db;
-           const IV = ((VV, XV) => {
-               const PV = VV.flags;
-               if (PV) {
-                 const XV = Object.fromEntries(Object.keys(PV).map((VV => {
-                     var XV;
-                     return [VV, null !== (XV = PV[VV].variant) && void 0 !== XV ? XV : PV[VV].enabled]
-                   }))),
- ... (87 more removed lines; see GitHub link above)
+       for (const PU of hU) UU.indices.push(nU + PU)
+     }
+ 
+     function nC(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return oU < 1 ? {
+         rgb: UU,
+         alpha: oU
+       } : {
+         rgb: UU,
+         alpha: 1,
+         opaque: !0
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9926-L9927` → after: `L15309-L15312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15309-L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15309-L15312) · [Before (L9926-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9926-L9927)

```diff
-       overrideFeatureFlags(VV) {
-         this._overrideFeatureFlags(VV)
+     }
+     class TC {
+       constructor(UU, oU) {
+         this.style = UU, this.perSource = oU, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9929-L9958` → after: `L15314-L15315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15314-L15315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15314-L15315) · [Before (L9929-L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9929-L9958)

```diff
-       _overrideFeatureFlags(VV) {
-         if (this._client) {
-           if (!1 === VV) return this._remove([sV, YV]), this._fireFeatureFlagsCallbacks(), void Bb.info("All overrides cleared");
-           if (sP(VV)) return this._set({
-             [sV]: Gb(VV)
-           }), this._fireFeatureFlagsCallbacks(), void Bb.info("Flag overrides set", {
-             flags: VV
-           });
-           if (VV && "object" == typeof VV && ("flags" in VV || "payloads" in VV)) {
-             var XV;
-             const PV = VV;
-             this._override_warning = Boolean(null !== (XV = PV.suppressWarning) && void 0 !== XV && XV);
-             const tV = {},
-               pV = PV.flags,
-               fV = PV.payloads;
-             return pV && (tV[sV] = sP(pV) ? Gb(pV) : pV), fV && (tV[YV] = fV), Object.keys(tV).length && this._set(tV), !1 === pV && !1 === fV ? this._remove([sV, YV]) : !1 === pV ? this._remove(sV) : !1 === fV && this._remove(YV), this._fireFeatureFlagsCallbacks(), !1 === pV ? B … [truncated]
- ... (14 more removed lines; see GitHub link above)
+       setSources(UU) {
+         this.sources = UU, 0 === UU.length && (this.budget = 0)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9960-L9969` → after: `L15317-L15325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15317-L15325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15317-L15325) · [Before (L9960-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9960-L9969)

```diff
-       onFeatureFlags(VV) {
-         if (this.addFeatureFlagsHandler(VV), this._hasLoadedFlags) {
-           const {
-             flags: XV,
-             flagVariants: PV
-           } = this._prepareFeatureFlagsForCallbacks();
-           try {
-             VV(XV, PV)
-           } catch (VV) {
-             this._logger.error("Error while running feature flags callback", VV)
+       NT(UU, oU, yU) {
+         const qU = this.sources.length;
+         if (0 !== qU) {
+           var RU, DU;
+           this.budget = Math.min(this.budget + (RU = qU, DU = this.perSource, Math.min(RU * DU, YM) * oU), 2);
+           for (let oU = 0; oU < qU && this.budget >= 1; oU++) {
+             const oU = this.sources[this.cursor % qU];
+             this.cursor = (this.cursor + 1) % qU;
+             if (!(Math.max(Math.abs(oU.x - yU[0]), Math.abs(oU.y - yU[1]), Math.abs(oU.z - yU[2])) > 32)) return this.puff(UU, oU), void this.budget--
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9974` → after: `L15329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15329) · [Before (L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9974)

```diff
-       updateEarlyAccessFeatureEnrollment(VV, XV, PV) {
+       dispose() {
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9976-L10003` → after: `L15331-L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15331-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15331-L15355) · [Before (L9976-L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9976-L10003)

```diff
-         const pV = (this._prop("$early_access_features") || []).find((XV => XV.flagKey === VV)),
-           fV = {
-             [`$feature_enrollment/${VV}`]: XV
-           },
-           IV = {
-             $feature_flag: VV,
-             $feature_enrollment: XV,
-             $set: fV
-           };
-         pV && (IV.$early_access_feature_name = pV.name), PV && (IV.$feature_enrollment_stage = PV);
-         const gV = sp(sp({}, this.getFlagVariants()), {}, {
-           [VV]: XV
-         });
-         null === (tV = this._crossTabPersistence) || void 0 === tV || tV.markCrossTabFeatureFlagChanges({
-           $active_feature_flags: [VV],
-           $enabled_feature_flags: [VV],
- ... (12 more removed lines; see GitHub link above)
+         null === (UU = this.particles) || void 0 === UU || UU.dispose(), this.particles = null, this.sources = []
+       }
+       puff(UU, oU) {
+         let {
+           x: yU,
+           y: qU,
+           z: RU,
+           h: DU,
+           faces: VU
+         } = oU;
+         const kU = function(UU, oU, yU, qU, RU) {
+             const [DU, VU, kU] = RU[Math.floor(Math.random() * RU.length)], MU = .04, ZU = (UU, oU, yU) => UU > 0 ? oU + yU + MU : UU < 0 ? oU - MU : oU + .1, nU = (UU, oU, yU) => UU > 0 ? oU + yU + MU : UU < 0 ? oU - MU : oU + yU - .1, TU = [ZU(DU, UU, 1), ZU(VU, oU, qU), ZU(kU, … [truncated]
+             return {
+               pos: [(TU[0] + hU[0]) / 2, (TU[1] + hU[1]) / 2, (TU[2] + hU[2]) / 2],
+               half: [(hU[0] - TU[0]) / 2, (hU[1] - TU[1]) / 2, (hU[2] - TU[2]) / 2],
+               out: [DU, VU, kU]
+ ... (9 more added lines; see GitHub link above)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10005-L10009` → after: `L15357-L15367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15357-L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15357-L15367) · [Before (L10005-L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10005-L10009)

```diff
-       getEarlyAccessFeatures(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           PV = arguments.length > 2 ? arguments[2] : void 0;
-         const tV = this._prop(IV);
-         !tV || XV ? this._getEarlyAccessFeatures(VV, PV) : VV(tV)
+     }
+     const hC = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0]
+     ];
+     class PC {
+       constructor() {
+         this.green = new TC(AM.green, JM), this.pink = new TC(AM.pink, GM), this.colliders = [], this.lastMs = 0
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10011-L10026` → after: `L15369-L15390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15369-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15369-L15390) · [Before (L10011-L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10011-L10026)

```diff
-       _getEarlyAccessFeatures(VV, XV) {
-         var PV = this;
-         return GP((function*() {
-           const tV = PV._client;
-           if (!tV) return;
-           const pV = XV ? `&${XV.map((VV=>`stage=${VV}`)).join("&")}` : "";
-           let fV;
-           try {
-             const VV = yield tV.sendRequest(`/api/early_access_features/?token=${tV.projectToken}${pV}`, {
-               target: "api",
-               method: "GET",
-               sentAt: "query"
-             });
-             if (!VV.json) return;
-             fV = VV.json.earlyAccessFeatures, PV._set({
-               [IV]: fV
+       setSources(UU) {
+         this.colliders = UU;
+         const oU = [],
+           yU = [];
+         for (const qU of UU) {
+           const [UU, RU, DU] = qU.focus;
+           oU.push({
+             x: UU,
+             y: RU - 1,
+             z: DU,
+             h: 2,
+             faces: hC
+           });
+           for (let oU = 0; oU < 4; oU++) {
+             if (!qU.live[oU]) continue;
+             const [UU, RU, DU] = Mq(qU.focus, oU, iy.LASER_D), [VU, , kU] = kq[oU], MU = hC.filter((UU => UU[0] !== VU || UU[2] !== kU || 0 !== UU[1]));
+ ... (6 more added lines; see GitHub link above)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10046-L10060` → after: `L15396-L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15396-L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15396-L15401) · [Before (L10046-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10046-L10060)

```diff
-       _fireFeatureFlagsCallbacks(VV) {
-         this._rebuildEventProperties();
-         const {
-           flags: XV,
-           flagVariants: PV
-         } = this._prepareFeatureFlagsForCallbacks();
-         this.featureFlagEventHandlers.forEach((tV => {
-           try {
-             tV(XV, PV, {
-               errorsLoading: VV
-             })
-           } catch (VV) {
-             this._logger.error("Error while running feature flags callback", VV)
-           }
-         }))
+       onAfterRender(UU) {
+         const oU = performance.now(),
+           yU = 0 === this.lastMs ? 0 : Math.min(oU - this.lastMs, 250) / 1e3;
+         if (this.lastMs = oU, 0 === this.colliders.length || !UU.particlesEnabled()) return;
+         const qU = UU.getCameraPosition();
+         this.green.NT(UU, yU, qU), this.pink.NT(UU, yU, qU)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10062-L10106` → after: `L15403-L15420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15403-L15420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15403-L15420) · [Before (L10062-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10062-L10106)

```diff
-       setPersonPropertiesForFlags(VV) {
-         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._setPersonPropertiesForFlags(VV, XV)
-       }
-       _setPersonPropertiesForFlags(VV) {
-         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const PV = this._prop("$stored_person_properties") || {},
-           tV = (null == VV ? void 0 : VV.$set) || ((null == VV ? void 0 : VV.$set_once) ? {} : VV),
-           pV = null == VV ? void 0 : VV.$set_once,
-           fV = {};
-         if (pV)
-           for (const IV in pV)({}).hasOwnProperty.call(pV, IV) && (IV in PV || (fV[IV] = pV[IV]));
-         this._set({
-           [TV]: sp(sp(sp({}, PV), fV), tV)
-         }), XV && this.reloadFeatureFlags()
-       }
- ... (29 more removed lines; see GitHub link above)
+       dispose() {
+         this.green.dispose(), this.pink.dispose(), this.colliders = []
+       }
+     }
+     const pC = 1.04,
+       mC = nC([1, 120 / 255, 220 / 255]),
+       CC = nC([1, .25, .25], .35);
+     class wC {
+       constructor(UU) {
+         this.store = UU, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new PC
+       }
+       onAfterRender(UU) {
+         this.store.version() !== this.builtVersion && this.rebuild(UU);
+         const oU = performance.now();
+         for (const yU of this.beams) {
+           const qU = 1 + .35 * Math.sin(oU / 700 * Math.PI * 2 + yU.phase);
+ ... (2 more added lines; see GitHub link above)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10108` → after: `L15422-L15423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15422-L15423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15422-L15423) · [Before (L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10108)

```diff
-         } else this._remove(LV)
+         }
+         this.glow.onAfterRender(UU)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10110-L10111` → after: `L15425-L15426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15425-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15425-L15426) · [Before (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10110-L10111)

```diff
-       reset() {
-         this._requestGeneration++, this._settleReloads(this._pendingReloads, "iV"), this._settleReloads(this._activeReloads, "iV"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
+       dispose(UU) {
+         this.clear(UU), this.glow.dispose(), this.builtVersion = -1
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10113-L10118` → after: `L15428-L15453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15428-L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15428-L15453) · [Before (L10113-L10118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10113-L10118)

```diff
-     };
-     const Rb = hI("[FeatureFlags]");
-     var Mb = class {
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(VV, XV)
+       rebuild(UU) {
+         this.clear(UU), this.builtVersion = this.store.version();
+         const oU = [];
+         for (const {
+             entry: yU
+           }
+           of this.store.colliders()) yU.on && yU.live.some(Boolean) && (this.addBeams(UU, yU), oU.push(yU)), yU.blockers.length > 0 && this.addMarkers(UU, yU);
+         this.glow.setSources(oU)
+       }
+       addBeams(UU, oU) {
+         const [yU, qU, RU] = oU.focus, DU = OM - .25, VU = (.25 + OM) / 2;
+         for (let kU = 0; kU < 4; kU++) {
+           if (!oU.live[kU]) continue;
+           const [MU, , ZU] = kq[kU], nU = 0 !== MU, TU = {
+             positions: [],
+             indices: []
+ ... (10 more added lines; see GitHub link above)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10120-L10141` → after: `L15455-L15462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15455-L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15455-L15462) · [Before (L10120-L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10120-L10141)

```diff
-       update(VV, XV) {
-         this._snapshot = ((VV, XV) => {
-           var PV, tV, pV, fV, IV, SV, gV, jV;
-           return {
-             bootstrap: {
-               featureFlags: null !== (PV = null === (tV = VV.bootstrap) || void 0 === tV ? void 0 : tV.featureFlags) && void 0 !== PV ? PV : void 0,
-               featureFlagPayloads: null !== (pV = null === (fV = VV.bootstrap) || void 0 === fV ? void 0 : fV.featureFlagPayloads) && void 0 !== pV ? pV : void 0
-             },
-             remoteRequestsDisabled: XV,
-             featureFlagsDisabled: !!VV.advanced_disable_feature_flags,
-             onlyEvaluateSurveyFeatureFlags: !!VV.advanced_only_evaluate_survey_feature_flags,
-             deduplicateCallsPerSession: !!VV.advanced_feature_flags_dedup_per_session,
-             cacheTtlMs: VV.feature_flag_cache_ttl_ms,
-             refreshIntervalMs: null !== (IV = VV.remote_config_refresh_interval_ms) && void 0 !== IV ? IV : 3e5,
-             idleRefreshBackoff: lP(VV.remote_config_refresh_interval_ms),
-             requestTimeoutMs: VV.feature_flag_request_timeout_ms,
- ... (6 more removed lines; see GitHub link above)
+       addMarkers(UU, oU) {
+         const yU = oU.blockers[0],
+           qU = {
+             positions: [],
+             indices: []
+           };
+         for (const [RU, DU, VU] of oU.blockers) ZC(qU, RU - yU[0] + .5, DU - yU[1] + .5, VU - yU[2] + .5, pC, pC, pC);
+         this.meshes.push(UU.createGameMesh(qU, CC, yU))
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10143-L10144` → after: `L15464-L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15464-L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15464-L15466) · [Before (L10143-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10143-L10144)

```diff
-       get() {
-         return this._snapshot
+       clear(UU) {
+         for (const oU of this.meshes) UU.disposeGameMesh(oU);
+         this.meshes = [], this.beams = []
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10146-L10169` → after: `L15468-L15473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15468-L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15468-L15473) · [Before (L10146-L10169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10146-L10169)

```diff
-     };
-     const Ab = VV => vP(VV) && ("RangeError" === VV.name && 0 === VV.message.indexOf("Maximum call stack size exceeded") || "InternalError" === VV.name && "too much recursion" === VV.message),
-       yb = hI("[Error tracking]"),
-       xb = "webkit-masked-url:",
-       Hb = [{
-         value: "isolatedAPI.contexts.topHostname",
-         exact: !1
-       }, {
-         value: "No response from target",
-         exact: !0
-       }],
-       mb = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", xb],
-       Vk = ["__firefox__", "__gCrWeb"],
-       Xk = "Refusing to render web experiment since the viewer is a likely bot",
-       Pk = {
-         icontains: (VV, XV) => XV.toLowerCase().indexOf(VV.toLowerCase()) > -1,
- ... (8 more removed lines; see GitHub link above)
+     }
+     const KC = [.56, .83, 1],
+       FC = [1, .73, .08],
+       eC = [1, .25, .25],
+       lC = [.85, .85, .85],
+       sC = [.3, .45, .6];
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10171-L10233` → after: `L15475-L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15475-L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15475-L15513) · [Before (L10171-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10171-L10233)

```diff
-     function fk(VV, XV) {
-       var PV, tV, pV, fV, IV, SV, gV;
-       const jV = null !== (PV = null == VV ? void 0 : VV.flushIntervalMs) && void 0 !== PV ? PV : 3e3,
-         ZV = null !== (tV = null == VV ? void 0 : VV.maxBufferSize) && void 0 !== tV ? tV : 100,
-         cV = (null == XV ? void 0 : XV.consoleCapture) ? void 0 : null !== (pV = null == VV ? void 0 : VV.maxLogsPerInterval) && void 0 !== pV ? pV : 1e3,
-         bV = lP(cV) ? Math.max(ZV, 2048) : Math.max(ZV, cV),
-         kV = sp(sp({}, function() {
-           let VV = "",
-             XV = "";
-           try {
-             var PV;
-             const tV = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
-               pV = null == tV || null === (PV = tV.navigator) || void 0 === PV ? void 0 : PV.userAgent;
-             pV && ([VV, XV] = xt(pV))
-           } catch (VV) {}
-           return function(VV, XV) {
- ... (47 more removed lines; see GitHub link above)
+     function rC(UU, oU, yU, qU) {
+       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
+         DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
+       const VU = RU / 2,
+         kU = RU + DU;
+       for (const MU of [-VU, VU])
+         for (const RU of [-VU, VU]) ZC(UU, oU, yU + MU, qU + RU, kU, DU, DU), ZC(UU, oU + MU, yU, qU + RU, DU, kU, DU), ZC(UU, oU + MU, yU + RU, qU, DU, DU, kU)
+     }
+ 
+     function aC(UU) {
+       return oU => UU.isBlockInLoadedChunk(oU[0], oU[1], oU[2]) && 0 === UU.getBlockId(oU[0], oU[1], oU[2])
+     }
+ 
+     function OC(UU) {
+       return UU.map((UU => {
+         let {
+ ... (23 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10235` → after: `L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15515) · [Before (L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10235)

```diff
-       constructor(VV, XV) {
+       onAfterRender(UU, oU, yU) {
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10237-L10240` → after: `L15517-L15526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15517-L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15517-L15526) · [Before (L10237-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10237-L10240)

```diff
-         this._configSource = VV, this._getSdkContext = XV, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = hI("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
-           var VV, XV;
-           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (VV = this._core) || void 0 === VV || VV.onReconnect(), null === (XV = this._consoleCore) || void 0 === XV || XV.onReconnect())
-         }, this._isLogsEnabled = !!(null === (PV = VV.get()) || void 0 === PV ? void 0 : PV.captureConsoleLogs)
+         const RU = null === (qU = UU.PDU(oU)) || void 0 === qU ? void 0 : qU.name;
+         if (RU !== Uq && RU !== fy) return void("" !== this.shownKey && this.show(UU, "", []));
+         const DU = performance.now();
+         if (DU - this.lastCheckMs >= 200 && (this.lastCheckMs = DU, RU === Uq ? this.check(UU, yU) : this.preview(UU, yU)), this.pulses.length > 0) {
+           const oU = 1 + .12 * Math.sin(DU / 1e3 * 1.25 * Math.PI * 2),
+             yU = [oU, oU, oU];
+           for (const qU of this.pulses) UU.setGameMesh(qU, {
+             scale: yU
+           })
+         }
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10242-L10243` → after: `L15528-L15529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15528-L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15528-L15529) · [Before (L10242-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10242-L10243)

```diff
-       get _isRequestReady() {
-         return !0
+       dispose(UU) {
+         this.clear(UU), this.shownKey = ""
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10245-L10251` → after: `L15531-L15535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15531-L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15531-L15535) · [Before (L10245-L10251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10245-L10251)

```diff
-       _getConsoleLoader() {}
-       _listenForReconnect() {
-         if (!this._listeningForReconnect) {
-           try {
-             this._window = typeof window > "u" ? void 0 : window
-           } catch (tV) {
-             this._window = void 0
+       check(UU, oU) {
+         const yU = aC(UU),
+           qU = [];
+         for (const {
+             entry: DU
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10253` → after: `L15537-L15538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15537-L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15537-L15538) · [Before (L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10253)

```diff
-           this._window && (HI(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
+           of this.store.colliders()) {
+           DU.focus.every(((UU, yU) => Math.abs(UU + .5 - oU[yU]) <= iy.GHOST_REACH)) && qU.push(aM(DU, yU))
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10255-L10297` → after: `L15540-L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15540-L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15540-L15567) · [Before (L10255-L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10255-L10297)

```diff
-       }
-       _buildCore(VV, XV, PV, tV) {
-         this._listenForReconnect();
-         const pV = fk(this._configSource.get(), PV);
-         return [new zI(this._createHost(VV, XV), pV, this._coreLogger, (() => this._getSdkContext()), (VV => VV()), void 0, tV), pV]
-       }
-       _getCore() {
-         const VV = this._configSource.get();
-         var XV;
-         return this._core && this._resolvedFrom === VV || (null === (XV = this._core) || void 0 === XV || XV.reset(), this._resolvedFrom = VV, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (VV => {
-           this._queue = VV
-         }))), this._core
-       }
-       _getConsoleCore() {
-         const VV = this._configSource.get();
-         var XV;
- ... (27 more removed lines; see GitHub link above)
+         const RU = OC(qU);
+         RU !== this.shownKey && this.show(UU, RU, qU)
+       }
+       preview(UU, oU) {
+         const yU = UU.getTargetedBlock(),
+           qU = yU ? [yU.OC[0], yU.OC[1], yU.OC[2]] : null,
+           RU = null !== qU && qU.every(((UU, yU) => Math.abs(UU + .5 - oU[yU]) <= 8)),
+           DU = this.store.site(),
+           VU = RU && DU ? function(UU, oU, yU) {
+             const qU = Vq(UU);
+             if (!qU.every(oU)) return null;
+             const RU = Tq(UU, yU);
+             return {
+               column: qU,
+               spots: aM({
+                 focus: qU[1],
+ ... (12 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10299-L10308` → after: `L15569-L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15569-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15569-L15592) · [Before (L10299-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10299-L10308)

```diff
-         if (this._disposed) return;
-         const tV = VV.ok ? null === (XV = VV.config.logs) || void 0 === XV ? void 0 : XV.captureConsoleLogs : void 0;
-         KP(tV) ? this._stopRecorderStartedByPersistedHint() : (null === (PV = this._client) || void 0 === PV || PV.kv.set(this._configSource.captureHintKey, !!tV), tV ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRe … [truncated]
-       }
-       reset() {
-         var VV, XV, PV, tV;
-         this._stopConsoleRecorder(), null === (VV = this._core) || void 0 === VV || VV.clearQueue(), this._queue = [], null === (XV = this._core) || void 0 === XV || XV.reset(), null === (PV = this._consoleCore) || void 0 === PV || PV.clearQueue(), this._consoleQueue = [], null = … [truncated]
-       }
-       captureLog(VV) {
-         !this._disposed && this._client && this._getCore().captureLog(VV)
+         MU !== this.shownKey && this.show(UU, MU, kU, null !== (ZU = null === VU || void 0 === VU ? void 0 : VU.column) && void 0 !== ZU ? ZU : [], null === (nU = null === VU || void 0 === VU ? void 0 : VU.fits) || void 0 === nU || nU)
+       }
+       show(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
+           RU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         this.clear(UU), this.shownKey = oU, qU.length > 0 && this.meshes.push(JC(UU, qU, nC(RU ? lC : eC)));
+         for (const {
+             free: DU,
+             blocked: VU,
+             gaps: kU,
+             supports: MU
+           }
+           of yU) {
+           for (const [oU, yU, qU] of DU) {
+             const RU = {
+               positions: [],
+ ... (8 more added lines; see GitHub link above)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10310-L10311` → after: `L15594-L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15594-L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15594-L15596) · [Before (L10310-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10310-L10311)

```diff
-       captureConsoleLog(VV) {
-         !this._disposed && this._client && this._getConsoleCore().captureLog(VV)
+       clear(UU) {
+         for (const oU of this.meshes) UU.disposeGameMesh(oU);
+         this.meshes = [], this.pulses = []
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10313-L10317` → after: `L15598-L15601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15598-L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15598-L15601) · [Before (L10313-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10313-L10317)

```diff
-       captureBufferedConsoleLog(VV, XV, PV) {
-         !this._disposed && this._client && this._getConsoleCore().captureLog(VV, {
-           context: XV,
-           occurredAtMs: PV
-         })
+     }
+     class YC {
+       constructor() {
+         this.stored = new Map, this.AZ = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10319-L10350` → after: `L15603-L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15603-L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15603-L15654) · [Before (L10319-L10350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10319-L10350)

```diff
-       _onOptOut() {
-         var VV;
-         this._stopConsoleRecorder(), null === (VV = this._consoleCore) || void 0 === VV || VV.clearQueue(), this._consoleQueue = []
-       }
-       _stopRecorderStartedByPersistedHint() {
-         this._isLogsEnabled || this._stopConsoleRecorder()
-       }
-       _startConsoleRecorder() {
-         var VV, XV = this;
-         if (this._isRecordingConsole || !(null === (VV = this._window) || void 0 === VV ? void 0 : VV.console)) return;
-         const PV = fk(this._configSource.get()).maxBufferSize;
-         let tV = !0;
-         this._consoleRecorderUnpatchers.push((() => {
-           tV = !1
-         }));
-         for (const pV of Ik) {
- ... (16 more removed lines; see GitHub link above)
+       apply(UU) {
+         if (!UU.baf2TermOpen) return !1;
+         UU.baf2TermReset && (this.stored.clear(), this.pending = []);
+         for (const [oU, yU] of UU.baf2TermItems) yU > 0 ? this.stored.set(oU, yU) : this.stored.delete(oU);
+         if (UU.baf2TermHeld && (this.AZ = new Map(UU.baf2TermHeld)), this.pending = this.pending.filter((oU => oU.seq > UU.baf2TermAcked)), this.silos = UU.baf2TermSilos, this.readOnly = UU.baf2TermReadOnly, this.pocket = !0 === UU.baf2TermPocket, UU.baf2TermReset) this.resort();
+         else {
+           const UU = new Set(this.order);
+           for (const oU of this.stored.keys()) UU.has(oU) || this.order.push(oU)
+         }
+         return this.changed(), !0
+       }
+       resort() {
+         this.order = [...this.stored.keys()].sort(((UU, oU) => this.amount(oU) - this.amount(UU) || UU.localeCompare(oU))), this.changed()
+       }
+       take(UU, oU) {
+         const yU = ko(UU, this.amount(oU));
+ ... (36 more added lines; see GitHub link above)
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10356` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15657) · [Before (L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10356)

```diff
-       _recordConsoleEntry(VV, XV, PV) {
+       amount(UU) {
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10358-L10373` → after: `L15659-L15661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15659-L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15659-L15661) · [Before (L10358-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10358-L10373)

```diff
-         if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== XV.length)
-           if (null === (tV = this._client) || void 0 === tV ? void 0 : tV.canCapture) {
-             if (PV > this._consoleBuffer.length) {
-               this._isRecordingConsoleEntry = !0;
-               try {
-                 this._consoleBuffer.push({
-                   level: VV,
-                   args: XV,
-                   occurredAtMs: Date.now(),
-                   context: this._getSdkContext()
-                 })
-               } finally {
-                 this._isRecordingConsoleEntry = !1
-               }
-             }
-           } else this._stopConsoleRecorder()
+         let yU = null !== (oU = this.stored.get(UU)) && void 0 !== oU ? oU : 0;
+         for (const qU of this.pending) qU.item === UU && (yU += qU.put ? qU.amount : -qU.amount);
+         return Math.max(0, yU)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10375-L10384` → after: `L15663-L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15663-L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15663-L15667) · [Before (L10375-L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10375-L10384)

```diff
-       _stopConsoleRecorder() {
-         if (this._consoleBuffer = [], this._isRecordingConsole) {
-           this._isRecordingConsole = !1, this._consoleRecorderTimeout && (clearTimeout(this._consoleRecorderTimeout), this._consoleRecorderTimeout = void 0);
-           for (const VV of this._consoleRecorderUnpatchers) VV();
-           this._consoleRecorderUnpatchers = []
-         }
-       }
-       _takeConsoleBuffer() {
-         const VV = this._consoleBuffer;
-         return this._stopConsoleRecorder(), VV
+       heldAmount(UU) {
+         var oU;
+         let yU = null !== (oU = this.AZ.get(UU)) && void 0 !== oU ? oU : 0;
+         for (const qU of this.pending) qU.put && qU.item === UU && (yU -= qU.amount);
+         return Math.max(0, yU)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10386-L10418` → after: `L15669-L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15669-L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15669-L15671) · [Before (L10386-L10418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10386-L10418)

```diff
-       get logger() {
-         return this._capture_logger || (this._capture_logger = {
-           trace: (VV, XV) => this.captureLog({
-             body: VV,
-             level: "trace",
-             attributes: XV
-           }),
-           debug: (VV, XV) => this.captureLog({
-             body: VV,
-             level: "debug",
-             attributes: XV
-           }),
-           info: (VV, XV) => this.captureLog({
-             body: VV,
-             level: "info",
-             attributes: XV
- ... (17 more removed lines; see GitHub link above)
+       heldItems() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return this.order.filter((oU => oU === UU || this.heldAmount(oU) > 0))
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10420-L10421` → after: `L15673-L15674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15673-L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15673-L15674) · [Before (L10420-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10420-L10421)

```diff
-       flushLogs(VV) {
-         this._client && (VV ? this._flushViaTransport(VV) : (this._core && this._core.flush().catch((VV => this._logFlushError(VV))), this._consoleCore && this._consoleCore.flush().catch((VV => this._logFlushError(VV)))))
+       items() {
+         return this.order.filter((UU => this.amount(UU) > 0))
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10423-L10452` → after: `L15676-L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15676-L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15676-L15677) · [Before (L10423-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10423-L10452)

```diff
-       flush() {
-         var VV = this;
-         return GP((function*() {
-           var XV, PV;
-           const tV = null === (XV = VV._core) || void 0 === XV ? void 0 : XV.flush().catch((XV => VV._logFlushError(XV))),
-             pV = null === (PV = VV._consoleCore) || void 0 === PV ? void 0 : PV.flush().catch((XV => VV._logFlushError(XV)));
-           yield tV, yield pV
-         }))()
-       }
-       _logFlushError(VV) {
-         ck(VV) || this._logger.error("PostHog logs flush failed:", VV)
-       }
-       loadIfEnabled() {
-         if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
-         const VV = this._getConsoleLoader();
-         if (VV) {
- ... (14 more removed lines; see GitHub link above)
+       recent() {
+         return this.recents.filter((UU => this.amount(UU) > 0))
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10454-L10470` → after: `L15679-L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15679-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15679-L15680) · [Before (L10454-L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10454-L10470)

```diff
-       _createHost(VV, XV) {
-         const PV = this._client;
-         return {
-           get isDisabled() {
-             return !1
-           },
-           get optedOut() {
-             return !PV.canCapture
-           },
-           getPersistedProperty: XV => XV === gP.LogsQueue ? VV() : void 0,
-           setPersistedProperty(VV, PV) {
-             VV === gP.LogsQueue && XV(null != PV ? PV : [])
-           },
-           _sendLogsBatch: VV => this._sendLogsBatch(VV),
-           getLibraryId: () => PV.library.name,
-           getLibraryVersion: () => PV.library.version
- ... (1 more removed lines; see GitHub link above)
+       siloCount() {
+         return this.silos
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10472-L10520` → after: `L15682-L15683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15682-L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15682-L15683) · [Before (L10472-L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10472-L10520)

```diff
-       _sendLogsBatch(VV) {
-         return new Promise((XV => {
-           if (Bg(this._consecutiveStatusZeroFailures, 3)) return void XV({
-             kind: "fatal",
-             error: Zk(void 0, "logs endpoint is unreachable, dropping batch")
-           });
-           let PV = !1;
-           const tV = VV => {
-               PV || (PV = !0, clearTimeout(pV), XV(VV))
-             },
-             pV = setTimeout((() => {
-               this._logger.warn("Logs request timed out before receiving a response"), tV({
-                 kind: "retry-later",
-                 error: Zk(void 0, "logs request timed out")
-               })
-             }), 9e4),
- ... (33 more removed lines; see GitHub link above)
+       isReadOnly() {
+         return this.readOnly
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10522-L10523` → after: `L15685-L15686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15685-L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15685-L15686) · [Before (L10522-L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10522-L10523)

```diff
-       _trackEndpointReachability(VV, XV) {
-         (0 !== VV || XV) && (this._consecutiveStatusZeroFailures = Qg(VV, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. S … [truncated]
+       isPocket() {
+         return this.pocket
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10525-L10530` → after: `L15688-L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15688-L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15688-L15691) · [Before (L10525-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10525-L10530)

```diff
-       _flushViaTransport(VV) {
-         this._queue.length > 0 && this._drainQueueViaTransport(VV, this._queue, this._resolvedConfig, this._client.library.name, (VV => {
-           this._queue = VV
-         })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(VV, this._consoleQueue, this._consoleResolvedConfig, gk, (VV => {
-           this._consoleQueue = VV
-         }))
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10532-L10546` → after: `L15693-L15695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15693-L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15693-L15695) · [Before (L10532-L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10532-L10546)

```diff
-       _drainQueueViaTransport(VV, XV, PV, tV, pV) {
-         if (0 === XV.length) return;
-         const fV = XV.map((VV => VV.record));
-         pV([]);
-         const IV = WI(fV, rI(PV, this._client.library.name, this._client.library.version), tV, this._client.library.version);
-         this._client.sendRequest("/i/v1/logs", {
-           method: "POST",
-           query: {
-             token: this._client.projectToken
-           },
-           body: IV,
-           compression: "best-available",
-           transport: VV,
-           timeoutMs: 6e4
-         }).catch((VV => this._logFlushError(VV)))
+       changed() {
+         this.version++;
+         for (const UU of this.listeners) UU()
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10548-L10550` → after: `L15697-L15701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15697-L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15697-L15701) · [Before (L10548-L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10548-L10550)

```diff
-     };
-     const kk = hI("[NetworkMetrics]"),
-       Lk = () => {
+     }
+     var QC = yU(41357);
+     const AC = {
+       isBlock: UU => void 0 !== GU.i[UU],
+       harvestType: UU => {
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10552` → after: `L15703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15703) · [Before (L10552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10552)

```diff
-         return (null == yX || null === (VV = yX.performance) || void 0 === VV ? void 0 : VV.now) ? yX.performance.now() : Date.now()
+         return null === (oU = GU.i[UU]) || void 0 === oU ? void 0 : oU.harvestType
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10554-L10556` → after: `L15705-L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15705-L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15705-L15707) · [Before (L10554-L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10554-L10556)

```diff
-       Tk = {
-         "http:": 80,
-         "https:": 443
+       harvestLevel: UU => {
+         var oU;
+         return null === (oU = GU.i[UU]) || void 0 === oU ? void 0 : oU.harvestLevel
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10558-L10559` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15709) · [Before (L10558-L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10558-L10559)

```diff
-       wk = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
-       nk = (VV, XV) => {
+       dropsNothing: UU => {
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10561-L10565` → after: `L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15711) · [Before (L10561-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10561-L10565)

```diff
-         const tV = String(XV);
-         return {
-           method: String(VV).toUpperCase(),
-           url: (null === (PV = hg(tV)) || void 0 === PV ? void 0 : PV.href) || tV
-         }
+         return null === (null === (oU = GU.i[UU]) || void 0 === oU ? void 0 : oU.drops)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10567-L10613` → after: `L15713-L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15713-L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15713-L15715) · [Before (L10567-L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10567-L10613)

```diff
-       ek = function(VV, XV, PV, tV, pV, fV) {
-         let IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         try {
-           var SV, gV;
-           const jV = pV();
-           if (!jV) return;
-           const ZV = PV || void 0,
-             cV = Lk() - tV,
-             bV = hg(XV.url);
-           if (bV && "http:" !== bV.protocol && "https:" !== bV.protocol) return;
-           const kV = {
-               url: (null == bV ? void 0 : bV.href) || XV.url,
-               method: XV.method
-             },
-             LV = YP(jV.name) ? jV.name(kV) : EP(jV.name) ? jV.name : "http.client.request.duration";
-           if (!LV) return;
- ... (31 more removed lines; see GitHub link above)
+       displayName: UU => {
+         var oU;
+         return null === (oU = GV.p[UU]) || void 0 === oU ? void 0 : oU.displayName
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10615-L10631` → after: `L15717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15717) · [Before (L10615-L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10615-L10631)

```diff
-       sk = () => {},
-       Yk = (VV, XV) => YP(null == yX ? void 0 : yX.fetch) ? fb(yX, "fetch", (PV => function() {
-         for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
-         const IV = Lk(),
-           SV = PV.apply(this, pV);
-         if (!XV()) return SV;
-         try {
-           var gV, jV, ZV;
-           const [PV, tV] = pV, fV = nk(null !== (gV = null !== (jV = null == tV ? void 0 : tV.method) && void 0 !== jV ? jV : null == PV ? void 0 : PV.method) && void 0 !== gV ? gV : "GET", null !== (ZV = null == PV ? void 0 : PV.url) && void 0 !== ZV ? ZV : PV);
-           return SV.then((PV => (ek(VV, fV, null == PV ? void 0 : PV.status, IV, XV, void 0, !0), PV)), (PV => {
-             throw ek(VV, fV, void 0, IV, XV, PV), PV
-           }))
-         } catch (VV) {
-           return kk.error("Failed to observe fetch", VV), SV
-         }
-       })) : sk,
- ... (1 more removed lines; see GitHub link above)
+       description: UU => {
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10633-L10667` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15719) · [Before (L10633-L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10633-L10667)

```diff
-         const tV = null == yX || null === (PV = yX.XMLHttpRequest) || void 0 === PV ? void 0 : PV.prototype;
-         if (!tV) return sk;
-         const pV = new WeakMap,
-           fV = fb(tV, "open", (VV => function() {
-             for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
-             try {
-               (() => UZ.has(this))() || pV.set(this, nk(PV[0], PV[1]))
-             } catch (VV) {
-               kk.error("Failed to observe XHR open", VV)
-             }
-             return VV.apply(this, PV)
-           })),
-           IV = fb(tV, "send", (PV => function() {
-             let tV;
-             try {
-               const PV = pV.get(this);
- ... (19 more removed lines; see GitHub link above)
+         return null === (oU = GV.p[UU]) || void 0 === oU ? void 0 : oU.description
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10669-L10682` → after: `L15721-L15727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15721-L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15721-L15727) · [Before (L10669-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10669-L10682)

```diff
-       Ck = new WeakMap,
-       lk = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
-       Ek = {
-         maxStringLength: 2048,
-         truncationSuffix: "..."
-       };
- 
-     function Ok(VV) {
-       if (VV) return !0 === VV ? {
-         intent: !0,
-         model: !0
-       } : {
-         intent: !1 !== VV.intent,
-         model: !1 !== VV.model
+       harvests: UU => {
+         var oU;
+         return null === (oU = GV.p[UU]) || void 0 === oU ? void 0 : oU.harvests
+       },
+       level: UU => {
+         var oU;
+         return null === (oU = GV.p[UU]) || void 0 === oU ? void 0 : oU.level
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10684-L10688` → after: `L15729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15729) · [Before (L10684-L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10684-L10688)

```diff
-     }
- 
-     function Fk(VV, XV) {
-       return {}.hasOwnProperty.call(VV, XV)
-     }
+     };
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10690-L10697` → after: `L15731-L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15731-L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15731-L15740) · [Before (L10690-L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10690-L10697)

```diff
-     function Kk(VV, XV) {
-       const PV = Object.create(VV);
-       return XV && Object.defineProperty(PV, "inputSchema", {
-         configurable: !0,
-         enumerable: !0,
-         writable: !0,
-         value: XV
-       }), PV
+     function HC(UU, oU, yU) {
+       return function(UU, oU, yU, qU) {
+         var RU, DU;
+         const VU = oU.split("|")[0],
+           kU = UU.isBlock(oU) ? oU : UU.isBlock(VU) ? VU : null;
+         if (null === kU || "rock" !== UU.harvestType(kU) || UU.dropsNothing(kU) && !Gq.has(VU)) return null;
+         const MU = yU && "rock" === UU.harvests(yU) ? null !== (RU = UU.level(yU)) && void 0 !== RU ? RU : 0 : null,
+           ZU = null !== (DU = null !== qU && void 0 !== qU ? qU : UU.harvestLevel(kU)) && void 0 !== DU ? DU : 0;
+         return (null !== MU ? ZU <= MU : 0 === UU.harvestLevel(kU)) ? null : Kq(UU, ZU)
+       }(AC, UU, oU, yU)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10701-L11343` → after: `L15744-L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15744-L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15744-L15778) · [Before (L10701-L11343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L10701-L11343)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       if (!EP(VV)) return;
-       const tV = VV.trim();
-       return tV ? (PV ? function(VV, XV) {
-         return function(VV) {
-           return VV.length >= 10240 && (df.test(VV) || function(VV) {
-             const XV = uf.exec(VV);
-             if (!XV) return !1;
-             let PV;
-             try {
-               PV = decodeURIComponent(VV.slice(XV[0].length))
-             } catch (VV) {
-               return !1
-             }
-             return vf.test(PV.replace(/[\r\n]/g, ""))
-           }(VV) || zf.test(VV) && af.test(VV))
- ... (627 more removed lines; see GitHub link above)
+       return function(UU, oU, yU) {
+         if (oU === wq[0]) return [(0, BU.te)({
+           translationKey: "buildAFactory2Game:toolNeededAny"
+         }, BU.O.whiteUiText)];
+         const qU = yU.split("|")[0],
+           RU = UU.isBlock(qU) ? UU.displayName(qU) : void 0,
+           DU = "string" === typeof RU ? RU : RU && "translationKey" in RU ? `$t(${RU.translationKey})` : qU;
+         return [(0, BU.te)({
+           translationKey: "buildAFactory2Game:toolNeeded",
+           params: {
+             block: DU
+           }
+         }, BU.O.whiteUiText), (0, BU.te)({
+           translationKey: `item:${(0,BU.Pe)(oU)}`
+         }, BU.O.yellowUiText)]
+       }(AC, UU, oU)
+ ... (19 more added lines; see GitHub link above)
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11346-L11394` → after: `L15782-L15815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15782-L15815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15782-L15815) · [Before (L11346-L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11346-L11394)

```diff
-         exceptionObserver: class {
-           constructor(VV) {
-             var XV;
-             this._startCapturing = () => {
-               var VV;
-               if (!yX || !this.isEnabled || !(null === (VV = SP.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.errorWrappingFunctions)) return;
-               const XV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
-                 PV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
-                 tV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
-               try {
-                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = XV(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = PV(this.captureExceptio … [truncated]
-               } catch (VV) {
-                 Pb.error("failed to start", VV), this._stopCapturing()
-               }
-             }, this._instance = VV, this._remoteEnabled = !!(null === (XV = this._instance.persistence) || void 0 === XV ? void 0 : XV.props[vV]), this._rateLimiter = new AP(sp(sp({}, function() {
-               let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
- ... (33 more removed lines; see GitHub link above)
+         info: null,
+         visible: !1,
+         tool: null,
+         live: null,
+         wrench: vC,
+         plan: null,
+         atomic: tC
+       },
+       LC = "buildAFactory2Game:",
+       IC = new Set(["Splitter", "Sorting Gate"]),
+       BC = [
+         [1, 0],
+         [-1, 0],
+         [0, 1],
+         [0, -1]
+       ];
+ ... (18 more added lines; see GitHub link above)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11397-L11481` → after: `L15858-L15885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15858-L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15858-L15885) · [Before (L11397-L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11397-L11481)

```diff
-           _stopCapturing() {
-             var VV, XV, PV;
-             null === (VV = this._unwrapOnError) || void 0 === VV || VV.call(this), this._unwrapOnError = void 0, null === (XV = this._unwrapUnhandledRejection) || void 0 === XV || XV.call(this), this._unwrapUnhandledRejection = void 0, null === (PV = this._unwrapConsoleError) ||  … [truncated]
-           }
-           onRemoteConfig(VV) {
-             if (!VV.ok) return;
-             const XV = VV.config;
-             "autocaptureExceptions" in XV && (this._remoteEnabled = !!XV.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
-               [vV]: this._remoteEnabled
-             }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
-           }
-           onConfigChange() {
-             this._config = this._requiredConfig()
-           }
-           captureException(VV) {
-             try {
- ... (69 more removed lines; see GitHub link above)
+         }(ZU.rootName, kU) : null;
+         this.targetsLive = !0 === (null === ZU || void 0 === ZU ? void 0 : ZU.live) && null !== VU;
+         let KU = null;
+         this.targetsLive && ZU && VU && this.live && (this.livePos[0] = VU[0], this.livePos[1] = VU[1], this.livePos[2] = VU[2], this.liveVersion = this.live.version(), KU = this.live.line(ZU.rootName, VU));
+         const FU = null === CU ? vC : function(UU, oU, yU) {
+             const qU = function(UU, oU, yU) {
+               const qU = ay(UU);
+               if (null === qU) return null;
+               const RU = `${xC}lookPortMode_${qU}`,
+                 DU = Aq(oU);
+               if (DU && yU) return {
+                 mode: null,
+                 detail: RU,
+                 next: `${xC}lookWrenchPickUp`,
+                 nextState: null
+               };
+ ... (12 more added lines; see GitHub link above)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11483-L11498` → after: `L15887-L15934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15887-L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15887-L15934) · [Before (L11483-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11483-L11498)

```diff
-             }("web:javascript", Dp, op)), this._instance = VV, this._suppressionRules = null !== (XV = null === (PV = this._instance.persistence) || void 0 === PV ? void 0 : PV.get_property("$error_tracking_suppression_rules")) && void 0 !== XV ? XV : [], this._exceptionStepsConf … [truncated]
-           }
-           onConfigChange() {
-             this._exceptionStepsConfig = bf(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
-           }
-           onRemoteConfig(VV) {
-             var XV, PV, tV;
-             if (!VV.ok) return;
-             const pV = VV.config;
-             if (!("errorTracking" in pV)) return;
-             const fV = null !== (XV = null === (PV = pV.errorTracking) || void 0 === PV ? void 0 : PV.suppressionRules) && void 0 !== XV ? XV : [],
-               IV = null === (tV = pV.errorTracking) || void 0 === tV ? void 0 : tV.captureExtensionExceptions;
-             this._suppressionRules = fV, this._instance.persistence && this._instance.persistence.register({
-               [DV]: this._suppressionRules,
-               [BV]: IV
-             })
+             }(UU, oU, yU);
+             if (null !== qU) return qU;
+             const RU = dq(UU, oU, yU);
+             return null === RU.mode && null === RU.next ? vC : RU
+           }(UU.blockIdToBlockName(yU), kU, MU),
+           eU = this.plan,
+           lU = ZU && CU ? this.rowsOf(ZU.rootName, hU) : tC,
+           sU = this.snapshot;
+         if (!(null === CU ? !sU.visible : sU.visible && CU === sU.info && (rU = wU, aU = sU.tool, rU === aU || null !== rU && null !== aU && rU.key === aU.key && rU.AZ === aU.AZ && rU.needed === aU.needed) && function(UU, oU) {
+             return UU === oU || null !== UU && null !== oU && UU.key === oU.key && JSON.stringify([UU.params, UU.keys]) === JSON.stringify([oU.params, oU.keys])
+           }(KU, sU.live) && function(UU, oU) {
+             return UU.mode === oU.mode && UU.detail === oU.detail && UU.next === oU.next && UU.nextState === oU.nextState
+           }(FU, sU.wrench) && Fp(eU, sU.plan) && lU === sU.atomic)) {
+           var rU, aU;
+           this.snapshot = null === CU ? {
+             ...sU,
+ ... (32 more added lines; see GitHub link above)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11500` → after: `L15936-L15993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15936-L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15936-L15993) · [Before (L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11500)

```diff
-           get _captureExtensionExceptions() {
+           return !0
+         }(yU, ((oU, yU, qU) => function(UU, oU, yU, qU) {
+           if (!UU.isBlockInLoadedChunk(oU, yU, qU)) return;
+           const RU = UU.getBlockId(oU, yU, qU);
+           return 0 === RU ? null : UU.getMetaInfo(RU).rootName
+         }(UU, oU, yU, qU))))
+       }
+       liveMoved(UU) {
+         var oU;
+         const {
+           livePos: yU
+         } = this;
+         return null === UU || UU[0] !== yU[0] || UU[1] !== yU[1] || UU[2] !== yU[2] || (null === (oU = this.live) || void 0 === oU ? void 0 : oU.version()) !== this.liveVersion
+       }
+       updatePlan(UU) {
+         const oU = null === UU ? "" : UU.join(","),
+ ... (42 more added lines; see GitHub link above)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11502-L11510` → after: `L15995-L16010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15995-L16010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L15995-L16010) · [Before (L11502-L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11502-L11510)

```diff
-             const XV = !!this._instance.get_property(BV),
-               PV = this._instance.config.error_tracking.captureExtensionExceptions;
-             return null !== (VV = null != PV ? PV : XV) && void 0 !== VV && VV
-           }
-           buildProperties(VV, XV) {
-             return this._errorPropertiesBuilder.buildFromUnknown(VV, {
-               syntheticException: null == XV ? void 0 : XV.syntheticException,
-               mechanism: {
-                 handled: null == XV ? void 0 : XV.handled
+             if (!(UU in ao)) return [];
+             const qU = null !== (yU = Oo[UU]) && void 0 !== yU ? yU : [],
+               RU = new Map;
+             for (const VU of rD(UU, oU))
+               if ((qU.includes(VU) || sD(VU.output) && eD(VU.output) > qo(UU)) && eD(VU.output) <= oU) {
+                 var DU;
+                 const UU = null !== (DU = RU.get(VU.output)) && void 0 !== DU ? DU : [];
+                 UU.push(VU.input), RU.set(VU.output, UU)
+               } return OD([...RU], (UU => {
+               let [oU] = UU;
+               return -eD(oU)
+             })).map((UU => {
+               let [oU, yU] = UU;
+               return {
+                 output: oU,
+                 inputs: yU
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11513-L11596` → after: `L16084-L16094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16084-L16094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16084-L16094) · [Before (L11513-L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11513-L11596)

```diff
-           }
-           addExceptionStep(VV, XV) {
-             if (this._exceptionStepsConfig.enabled) try {
-               if (!EP(VV) || 0 === VV.trim().length) return void yb.warn("Ignoring exception step because message must be a non-empty string");
-               const {
-                 sanitizedProperties: PV,
-                 droppedKeys: tV
-               } = function(VV) {
-                 if (!VV) return {
-                   sanitizedProperties: {},
-                   droppedKeys: []
-                 };
-                 const XV = [];
-                 return {
-                   sanitizedProperties: Object.keys(VV).reduce(((PV, tV) => jf.has(tV) ? (XV.push(tV), PV) : (PV[tV] = VV[tV], PV)), {}),
-                   droppedKeys: XV
- ... (68 more removed lines; see GitHub link above)
+           }), void 0 !== (null === (yU = VU.plan) || void 0 === yU ? void 0 : yU.why) && (0, kD.jsx)("div", {
+             className: "Baf2LookTargetDetail Warning",
+             children: DU(VU.plan.why)
+           }), null !== pU.mode && (0, kD.jsx)("div", {
+             className: "Baf2LookTargetDetail",
+             children: DU(pU.mode)
+           }), null !== hU ? (0, kD.jsx)("div", {
+             className: "Baf2LookTargetDetail Warning",
+             children: DU(hU.key, {
+               item: DU(hU.needed),
+               AZ: null === hU.AZ ? "" : DU(hU.AZ)
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11598-L11654` → after: `L16096-L16105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16096-L16105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16096-L16105) · [Before (L11598-L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11598-L11654)

```diff
-           }
-           _coerceExceptionStepProperties(VV) {
-             return UP(VV) ? sp({}, VV) : {}
-           }
-           _getExceptionStepsConfig() {
-             var VV, XV;
-             return null !== (VV = null === (XV = this._instance.config.error_tracking) || void 0 === XV ? void 0 : XV.exception_steps) && void 0 !== VV ? VV : {}
-           }
-           _matchesSuppressionRule(VV) {
-             if (0 === VV.length) return !1;
-             try {
-               const XV = VV.reduce(((VV, XV) => {
-                 let {
-                   type: PV,
-                   value: tV
-                 } = XV;
- ... (41 more removed lines; see GitHub link above)
+           }) : null !== PU ? (0, kD.jsx)("div", {
+             className: "Baf2LookTargetDetail",
+             children: DU(PU.key, HM(DU, PU))
+           }) : null !== wU && (0, kD.jsx)("div", {
+             className: "Baf2LookTargetDetail",
+             children: wU
+           }), mU.length > 0 && (0, kD.jsx)("div", {
+             className: "Baf2LookTargetDetail",
+             children: DU("buildAFactory2Game:lookAtomicRecipes", {
+               list: mU.map((UU => {
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11656-L11657` → after: `L16107-L16108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16107-L16108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16107-L16108) · [Before (L11656-L11657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11656-L11657)

```diff
-                   value: XV,
-                   exact: tV
+                   output: oU,
+                   inputs: yU
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11659-L11760` → after: `L16110-L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16110-L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16110-L16112) · [Before (L11659-L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11659-L11760)

```diff
-                 return tV ? PV === XV : PV.includes(XV)
-               }))
-             })) && !XV.some((VV => {
-               let {
-                 in_app: XV,
-                 filename: PV
-               } = VV;
-               return XV && !(null == PV ? void 0 : PV.startsWith(xb))
-             })))
-           }
-           _isInjectedBrowserScriptException(VV) {
-             return VV.some((VV => {
-               let {
-                 value: XV
-               } = VV;
-               return EP(XV) && Vk.some((VV => XV.includes(VV)))
- ... (86 more removed lines; see GitHub link above)
+                 const qU = yU.length > 1 ? ` ${DU("buildAFactory2Game:recipeMore",{count:String(yU.length-1)})}` : "";
+                 return `${DU((0,IR.b)(yU[0]))}${qU} \u2192 ${DU((0,IR.b)(oU))}`
+               })).join(", ")
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11763-L11997` → after: `L16174-L16203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16174-L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16174-L16203) · [Before (L11763-L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11763-L11997)

```diff
-           getActiveProductTours(VV) {
-             KP(this._productTourManager) ? VV([], {
-               isLoaded: !1,
-               error: "Product tours not loaded"
-             }) : this._productTourManager.getActiveProductTours(VV)
-           }
-           showProductTour(VV) {
-             var XV;
-             null === (XV = this._productTourManager) || void 0 === XV || XV.showTourById(VV)
-           }
-           previewTour(VV) {
-             this._productTourManager ? this._productTourManager.previewTour(VV) : this._loadScript((() => {
-               var XV;
-               this._startProductTours(), null === (XV = this._productTourManager) || void 0 === XV || XV.previewTour(VV)
-             }))
-           }
- ... (219 more removed lines; see GitHub link above)
+       }
+       onAfterRender(UU, oU) {
+         this.indexed || this.index(UU);
+         const yU = performance.now();
+         if (yU - this.lastCheckMs < 100) return;
+         this.lastCheckMs = yU, this.checks++;
+         const qU = jP.f.rT,
+           [RU, DU, VU] = WC(oU, qU);
+         let kU = !1;
+         const MU = [];
+         let ZU = 0;
+         for (let nU = RU - 2; nU <= RU + 2; nU++)
+           for (let oU = DU - 1; oU <= DU + 1; oU++)
+             for (let RU = VU - 2; RU <= VU + 2; RU++) {
+               const DU = ZU++,
+                 VU = cC(nU, oU, RU),
+ ... (14 more added lines; see GitHub link above)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11999-L12016` → after: `L16205-L16231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16205-L16231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16205-L16231) · [Before (L11999-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L11999-L12016)

```diff
-           }
-           onRemoteConfig(VV) {
-             var XV, PV, tV;
-             if (null === (XV = this.siteAppLoaders) || void 0 === XV ? void 0 : XV.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (VV => this._onCapturedEvent(VV)))) : void Ub.error('PostHog site apps are disabled. Enable the "opt_ … [truncated]
-             if (null === (PV = this._stopBuffering) || void 0 === PV || PV.call(this), !VV.ok) return;
-             const pV = VV.config;
-             if (null === (tV = pV.siteApps) || void 0 === tV ? void 0 : tV.length)
-               if (this.isEnabled)
-                 for (const {
-                     id: SV,
-                     url: gV
-                   }
-                   of pV.siteApps) {
-                   var fV, IV;
-                   SP[`__$$ph_site_app_${SV}`] = this._instance, null === (fV = SP.__PosthogExtensions__) || void 0 === fV || null === (IV = fV.loadSiteApp) || void 0 === IV || IV.call(fV, this._instance, gV, (VV => {
-                     if (VV) return Ub.error(Cb + SV, VV)
- ... (2 more removed lines; see GitHub link above)
+         this.scanDue(UU, MU) && (kU = !0);
+         for (const [nU, TU] of this.chunks) TU.seenAt !== this.checks && (kU ||= TU.machines.length > 0, this.chunks.delete(nU));
+         for (const nU of this.chunks.values())
+           for (const [oU, yU, qU] of nU.cellChunks)(Math.abs(oU - RU) > 2 || Math.abs(yU - DU) > 1 || Math.abs(qU - VU) > 2) && this.watchCellChunk(UU, oU, yU, qU) && (kU = !0);
+         for (const [nU, TU] of this.cellChunks) TU.seenAt !== this.checks && this.cellChunks.delete(nU);
+         kU && this.refresh(UU)
+       }
+       dispose(UU) {
+         this.clearMeshes(UU), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
+       }
+       scanDue(UU, oU) {
+         const yU = Math.max(oU.findIndex((UU => {
+           let {
+             slot: oU
+           } = UU;
+           return oU >= this.scanFrom
+ ... (11 more added lines; see GitHub link above)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12021-L12054` → after: `L16323-L16329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16323-L16329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16323-L16329) · [Before (L12021-L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12021-L12054)

```diff
-         tracingHeaders: class {
-           constructor(VV) {
-             this._instance = VV, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
-               const VV = this._syncHostnamesForPatch();
-               var XV, PV;
-               VV ? (lP(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (XV = SP.__PosthogExtensions__) || void 0 === XV || null === (XV = XV.tracingHeadersPatchFns) || void 0 === XV ? void 0 : XV._patchXHR(VV, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
-             }
-           }
-           initialize() {
-             this.startIfEnabledOrStop()
-           }
-           _loadScript(VV) {
-             var XV, PV, tV;
-             (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.tracingHeadersPatchFns) ? VV(): null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this._instance, "tracing-hea … [truncated]
-               if (XV) return Ib.error("failed to load script", XV);
-               VV()
- ... (18 more removed lines; see GitHub link above)
+         colours: [
+           [120, 255, 150],
+           [200, 255, 120]
+         ],
+         life: [.3, .5],
+         size: [.25, .4],
+         perBlock: 6
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12056-L12084` → after: `L16331-L16348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16331-L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16331-L16348) · [Before (L12056-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12056-L12084)

```diff
-       Bk = sp({
-         surveys: class extends Fb {
-           constructor(VV) {
-             var XV;
-             super(new ib(VV), (XV = VV, {
-               get projectToken() {
-                 return XV.config.token
-               },
-               kv: new ab(XV)
-             })), this._instance = VV
-           }
-           _sendSurveysRequest(VV, XV) {
-             const PV = XV.query ? FZ(VV, XV.query) : VV;
-             return new Promise((VV => {
-               var tV;
-               this._instance._send_request({
- ... (13 more removed lines; see GitHub link above)
+       kw = 2 * Math.PI / 3;
+     class Mw {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
+         this.style = UU, this.particles = null, this.points = new Float32Array(800), this.budget = Rw, this.lastMs = 0
+       }
+       static blade() {
+         return new Mw(Vw)
+       }
+       iC(UU, oU) {
+         const yU = Math.min(oU.arcStruck, oU.arcPoints.length);
+         this.draw(UU, [oU.arcFrom, ...oU.arcPoints], oU.arcPoints.slice(0, yU))
+       }
+       onBlade(UU, oU) {
+         const [yU, qU, RU] = oU.bladeCentre, [DU, VU] = oU.bladeFacing, kU = yU - 1.5 * DU, MU = RU - 1.5 * VU, ZU = Math.atan2(VU, DU), nU = [];
+         for (let TU = 0; TU <= 8; TU++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12086-L12163` → after: `L16350-L16386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16350-L16386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16350-L16386) · [Before (L12086-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12086-L12163)

```diff
-       }, dk),
-       Qk = {
-         toolbar: class {
-           constructor(VV) {
-             this.instance = VV
-           }
-           _setToolbarState(VV) {
-             SP.ph_toolbar_state = VV
-           }
-           _getToolbarState() {
-             var VV;
-             return null !== (VV = SP.ph_toolbar_state) && void 0 !== VV ? VV : 0
-           }
-           initialize() {
-             return this.maybeLoadToolbar()
-           }
- ... (62 more removed lines; see GitHub link above)
+         this.draw(UU, nU, oU.bladeStruck)
+       }
+       dispose() {
+         var UU;
+         null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
+       }
+       draw(UU, oU, yU) {
+         if (!UU.particlesEnabled() || oU.length < 2) return;
+         const qU = performance.now();
+         this.budget = Math.min(Rw, this.budget + (qU - this.lastMs) / 1e3 * Rw), this.lastMs = qU;
+         const RU = [];
+         let DU = 0,
+           VU = oU[0];
+         for (const wU of oU.slice(1)) {
+           const UU = Math.min(48, Math.round(Math.hypot(wU[0] - VU[0], wU[1] - VU[1], wU[2] - VU[2]) * this.style.perBlock));
+           RU.push([VU, wU, UU]), DU += UU, VU = wU
+ ... (21 more added lines; see GitHub link above)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12166-L12287` → after: `L16394-L16415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16394-L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16394-L16415) · [Before (L12166-L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12166-L12287)

```diff
-       },
-       hk = sp({
-         experiments: class VV {
-           get _config() {
-             return this._instance.config
-           }
-           constructor(XV) {
-             var PV = this;
-             this._instance = XV, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
-               let XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-               PV.getWebExperiments((XV => {
-                 VV._logInfo("retrieved web experiments from the server"), PV._flagToExperiments = new Map, XV.forEach((XV => {
-                   if (XV.feature_flag_key) {
-                     var tV;
-                     PV._flagToExperiments && (VV._logInfo("setting flag key ", XV.feature_flag_key, " to web experiment ", XV), null === (tV = PV._flagToExperiments) || void 0 === tV || tV.set(XV.feature_flag_key, XV));
-                     const pV = PV._instance.getFeatureFlag(XV.feature_flag_key);
- ... (106 more removed lines; see GitHub link above)
+         this.budget -= pU, this.particles ??= UU.createParticles(function(UU) {
+           const [oU, yU] = UU.colours;
+           return {
+             texture: "square_particle",
+             capacity: 400,
+             minLifeTime: UU.life[0] / qw,
+             maxLifeTime: UU.life[1] / qw,
+             minSize: UU.size[0],
+             maxSize: UU.size[1],
+             minEmitPower: 1,
+             maxEmitPower: 1,
+             emitRate: 0,
+             colorGradients: [{
+               timeFraction: 0,
+               minColor: [oU[0], oU[1], oU[2], 1],
+               maxColor: [yU[0], yU[1], yU[2], 1]
+ ... (6 more added lines; see GitHub link above)
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12289-L12290` → after: `L16417-L16464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16417-L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16417-L16464) · [Before (L12289-L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12289-L12290)

```diff
-         }
-       }, dk),
+         }(this.style), {
+           pos: ZU
+         }), this.particles.emitPoints(ZU, PU, pU)
+       }
+     }
+     const Zw = new Set(["Sky Spring"]);
+ 
+     function nw(UU, oU, yU) {
+       const qU = UU.split("|")[0];
+       return "Air" !== oU || yU || ! function(UU) {
+         const oU = UU.split("|")[0];
+         return void 0 !== io[oU] || Zw.has(oU)
+       }(qU) ? null : UU
+     }
+     class Tw {
+       constructor() {
+ ... (32 more added lines; see GitHub link above)
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12292-L12414` → after: `L16466-L16587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16466-L16587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16466-L16587) · [Before (L12292-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12292-L12414)

```diff
-         conversations: class {
-           constructor(VV) {
-             this._instance = VV, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
-           }
-           initialize() {
-             this.loadIfEnabled()
-           }
-           onRemoteConfig(VV) {
-             if (this._instance.config.disable_conversations) return;
-             if (this._remoteConfigSuccessful = VV.ok, !VV.ok) return;
-             const XV = VV.config.conversations;
-             KP(XV) || (dP(XV) ? this._isConversationsEnabled = XV : (this._isConversationsEnabled = XV.enabled, this._remoteConfig = XV), this.loadIfEnabled())
-           }
-           reset() {
-             var VV;
-             null === (VV = this._conversationsManager) || void 0 === VV || VV.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
- ... (107 more removed lines; see GitHub link above)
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
+           timeFraction: 0,
+           minColor: [255, 217, 77, 1],
+           maxColor: [255, 242, 128, 1]
+ ... (106 more added lines; see GitHub link above)
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12417-L12451` → after: `L16844-L16923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16844-L16923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16844-L16923) · [Before (L12417-L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12417-L12451)

```diff
-       },
-       Gk = {
-         logs: class extends bk {
-           constructor(VV) {
-             super({
-               get() {
-                 var XV;
-                 return null == VV || null === (XV = VV.config) || void 0 === XV ? void 0 : XV.logs
-               },
-               captureHintKey: qV,
-               get remoteConfigWillArrive() {
-                 var XV, PV;
-                 return !(null === (XV = VV._shouldDisableFlags) || void 0 === XV ? void 0 : XV.call(VV)) || !!(null === (PV = SP._POSTHOG_REMOTE_CONFIG) || void 0 === PV || null === (PV = PV[VV.config.token]) || void 0 === PV ? void 0 : PV.config)
-               }
-             }, (() => function(VV) {
-               var XV;
- ... (19 more removed lines; see GitHub link above)
+         return yU
+       }(UU, oU)))
+     }
+ 
+     function Aw() {
+       return (0, eR.z)(OD(Object.keys(aU), eD)), () => {
+         (0, eR.z)([])
+       }
+     }
+ 
+     function Hw(UU, oU, yU) {
+       var qU, RU;
+       const DU = UU.getTargetedBlock();
+       if (!DU || ! function(UU, oU, yU) {
+           if ("Chest" !== oU) return !1;
+           const qU = UU.split("|")[0];
+ ... (64 more added lines; see GitHub link above)
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12453-L12470` → after: `L16925-L16930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16925-L16930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16925-L16930) · [Before (L12453-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12453-L12470)

```diff
-           _getConsoleLoader() {
-             const VV = hI("[logs]"),
-               XV = null == SP ? void 0 : SP.__PosthogExtensions__;
-             if (!XV) return void VV.error("PostHog Extensions not found.");
-             const PV = XV.loadExternalDependency;
-             if (PV) return VV => {
-               PV(this._instance, "logs", (PV => {
-                 const tV = XV.logs;
-                 VV(PV, (null == tV ? void 0 : tV.initializeLogs) ? {
-                   initialize: VV => tV.initializeLogs(VV),
-                   replay(VV, XV) {
-                     var PV;
-                     return null === (PV = tV.replayConsoleBuffer) || void 0 === PV ? void 0 : PV.call(tV, VV, XV)
-                   }
-                 } : void 0)
-               }))
- ... (2 more removed lines; see GitHub link above)
+           of VU.cost) yU.push(UU);
+         for (const UU of VU.newDeposits) yU.push(UU.block);
+         for (const UU of VU.unlocks) yU.push(UU, JU(UU));
+         VU.reward && yU.push(VU.reward);
+         for (const {
+             item: UU
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12473-L12477` → after: `L16936-L16973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16936-L16973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16936-L16973) · [Before (L12473-L12477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12473-L12477)

```diff
-       },
-       Jk = {
-         metrics: class {
-           constructor(VV) {
-             this._instance = VV, this._logger = hI("[metrics]"), this._disposed = !1
+       }
+       return {
+         message: UU,
+         itemNames: oU([...new Set(yU)])
+       }
+     }
+     const gw = "baf2MultiblockGuide";
+     const Lw = new Map;
+     const Iw = function(UU, oU, yU, RU) {
+       let {
+         localPlayerId: DU
+       } = RU;
+       const VU = new uV,
+         kU = new xh,
+         ZU = new Ih,
+         nU = new gh(ZU),
+ ... (22 more added lines; see GitHub link above)
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12479-L12480` → after: `L16975-L17003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR16975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L16975-L17003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L16975-L17003) · [Before (L12479-L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12479-L12480)

```diff
-           initialize() {
-             this.onConfigChange()
+           return qU
+         }(CU, DU, UU),
+         rU = new OR(KU),
+         aU = new eP((() => VR.e.get("loadingOverlayVisible"))),
+         OU = new Un(wU, rU, aU),
+         JU = new OP,
+         YU = new Nw(aU),
+         QU = new zw((UU => {
+           aU.show(UU, UU.baf2ToastMs)
+         })),
+         bU = new NP(TU),
+         xU = new VC(bU),
+         NU = new VV,
+         zU = new YC,
+         vU = new AV,
+         tU = new BP({
+ ... (13 more added lines; see GitHub link above)
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12482-L12496` → after: `L17005-L17017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17005-L17017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17005-L17017) · [Before (L12482-L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12482-L12496)

```diff
-           onConfigChange() {
-             var VV;
-             if (this._disposed) return;
-             const XV = !!(null === (VV = this._instance.config.metrics) || void 0 === VV ? void 0 : VV.network);
-             XV && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (VV => {
-               let XV = !0;
-               const PV = () => XV ? (VV => {
-                   var XV;
-                   const PV = null === (XV = VV.config.metrics) || void 0 === XV ? void 0 : XV.network;
-                   return !0 === PV ? {} : PV || void 0
-                 })(VV) : void 0,
-                 tV = Yk(VV, PV),
-                 pV = Uk(VV, PV);
-               return () => {
-                 XV = !1, tV(), pV()
+           return qU
+         }(CU, UU)), eU),
+         SU = new tp(tU, eU),
+         dU = new Np,
+         uU = (UU, oU) => {
+           let [yU, qU, RU] = UU;
+           dU.answered(oU) || aU.show({
+             baf2ToastText: [(0, BU.te)({
+               translationKey: "buildAFactory2Game:rxSizeNotTaken",
+               params: {
+                 w: yU,
+                 h: qU,
+                 d: RU
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12498-L12502` → after: `L17019-L17036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17019-L17036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17019-L17036) · [Before (L12498-L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12498-L12502)

```diff
-             })(this._instance) : !XV && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
-           }
-           _getCore() {
-             var VV;
-             const XV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.config) || void 0 === VV ? void 0 : VV.metrics;
+             }, BU.O.whiteUiText)],
+             baf2ToastMs: 4e3,
+             baf2ToastStyle: "baf2ToastWarn"
+           })
+         };
+       IU.onSizeNotTaken(uU), SU.onSizeNotTaken(uU);
+       const XU = new Bp,
+         EU = new sm(tU),
+         iU = new am,
+         fU = new zm(iU),
+         Uo = new Em,
+         yo = new kC,
+         qo = new wC(yo),
+         Ro = new GC(yo),
+         ko = yo.lookSource(),
+         Mo = new jC({
+ ... (2 more added lines; see GitHub link above)
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12504-L12514` → after: `L17038-L17044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17038-L17044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17038-L17044) · [Before (L12504-L12514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12504-L12514)

```diff
-             return this._core && this._resolvedFrom === XV || (null === (PV = this._core) || void 0 === PV || PV.reset(), this._resolvedFrom = XV, this._core = new BI(this._createHost(), function(VV) {
-               var XV, PV, tV, pV, fV;
-               const IV = null == VV ? void 0 : VV.resourceAttributes;
-               return {
-                 serviceName: null !== (XV = null == IV ? void 0 : IV["service.name"]) && void 0 !== XV ? XV : null == VV ? void 0 : VV.serviceName,
-                 serviceVersion: null !== (PV = null == IV ? void 0 : IV["service.version"]) && void 0 !== PV ? PV : null == VV ? void 0 : VV.serviceVersion,
-                 environment: null !== (tV = null == IV ? void 0 : IV["deployment.environment"]) && void 0 !== tV ? tV : null == VV ? void 0 : VV.environment,
-                 resourceAttributes: IV,
-                 beforeSend: null == VV ? void 0 : VV.beforeSend,
-                 flushIntervalMs: null !== (pV = null == VV ? void 0 : VV.flushIntervalMs) && void 0 !== pV ? pV : 1e4,
-                 maxSeriesPerFlush: null !== (fV = null == VV ? void 0 : VV.maxSeriesPerFlush) && void 0 !== fV ? fV : 1e3
+             const RU = cU(null === (qU = oU.at(yU)) || void 0 === qU ? void 0 : qU.item);
+             return null === RU ? {
+               key: `${LC}lookFarmEmpty`
+             } : {
+               key: UU.blockIdToBlockName(UU.getBlockId(yU[0], yU[1], yU[2])).endsWith("|Running") ? `${LC}lookFarmRunning` : `${LC}lookFarmWaiting`,
+               keys: {
+                 mob: WU(RU)
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12535-L12550` → after: `L17047-L17145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17047-L17145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17047-L17145) · [Before (L12535-L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12535-L12550)

```diff
-             return this._core.flush().catch((VV => this._logger.error("PostHog metrics flush failed:", VV)))
-           }
-           reset() {
-             var VV;
-             null === (VV = this._core) || void 0 === VV || VV.reset()
-           }
-           dispose() {
-             var VV, XV;
-             this._disposed = !0, null === (VV = this._stopNetworkMetrics) || void 0 === VV || VV.call(this), this._stopNetworkMetrics = void 0, null === (XV = this._core) || void 0 === XV || XV.reset()
-           }
-           _createHost() {
-             const VV = this._instance,
-               XV = this;
-             return {
-               get isDisabled() {
-                 return !1
+           }(CU, bU, oU) : ko.line(UU, oU),
+           version: () => ko.version() + bU.version()
+         }, (UU => Kp(tU.all(), UU, (UU => Mp(CU, UU)))), (() => rU.get().tier)),
+         Zo = new km,
+         no = new yw,
+         ho = new Mw,
+         Po = Mw.blade(),
+         po = new Cw,
+         mo = new YP,
+         Co = new lw,
+         Ko = new hw,
+         Fo = new Tw;
+       let eo = -1 / 0,
+         so = -1 / 0,
+         ro = -1 / 0;
+       const Oo = () => {
+ ... (83 more added lines; see GitHub link above)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12552-L12553` → after: `L17147-L17150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17147-L17150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17147-L17150) · [Before (L12552-L12553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12552-L12553)

```diff
-               get optedOut() {
-                 return !VV.is_capturing()
+               openSocial: () => {
+                 (0, DR.n)(), VR.e.set({
+                   openEverythingMenuName: qy.p.SOCIAL
+                 })
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12555-L12557` → after: `L17152-L17162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17152-L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17152-L17162) · [Before (L12555-L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12555-L12557)

```diff
-               _sendMetricsBatch: VV => XV._sendMetricsBatch(VV),
-               getLibraryId: () => fV.LIB_NAME,
-               getLibraryVersion: () => fV.LIB_VERSION
+               showCore: UU => {
+                 Go({
+                   kind: "core",
+                   core: UU
+                 }), wU.send(FU, {
+                   baf2CoreAction: "reopen"
+                 })
+               }
+             }),
+             onClose: () => {
+               Go(null)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12559-L12564` → after: `L17164-L17195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17164-L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17164-L17195) · [Before (L12559-L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12559-L12564)

```diff
-           }
-           _sendMetricsBatch(VV, XV) {
-             return new Promise((PV => {
-               let tV = !1;
-               const pV = VV => {
-                   tV || (tV = !0, clearTimeout(fV), PV(VV))
+           })), Jo.push((0, RR.y)({
+             id: "baf2Quests",
+             labelKey: "buildAFactory2Game:questBookTitle",
+             icon: {
+               kind: "item",
+               name: "Book"
+             },
+             className: "Baf2QuestsButton",
+             onClick: () => {
+               Go({
+                 kind: "quests"
+               }), (0, DR.E)()
+             }
+           })), Jo.push(function(UU, oU) {
+             let yU = null,
+               qU = () => {};
+ ... (16 more added lines; see GitHub link above)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12566-L12598` → after: `L17197-L17201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17197-L17201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17197-L17201) · [Before (L12566-L12598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12566-L12598)

```diff
-                 fV = setTimeout((() => pV({
-                   kind: "retry-later",
-                   error: new Error("metrics request timed out")
-                 })), 9e4);
-               this._instance._send_request(sp(sp({
-                 method: "POST",
-                 url: this._metricsUrl(),
-                 data: VV,
-                 compression: "best-available",
-                 batchKey: "metrics"
-               }, XV && {
-                 transport: XV
-               }), {}, {
-                 fireCallbackOnDrop: !0,
-                 callback(VV) {
-                   const XV = VV.statusCode;
- ... (17 more removed lines; see GitHub link above)
+                 iconOnly: !0,
+                 disabled: !VU,
+                 className: "Baf2TutorialButton",
+                 onClick: () => {
+                   UU.next()
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12601-L12635` → after: `L17204-L17217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17204-L17217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17204-L17217) · [Before (L12601-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12601-L12635)

```diff
-             }))
-           }
-           _metricsUrl() {
-             return this._instance.requestRouter.endpointFor("api", "/i/v1/metrics") + "?token=" + encodeURIComponent(this._instance.config.token)
-           }
-         }
-       },
-       Nk = {
-         webMCP: class {
-           constructor(VV) {
-             this._instance = VV, this._isPatched = !1
-           }
-           initialize() {
-             this.startIfEnabled()
-           }
-           startIfEnabled() {
- ... (19 more removed lines; see GitHub link above)
+             };
+             RU(oU.get());
+             const DU = FR.m.subscribe(sR, RU);
+             return () => {
+               FR.m.unsubscribe(DU), qU()
+             }
+           }(OU, rU)), Ao = !1, Jo.push((0, VD.f)((() => {
+             null !== Gw && Qw(Gw)
+           }))), Jo.push(Aw()), Jo.push(function() {
+             const UU = FR.m.subscribe(sR, gR),
+               oU = () => {
+                 if (tR) {
+                   const UU = tR;
+                   tR = null, (0, eR.x)(UU)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12637-L12639` → after: `L17219-L17267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17219-L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17219-L17267) · [Before (L12637-L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12637-L12639)

```diff
-                 return XV.call(this, tV, ...IV)
-               }
-             })), VV.registerTool !== tV && (Ck.set(VV, PV), this._isPatched = !0)
+               },
+               yU = FR.m.subscribe("toggleMenu", (UU => {
+                 "inventory" === (null === UU || void 0 === UU ? void 0 : UU.split("|")[0]) && oU()
+               })),
+               qU = FR.m.subscribe("appManagerUpdated|openInGameMenuName", (UU => {
+                 "inventory" === UU && oU()
+               }));
+             return () => {
+               FR.m.unsubscribe(UU), FR.m.unsubscribe(yU), FR.m.unsubscribe(qU)
+             }
+           }()), Jo.push(function(UU) {
+             const oU = Ow(UU),
+               yU = FR.m.subscribe(sR, (UU => {
+                 aw.follow(UU, oU)
+               }));
+             return () => {
+ ... (33 more added lines; see GitHub link above)
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12641-L12738` → after: `L17269-L17272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17269-L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17269-L17272) · [Before (L12641-L12738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12641-L12738)

```diff
-           _wrapTool(VV, XV) {
-             if (!VV || !YP(VV.execute)) return VV;
-             const PV = VV.execute,
-               tV = this,
-               {
-                 tool: pV,
-                 injected: fV
-               } = function(VV, XV) {
-                 const PV = {
-                     intent: !1,
-                     model: !1
-                   },
-                   tV = VV.inputSchema;
-                 if (! function(VV) {
-                     return !!lP(VV) || UP(VV) && Object.keys(VV).every((VV => lk.has(VV) || VV.startsWith("x-"))) && !0 !== VV.additionalProperties && !UP(VV.additionalProperties) && (!VV.type || "object" === VV.type) && (!VV.properties || UP(VV.properties)) && (!VV.required || s … [truncated]
-                   }(tV)) return {
- ... (82 more removed lines; see GitHub link above)
+           try {
+             po.onAfterRender(CU, DU)
+           } catch (ZU) {
+             console.error("Error drawing BAF2 jet flames", ZU)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12740-L12764` → after: `L17274-L17450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17274-L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17274-L17450) · [Before (L12740-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12740-L12764)

```diff
-           _captureToolCall(VV, XV, PV, tV, pV) {
-             const fV = Date.now() - PV.getTime();
-             for (const IV of VV.instances) {
-               const SV = Ok(IV.config.capture_webmcp);
-               if (SV) try {
-                 IV.capture("$mcp_tool_call", sp(sp({
-                   $mcp_source: "posthog_mcp_analytics",
-                   $mcp_interface: "webmcp",
-                   $mcp_tool_name: XV.name,
-                   $mcp_resource_name: XV.name,
-                   $mcp_tool_description: XV.description,
-                   $mcp_server_name: null == VP ? void 0 : VP.hostname,
-                   $mcp_duration_ms: fV,
-                   $mcp_is_error: tV
-                 }, SV.intent && pV.intent ? {
-                   $mcp_intent: pV.intent,
- ... (9 more removed lines; see GitHub link above)
+           Ao || (Ao = !0, wU.send("baf2ClientReady", null));
+           const VU = CU.getPositionView(DU);
+           PU.onAfterRender(oU, VU, hU), bU.onAfterRender(oU, VU, hU, pU), nU.run(hU), Zo.onAfterRender(CU, VU), no.onAfterRender(CU, VU), xU.onAfterRender(CU, VU), gU.onAfterRender(CU, VU), LU.onAfterRender(CU, DU, VU), EU.onAfterRender(CU, DU, VU), fU.onAfterRender(CU, DU), Uo.o … [truncated]
+           const MU = CU.getTargetedBlock();
+           Mo.onAfterRender(CU, DU, null !== (yU = null === MU || void 0 === MU ? void 0 : MU.EoU) && void 0 !== yU ? yU : 0, null !== (qU = null === MU || void 0 === MU ? void 0 : MU.position) && void 0 !== qU ? qU : null), Co.onAfterRender(CU, oU), QU.onMining(function(UU, oU) {
+             var yU, qU;
+             const RU = UU.getMiningBlock();
+             if (!RU) return null;
+             const DU = (0, GU.g)(UU.getBlockId(RU[0], RU[1], RU[2])),
+               VU = null !== (yU = null === (qU = UU.PDU(oU)) || void 0 === qU ? void 0 : qU.name) && void 0 !== yU ? yU : null,
+               kU = UU.getItemStat(oU, DU.split("|")[0], "harvestLevel");
+             return {
+               block: DU,
+               x: RU[0],
+               y: RU[1],
+               z: RU[2],
+ ... (161 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12767` → after: `L17501-L17519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17501-L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17501-L17519) · [Before (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12767)

```diff
-           }
+             const yU = (qo = UU.baf2IslandsOpen, Ro = "islands" === (null === (EU = kU.get()) || void 0 === EU ? void 0 : EU.kind), Vo = ro, ko = Date.now(), qo && !Ro && ko - Vo < lR.b);
+             Go({
+               kind: "islands",
+               islands: UU,
+               arrivedAtMs: Date.now(),
+               backToCore: kZ(kU.get())
+             }), yU && (ro = -1 / 0, so = Date.now(), wU.send(oo, {
+               baf2IslandsAction: "open"
+             })), UU.baf2IslandsOpen && ("clientGame" !== VR.e.get("openInGameMenuName") && (0, kR.d)(), (0, DR.E)())
+           } else if ("baf2CoopTransfer" === UU) {
+             var fU;
+             const UU = oU;
+             UU.baf2TransferOn ? (Go({
+               kind: "transfer",
+               transfer: UU,
+               arrivedAtMs: Date.now()
+ ... (3 more added lines; see GitHub link above)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12770-L12783` → after: `L17522-L17649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17522-L17649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17522-L17649) · [Before (L12770-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L12770-L12783)

```diff
-     Mc.__defaultExtensionClasses = sp({}, sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp({}, dk), ak), ik), zk), uk), vk), Bk), Dk), Qk), hk), qk), Gk), Jk), Nk));
-     const Rk = function() {
-       fV.SDK_DIST_CHANNEL = "npm";
-       const VV = Fc[hc] = new Mc;
-       return function() {
-         function VV() {
-           VV.done || (VV.done = !0, oZ = !1, GI(Fc, (function(VV) {
-             VV._dom_loaded()
-           })))
-         }(null == mX ? void 0 : mX.addEventListener) ? "complete" === mX.readyState ? VV() : HI(mX, "DOMContentLoaded", VV, {
-           capture: !1
-         }): yX && oI.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
-       }(), VV
-     }()
+       return Ho
+     }
+   },
+   41417: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       f: () => kU
+     });
+     var qU = yU(411),
+       RU = yU(36456),
+       DU = yU(5132);
+ 
+     function VU(UU) {
+       const oU = (0, DU.e)(UU);
+       return (0, qU.yc)(UU, void 0 === oU ? void 0 : (0, RU.displayNameOf)(oU))
+     }
+ ... (112 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   43135: (VV, XV, PV) => {
+   55765: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/300.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/300.js#L6)

```diff
-       playDocsSound: () => gV
+       PostMatchWinners: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L12` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L17) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L12)

```diff
-     var tV = PV(6303),
-       pV = PV(39215),
-       fV = PV(1351),
-       IV = PV(39218);
-     const SV = new Map;
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(36501),
+       kU = yU(55768),
+       MU = yU(55772),
+       ZU = yU(2385),
+       nU = yU(39561),
+       TU = yU(39568),
+       hU = yU(1548);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L14-L36` → after: `L19-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L19-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/300.js#L19-L45) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/300.js#L14-L36)

```diff
-     function gV(VV, XV, PV, gV, jV) {
-       let ZV, cV = 0;
-       if (XV) ZV = new tV.Howl({
-         src: [`${fV.clientSideServerUrls.staticUrl}/sounds/music/${VV}.mp3`],
-         html5: !0,
-         volume: PV
-       });
-       else {
-         const XV = (0, pV.y)(VV);
-         cV = XV.ms / 1e3, ZV = SV.get(VV), ZV || (ZV = new tV.Howl({
-           src: [...XV.src],
-           volume: 1
-         }), SV.set(VV, ZV))
-       }
-       const bV = XV ? ZV.play() : ZV.play(IV.e);
-       ZV.volume(PV, bV), gV > 0 && ZV.seek(gV, bV);
- ... (7 more removed lines; see GitHub link above)
+     function PU(UU) {
+       return VU.f.openMobLineup(UU)
+     }
+     const pU = (0, qU.memo)((function(UU) {
+       var oU, yU;
+       let {
+         view: RU
+       } = UU;
+       const VU = (0, ZU.i)("players"),
+         pU = (0, qU.useRef)(null),
+         mU = RU.winners.slice(0, (0, nU.l)(RU)),
+         CU = RU.winners.length - mU.length,
+         wU = (0, qU.useMemo)((() => mU.map((UU => ({
+           cosmetics: (0, nU.e)(UU, VU.byId),
+           size: 1.15,
+           sG: null,
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L38-L71` → after: `L47-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L47-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/300.js#L47-L146) · [Before (L38-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/300.js#L38-L71)

```diff
-         wV = () => {
-           jV.onPlay(kV())
-         },
-         nV = () => {
-           TV(!1)
-         },
-         eV = (XV, PV) => {
-           console.error(`Could not play docs sound ${VV}`, PV), TV(!0)
-         },
-         sV = (PV, tV) => {
-           XV || SV.get(VV) !== ZV || (SV.delete(VV), ZV.unload()), eV(PV, tV)
-         };
-       return ZV.on("play", wV, bV), ZV.once("end", nV, bV), ZV.once("loaderror", sV), ZV.once("playerror", eV, bV), {
-         pause: () => {
-           ZV.pause(bV)
-         },
- ... (18 more removed lines; see GitHub link above)
+         children: [(0, hU.jsx)("div", {
+           className: "PostMatchWinnersStage",
+           children: (0, hU.jsx)("div", {
+             className: "PostMatchWinnersFigures MobPreview",
+             ref: pU
+           })
+         }), (0, hU.jsx)("div", {
+           className: "PostMatchWinnersNames",
+           children: mU.map((UU => (0, hU.jsxs)("div", {
+             className: DU()("PostMatchWinnersName", {
+               IsLocal: UU.isLocal
+             }),
+             children: [(0, hU.jsx)("span", {
+               className: "PostMatchWinnersNameText SmallTextBold",
+               children: UU.name
+             }), (0, hU.jsx)(TU.b, {
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L6)

```diff
-   43148: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => MV
+   56053: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L101` → after: `L8-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L8-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L102) · [Before (L8-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L101)

```diff
-     PV(7903);
-     var tV = PV(70),
-       pV = PV(43156),
-       fV = PV(43428),
-       IV = PV(43537),
-       SV = PV(43570),
-       gV = PV(43591),
-       jV = PV(40082),
-       ZV = PV(39964),
-       cV = PV(43713),
-       bV = PV(43771),
-       kV = (PV(43797), PV(1379)),
-       LV = PV(219),
-       TV = PV(1338),
-       wV = PV(24),
-       nV = PV(4359),
- ... (78 more removed lines; see GitHub link above)
+     var qU = yU(43497),
+       RU = yU(56061);
+     class DU {
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = yU, this.AZU = [], this._maxBlockCapacity = oU || 64, this._selectionContent = new qU.d(1024), this._creationFunc = UU
+       }
+       update(UU, oU, yU) {
+         RU.c._CreateBlocks(UU, oU, yU, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       vVU(UU) {
+         for (let oU = 0; oU < this.blocks.length; oU++) {
+           this.blocks[oU].addEntry(UU)
+         }
+       }
+       B3(UU) {
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L104-L245` → after: `L106-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L106-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L106-L113) · [Before (L104-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L104-L245)

```diff
-           return {
-             positions: Int32Array.from(PV),
-             values: Float64Array.from(tV),
-             count: tV.length
-           }
-         }(XV, rX)), [XV, rX]),
-         zX = EV * fX.cameraFOV / 100,
-         uX = cX.height > 0 ? cX.width / cX.height : 1,
-         vX = (0, tV.useMemo)((() => function(VV, XV) {
-           return {
-             min: [VV.min[0] - XV[0], VV.min[1] - XV[1], VV.min[2] - XV[2]],
-             max: [VV.max[0] - XV[0] + 1, VV.max[1] - XV[1] + 1, VV.max[2] - XV[2] + 1]
-           }
-         }(QV, rX)), [QV, rX]),
-         DX = PX(vX, uX, zX),
-         BX = null !== FX && void 0 !== FX ? FX : DX,
- ... (126 more removed lines; see GitHub link above)
+           yU ? oU.concat(this.entries) : oU.concatWithNoDuplicate(this.entries)
+         }
+       }
+       intersects(UU, oU, yU, qU) {
+         if (RU.e.IntersectsSphere(this._minPoint, this._maxPoint, UU, oU)) {
+           if (this.blocks) {
+             for (let RU = 0; RU < this.blocks.length; RU++) {
+               this.blocks[RU].intersects(UU, oU, yU, qU)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L247-L326` → after: `L115-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L115-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L115-L124) · [Before (L247-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L247-L326)

```diff
-           }(VV, QX.current.fieldOfView)
-         } catch (PV) {
-           return console.error("Failed to start the 3D heatmap", PV), void kX(!0)
-         }
-         return ZX.current = XV, XV.engine.runRenderLoop((() => {
-           const VV = XV.camera;
-           VV.fov !== XV.targetFieldOfView && (VV.fov += (XV.targetFieldOfView - VV.fov) * (VV.fov > XV.targetFieldOfView ? .3 : .2), Math.abs(XV.targetFieldOfView - VV.fov) < 5e-4 && (VV.fov = XV.targetFieldOfView), XV.needsRender = !0), XV.needsRender && (XV.RT.render(), XV.need … [truncated]
-         })), () => {
-           ZX.current = null, XV.engine.dispose()
-         }
-       }), []), (0, tV.useEffect)((() => {
-         const VV = jX.current;
-         if (!VV) return;
-         const XV = () => {
-             eX.current = !1, TX(document.pointerLockElement === VV)
-           },
- ... (64 more removed lines; see GitHub link above)
+             return
+           }
+           qU ? yU.concat(this.entries) : yU.concatWithNoDuplicate(this.entries)
+         }
+       }
+       intersectsRay(UU, oU) {
+         if (UU.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let yU = 0; yU < this.blocks.length; yU++) {
+               this.blocks[yU].intersectsRay(UU, oU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L329-L447` → after: `L128-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L128-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L128-L431) · [Before (L329-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L329-L447)

```diff
-           xV(VV.schematicBlocks, Float32Array.from(tV), Float32Array.from(pV), pV.length / 4), VV.needsRender = !0
-         }(VV, oV, BV)
-       }), [oV, BV]), (0, tV.useEffect)((() => {
-         const VV = ZX.current;
-         null !== VV && null !== VV.chunkGrid && (VV.chunkGrid.isVisible = EX, VV.needsRender = !0)
-       }), [EX, BV]), (0, tV.useEffect)((() => {
-         const VV = ZX.current;
-         null !== VV && function(VV, XV, PV) {
-           const {
-             camera: tV
-           } = VV;
-           tV.position.set(XV.position[0], XV.position[1], XV.position[2]), tV.rotation.set(XV.pitch, XV.heading, 0);
-           const pV = (zV + 1) * LV.e.wc * Math.sqrt(3);
-           tV.maxZ = Math.max(pV, Math.hypot(...IX(XV.position, SX(pX({
-             min: [0, 0, 0],
-             max: PV
- ... (103 more removed lines; see GitHub link above)
+           oU.concatWithNoDuplicate(this.entries)
+         }
+       }
+       createInnerBlocks() {
+         DU._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
+       }
+       static _CreateBlocks(UU, oU, yU, RU, VU, kU, MU, ZU) {
+         MU.blocks = new Array;
+         const nU = new qU.q((oU.x - UU.x) / 2, (oU.y - UU.y) / 2, (oU.z - UU.z) / 2);
+         for (let qU = 0; qU < 2; qU++)
+           for (let oU = 0; oU < 2; oU++)
+             for (let TU = 0; TU < 2; TU++) {
+               const hU = UU.add(nU.multiplyByFloats(qU, oU, TU)),
+                 PU = UU.add(nU.multiplyByFloats(qU + 1, oU + 1, TU + 1)),
+                 pU = new DU(hU, PU, RU, VU + 1, kU, ZU);
+               pU.addEntries(yU), MU.blocks.push(pU)
+ ... (288 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L450-L556` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L434-L437) · [Before (L450-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L450-L556)

```diff
-     function AV(VV) {
-       let {
-         heading: XV,
-         pitch: PV,
-         onViewFrom: pV,
-         onTurn: fV,
-         onFlip: IV
-       } = VV;
-       const {
-         t: SV
-       } = (0, TV.F)(), gV = (0, tV.useRef)(null), jV = VX({
-         heading: XV,
-         pitch: PV
-       }), ZV = XX(XV), cV = jX(jV, ZV), bV = qV + GV + 2, kV = hV.flatMap((VV => [1, -1].map((XV => {
-         const PV = SX(VV.direction, XV);
-         return {
- ... (91 more removed lines; see GitHub link above)
+     function hU(UU, oU, yU, qU, RU) {
+       let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const VU = TU.Zero();
+       return PU(UU, oU, yU, qU, VU, RU, DU), VU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L559-L582` → after: `L440-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L440-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L440-L454) · [Before (L559-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L559-L582)

```diff
-     function yV(VV) {
-       var XV, PV, tV;
-       const {
-         chunkGridOrigin: pV,
-         camera: fV
-       } = VV;
-       if (null === pV) return;
-       const IV = [fV.position.x, fV.position.y, fV.position.z],
-         SV = [0, 2].map((VV => Math.floor((IV[VV] + pV[VV]) / LV.e.wc))),
-         gV = VV.chunkGridCentre;
-       if (null !== gV && gV.every(((VV, XV) => VV === SV[XV]))) return;
-       const cV = null === (XV = null === (PV = VV.chunkGrid) || void 0 === PV ? void 0 : PV.isVisible) || void 0 === XV || XV;
-       null === (tV = VV.chunkGrid) || void 0 === tV || tV.dispose();
-       const [kV, TV] = [0, 2].map(((VV, XV) => {
-         const PV = [];
-         for (let tV = SV[XV] - zV; tV <= SV[XV] + zV + 1; tV++) PV.push(tV * LV.e.wc - pV[VV]);
- ... (8 more removed lines; see GitHub link above)
+     function PU(UU, oU, yU, qU, DU, VU) {
+       let kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         MU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const ZU = UU.Ep();
+       if (!VU && !(VU = UU.activeCamera) && !(VU = UU.cameraToUseForPointers)) return UU;
+       const nU = VU.viewport,
+         TU = ZU.getRenderHeight(),
+         {
+           x: hU,
+           y: PU,
+           width: pU,
+           height: mU
+         } = nU.toGlobal(ZU.getRenderWidth(), TU),
+         CU = 1 / ZU.getHardwareScalingLevel();
+       return oU = oU * CU - hU, yU = yU * CU - (TU - PU - mU), DU.update(oU, yU, pU, mU, qU || RU.e.IdentityReadOnly, kU ? RU.e.IdentityReadOnly : VU.getViewMatrix(), VU.getProjectionMatrix(), MU), UU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L586-L593` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L458-L459) · [Before (L586-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L586-L593)

```diff
-       VV.VPV("matrix", function(VV, XV) {
-         const PV = new Float32Array(16 * XV);
-         for (let tV = 0; tV < XV; tV++) {
-           const XV = 16 * tV;
-           PV[XV] = 1, PV[XV + 5] = 1, PV[XV + 10] = 1, PV[XV + 12] = VV[3 * tV], PV[XV + 13] = VV[3 * tV + 1], PV[XV + 14] = VV[3 * tV + 2], PV[XV + 15] = 1
-         }
-         return PV
-       }(XV, tV), 16, !0), VV.VPV("color", PV, 4, !0), VV.isVisible = tV > 0
+       const RU = TU.Zero();
+       return mU(UU, oU, yU, RU, qU), RU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L596-L624` → after: `L462-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L462-L476) · [Before (L596-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L596-L624)

```diff
-     function HV(VV) {
-       const {
-         camera: XV,
-         translucent: PV
-       } = VV, tV = [XV.position.x, XV.position.y, XV.position.z], pV = VV.translucentSortedFrom;
-       if (null !== pV && Math.hypot(tV[0] - pV[0], tV[1] - pV[1], tV[2] - pV[2]) < iV) return;
-       VV.translucentSortedFrom = tV;
-       const fV = new Float64Array(PV.count),
-         IV = new Uint32Array(PV.count);
-       for (let jV = 0; jV < PV.count; jV++) {
-         const VV = PV.Sw[3 * jV] - tV[0],
-           XV = PV.Sw[3 * jV + 1] - tV[1],
-           pV = PV.Sw[3 * jV + 2] - tV[2];
-         fV[jV] = VV * VV + XV * XV + pV * pV, IV[jV] = jV
-       }
-       IV.sort(((VV, XV) => fV[XV] - fV[VV]));
- ... (13 more removed lines; see GitHub link above)
+     function mU(UU, oU, yU, qU, DU) {
+       if (!kU.d) return UU;
+       const VU = UU.Ep();
+       if (!DU && !(DU = UU.activeCamera) && !(DU = UU.cameraToUseForPointers)) throw new Error("Active camera not set");
+       const MU = DU.viewport,
+         ZU = VU.getRenderHeight(),
+         {
+           x: nU,
+           y: TU,
+           width: hU,
+           height: PU
+         } = MU.toGlobal(VU.getRenderWidth(), ZU),
+         pU = RU.e.Identity(),
+         mU = 1 / VU.getHardwareScalingLevel();
+       return oU = oU * mU - nU, yU = yU * mU - (ZU - TU - PU), qU.update(oU, yU, hU, PU, pU, pU, DU.getProjectionMatrix()), UU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L627-L628` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L479-L480) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L627-L628)

```diff
-     function VX(VV) {
-       return [Math.sin(VV.heading) * Math.cos(VV.pitch), -Math.sin(VV.pitch), Math.cos(VV.heading) * Math.cos(VV.pitch)]
+     function CU(UU, oU, yU, qU, RU, DU, VU, kU) {
+       return wU(UU, yU, qU, oU(qU, yU.enableDistantPicking), RU, DU, VU, kU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L631-L632` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L483-L489) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L631-L632)

```diff
-     function XX(VV) {
-       return [Math.cos(VV), 0, -Math.sin(VV)]
+     function wU(UU, oU, yU, qU, RU, DU, VU, kU) {
+       const MU = oU.intersects(qU, RU, VU, DU, yU, kU);
+       return MU && MU.hit ? !RU && null != UU && MU.distance >= UU.distance ? null : MU : null
+     }
+ 
+     function KU(UU, oU) {
+       return "InstancedLinesMesh" === UU || "LinesMesh" === UU ? oU.intersectionThreshold : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L635-L638` → after: `L492-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L492-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L492-L496) · [Before (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L635-L638)

```diff
-     function PX(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: BV,
-         pitch: QV
+     function FU(UU) {
+       const oU = UU.getClassName();
+       if ("GreasedLineMesh" === oU) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L640-L653` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L498) · [Before (L640-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L640-L653)

```diff
-       const pV = [VV.max[0] - VV.min[0], VV.max[1] - VV.min[1], VV.max[2] - VV.min[2]],
-         fV = VX(tV),
-         IV = XX(tV.heading),
-         SV = jX(fV, IV),
-         gV = Math.tan(PV / 2),
-         jV = gV * XV;
-       let ZV = 1;
-       for (const cV of [-pV[0] / 2, pV[0] / 2])
-         for (const VV of [-pV[1] / 2, pV[1] / 2])
-           for (const XV of [-pV[2] / 2, pV[2] / 2]) {
-             const PV = [cV, VV, XV],
-               tV = gX(PV, fV);
-             ZV = Math.max(ZV, Math.abs(gX(PV, IV)) / jV - tV, Math.abs(gX(PV, SV)) / gV - tV)
-           }
+       const yU = UU.rawBoundingInfo;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L655-L657` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L500-L501) · [Before (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L655-L657)

```diff
-         position: IX([VV.min[0] + pV[0] / 2, VV.min[1] + pV[1] / 2, VV.min[2] + pV[2] / 2], SX(fV, -ZV * oV)),
-         heading: tV.heading,
-         pitch: tV.pitch
+         rawBoundingInfo: yU,
+         intersectionThreshold: yU ? KU(oU, UU) : 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L661-L669` → after: `L505-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L505-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L505-L548) · [Before (L661-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L661-L669)

```diff
-     function tX(VV, XV, PV) {
-       const tV = fX(VV),
-         pV = fX(PV),
-         fV = IX(VV.position, SX(XV, -1)),
-         IV = [0, 1, 2].reduce(((VV, XV) => IX(VV, SX(pV[XV], gX(fV, tV[XV])))), [0, 0, 0]);
-       return {
-         position: IX(XV, IV),
-         heading: PV.heading,
-         pitch: PV.pitch
+     function eU(UU, oU, yU, qU, RU) {
+       const DU = UU(yU, oU.enableDistantPicking);
+       return DU.intersectsSphere(qU.LZU, RU) && DU.intersectsBox(qU.boundingBox, RU) ? DU : null
+     }
+ 
+     function lU(UU, oU, yU, qU, DU, VU) {
+       let MU = null;
+       const ZU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
+         TU = UU.cameraToUseForPointers || UU.activeCamera,
+         hU = nU.internalPickerForMesh || CU,
+         PU = hU === CU;
+       for (let kU = 0; kU < UU.meshes.length; kU++) {
+         const nU = UU.meshes[kU];
+         if (yU) {
+           if (!yU(nU, -1)) continue
+         } else if (!nU.isEnabled() || !nU.isVisible || !nU.ZC) continue;
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L673-L674` → after: `L553-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L553-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L553-L592) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L673-L674)

```diff
-     function pX(VV) {
-       return SX(IX(VV.min, VV.max), .5)
+     function sU(UU, oU, yU, qU) {
+       if (!kU.d) return null;
+       const DU = [],
+         VU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
+         MU = UU.cameraToUseForPointers || UU.activeCamera,
+         ZU = nU.internalPickerForMesh || CU,
+         TU = ZU === CU;
+       for (let kU = 0; kU < UU.meshes.length; kU++) {
+         const nU = UU.meshes[kU];
+         if (yU) {
+           if (!yU(nU, -1)) continue
+         } else if (!nU.isEnabled() || !nU.isVisible || !nU.ZC) continue;
+         const hU = VU && nU.isWorldMatrixCameraDependent(),
+           PU = nU.computeWorldMatrix(hU, MU);
+         if (nU.hasThinInstances && nU.cRU) {
+           if (ZU(null, oU, nU, PU, !0, !0, qU)) {
+ ... (24 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L677-L680` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L595-L598) · [Before (L677-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L677-L680)

```diff
-     function fX(VV) {
-       const XV = VX(VV),
-         PV = XX(VV.heading);
-       return [XV, PV, jX(XV, PV)]
+     function rU(UU, oU, yU, qU, DU, VU) {
+       if (!kU.d) return null;
+       const MU = lU(UU, (qU => (UU._tempPickingRay || (UU._tempPickingRay = TU.Zero()), PU(UU, oU, yU, qU, UU._tempPickingRay, VU || null), UU._tempPickingRay)), qU, DU, !0);
+       return MU && (MU.ray = hU(UU, oU, yU, RU.e.Identity(), VU || null)), MU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L683-L684` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L601-L603) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L683-L684)

```diff
-     function IX(VV, XV) {
-       return [VV[0] + XV[0], VV[1] + XV[1], VV[2] + XV[2]]
+     function aU(UU, oU, yU, qU, DU, VU, kU) {
+       const MU = lU(UU, ((qU, RU) => (UU._tempPickingRay || (UU._tempPickingRay = TU.Zero()), PU(UU, oU, yU, qU, UU._tempPickingRay, VU || null, !1, RU), UU._tempPickingRay)), qU, DU, !1, kU);
+       return MU && (MU.ray = hU(UU, oU, yU, RU.e.Identity(), VU || null)), MU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L687-L688` → after: `L606-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L606-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L606-L616) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L687-L688)

```diff
-     function SX(VV, XV) {
-       return [VV[0] * XV, VV[1] * XV, VV[2] * XV]
+     function OU(UU, oU, yU, qU, DU) {
+       const VU = lU(UU, (yU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = RU.e.Identity()), yU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = TU.Zero()), TU.TransformToRef(oU, UU._pickWithRayInverseMatrix … [truncated]
+       return VU && (VU.ray = oU), VU
+     }
+ 
+     function JU(UU, oU, yU, qU, RU, DU) {
+       return sU(UU, (qU => hU(UU, oU, yU, qU, RU || null)), qU, DU)
+     }
+ 
+     function GU(UU, oU, yU, qU) {
+       return sU(UU, (yU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = RU.e.Identity()), yU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = TU.Zero()), TU.TransformToRef(oU, UU._pickWithRayInverseMatrix, UU … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L692` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L620-L627) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L692)

```diff
-       return VV[0] * XV[0] + VV[1] * XV[1] + VV[2] * XV[2]
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
+         qU = arguments.length > 3 ? arguments[3] : void 0,
+         DU = arguments.length > 4 ? arguments[4] : void 0;
+       qU || (qU = UU.getWorldMatrix()), oU.length = yU, DU ? oU.origin.Av(DU) : oU.origin.Av(UU.position);
+       const VU = RU.l.cp[2];
+       VU.set(0, 0, UU._scene.useRightHandedSystem ? -1 : 1);
+       const kU = RU.l.cp[3];
+       return RU.q.TransformNormalToRef(VU, qU, kU), RU.q.NormalizeToRef(kU, oU.direction), oU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L696` → after: `L631-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L631-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/301.js#L631-L1092) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/301.js#L696)

```diff
-       return [VV[1] * XV[2] - VV[2] * XV[1], VV[2] * XV[0] - VV[0] * XV[2], VV[0] * XV[1] - VV[1] * XV[0]]
+       oU && (oU.prototype.getForwardRay = function() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
+           oU = arguments.length > 1 ? arguments[1] : void 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         return YU(this, new TU(RU.q.Zero(), RU.q.Zero(), UU), UU, oU, yU)
+       }, oU.prototype.getForwardRayToRef = function(UU) {
+         return YU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
+       }), UU && (ZU.c._IsPickingAvailable = !0, UU.prototype.createPickingRay = function(UU, oU, yU, qU) {
+         return hU(this, UU, oU, yU, qU, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
+       })
+     }
+     TU._TmpVector3 = (0, DU.c)(6, RU.q.Zero), TU._RayDistant = TU.Zero(), TU._Smallnum = 1e-8, TU._Rayl = 1e9
+   },
+   55996: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU.x
+ ... (446 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L4)

```diff
-   43544: (VV, XV, PV) => {
+   44455: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L9-L630` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L10-L24) · [Before (L9-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L630)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(43448),
-       IV = PV(39997),
-       SV = PV(39969),
-       gV = PV(43549),
-       jV = PV(41666),
-       ZV = PV(40011),
-       cV = PV(43221),
-       bV = PV(40991),
-       kV = PV(40643),
-       LV = PV(43296),
-       TV = PV(43358);
-     let wV = (() => {
-       var VV;
-       let XV, PV, ZV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV = gV.e,
- ... (606 more removed lines; see GitHub link above)
+     var qU, RU = yU(40012),
+       DU = yU(39975);
+     ! function(UU) {
+       UU[UU.CW = 0] = "CW", UU[UU.CCW = 1] = "CCW"
+     }(qU || (qU = {}));
+     class VU {
+       static Interpolate(UU, oU, yU, qU, RU) {
+         if (0 === UU) return 0;
+         const DU = 1 - 3 * qU + 3 * oU,
+           VU = 3 * qU - 6 * oU,
+           kU = 3 * oU;
+         let MU = UU;
+         for (let ZU = 0; ZU < 5; ZU++) {
+           const oU = MU * MU;
+           MU -= (DU * (oU * MU) + VU * oU + kU * MU - UU) * (1 / (3 * DU * oU + 2 * VU * MU + kU)), MU = Math.min(1, Math.max(0, MU))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L632` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L26) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L632)

```diff
-         gV.e.ParseAnimationRanges(pV, VV, XV)
+         return 3 * Math.pow(1 - MU, 2) * MU * yU + 3 * (1 - MU) * Math.pow(MU, 2) * RU + Math.pow(MU, 3)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L648-L659` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L30-L31) · [Before (L648-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L648-L659)

```diff
-       constructor(VV, XV, PV) {
-         this._cameraPosition = XV, this._behavior = PV, this.activeInput = !1, this.speed = 1, this.B5 = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const VV = this._scene.QL().getDeltaTime(),
-           XV = this._getEffectiveDeltaMs(VV);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.KXV(0), this.rotationDeltaCurrentFrame.KXV(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.IPV(this._calculateCurrentVelocity(this._p … [truncated]
-       }
-       resetRotationVelocity() {
-         this._rotationVelocity.KXV(0), this.rotationAccumulatedPixels.KXV(0)
+       constructor(UU) {
+         this._radians = UU, this._radians < 0 && (this._radians += 2 * Math.PI)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L661-L662` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L33-L34) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L661-L662)

```diff
-       resetPanVelocity() {
-         this._panVelocity.KXV(0), this.panAccumulatedPixels.KXV(0)
+       degrees() {
+         return 180 * this._radians / Math.PI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L664-L665` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L36-L37) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L664-L665)

```diff
-       resetZoomVelocity() {
-         this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
+       radians() {
+         return this._radians
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L667-L668` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L39-L42) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L667-L668)

```diff
-       get isInterpolating() {
-         return !!this._behavior?.isInterpolating
+       static BetweenTwoPoints(UU, oU) {
+         const yU = oU.subtract(UU),
+           qU = Math.atan2(yU.y, yU.x);
+         return new kU(qU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L670-L674` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L44-L51) · [Before (L670-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L670-L674)

```diff
-       getFrameIndependentDecay(VV) {
-         const XV = this._scene.QL().getDeltaTime(),
-           PV = this._getEffectiveDeltaMs(XV),
-           tV = 1e3 / this.referenceFrameRate;
-         return Math.pow(VV, PV / tV)
+       static BetweenTwoVectors(UU, oU) {
+         let yU = UU.lengthSquared() * oU.lengthSquared();
+         if (0 === yU) return new kU(Math.PI / 2);
+         yU = Math.sqrt(yU);
+         let qU = UU.dot(oU) / yU;
+         qU = (0, RU.Clamp)(qU, -1, 1);
+         const DU = Math.acos(qU);
+         return new kU(DU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L676-L679` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L53-L54) · [Before (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L676-L679)

```diff
-       getFrameIndependentInputScale(VV) {
-         const XV = 1 - VV;
-         if (XV <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(VV)) / XV
+       static FromRadians(UU) {
+         return new kU(UU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L681-L682` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L56-L57) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L681-L682)

```diff
-       _getEffectiveDeltaMs(VV) {
-         return VV > 0 ? VV : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       static FromDegrees(UU) {
+         return new kU(UU * Math.PI / 180)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L684-L694` → after: `L59-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L59-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L59-L71) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L684-L694)

```diff
-       _calculateCurrentVelocity(VV, XV, PV) {
-         let tV = VV;
-         const pV = this._scene.QL().getDeltaTime(),
-           fV = this._getEffectiveDeltaMs(pV);
-         if (0 === fV) return tV;
-         const IV = this.getFrameIndependentDecay(PV);
-         if (tV *= IV, 0 !== XV || this.activeInput) {
-           const VV = 1 - PV;
-           tV += XV / fV * (VV > 0 ? (1 - IV) / VV : 1)
-         } else Math.abs(tV) < 1e-6 && (tV = 0);
-         return tV
+     }
+     class MU {
+       constructor(UU, oU, yU) {
+         this.startPoint = UU, this.midPoint = oU, this.endPoint = yU;
+         const qU = Math.pow(oU.x, 2) + Math.pow(oU.y, 2),
+           RU = (Math.pow(UU.x, 2) + Math.pow(UU.y, 2) - qU) / 2,
+           VU = (qU - Math.pow(yU.x, 2) - Math.pow(yU.y, 2)) / 2,
+           MU = (UU.x - oU.x) * (oU.y - yU.y) - (oU.x - yU.x) * (UU.y - oU.y);
+         this.centerPoint = new DU.p((RU * (oU.y - yU.y) - VU * (UU.y - oU.y)) / MU, ((UU.x - oU.x) * VU - (oU.x - yU.x) * RU) / MU), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = kU.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         const ZU = this.startAngle.degrees();
+         let nU = kU.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
+           TU = kU.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
+         nU - ZU > 180 && (nU -= 360), nU - ZU < -180 && (nU += 360), TU - nU > 180 && (TU -= 360), TU - nU < -180 && (TU += 360), this.orientation = nU - ZU < 0 ? 0 : 1, this.angle = kU.FromDegrees(0 === this.orientation ? ZU - TU : TU - ZU)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L704-L718` → after: `L76-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L76-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L76-L97) · [Before (L704-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L704-L718)

```diff
-         this.inputMap = [], this.handlers = VV, this._createDefaultEntries = XV, this.resetInputMap()
-       }
-       resolveInteraction(VV, XV) {
-         for (const PV of this.inputMap)
-           if (PV.source === VV && this._entryMatches(PV, XV)) return PV;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(VV, XV, PV) {
-         const tV = this.inputMap;
-         for (let pV = 0; pV < tV.length; pV++) {
-           const fV = tV[pV];
-           if (fV.source === VV && fV.interaction === XV && this._entryConditionsMatch(fV, PV)) return fV
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new DU.p(UU, oU))
+       }
+       addLineTo(UU, oU) {
+         if (this.closed) return this;
+         const yU = new DU.p(UU, oU),
+           qU = this._points[this._points.length - 1];
+         return this._points.push(yU), this._length += yU.subtract(qU).length(), this
+       }
+       addArcTo(UU, oU, yU, qU) {
+         let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const VU = this._points[this._points.length - 1],
+           kU = new DU.p(UU, oU),
+           ZU = new DU.p(yU, qU),
+           nU = new MU(VU, kU, ZU);
+         let TU = nU.angle.radians() / RU;
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L721-L726` → after: `L101-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L101-L110) · [Before (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L721-L726)

```diff
-       getEntries(VV, XV, PV) {
-         const tV = [],
-           pV = this.inputMap;
-         for (let fV = 0; fV < pV.length; fV++) {
-           const IV = pV[fV];
-           IV.source === VV && IV.interaction === XV && this._entryConditionsMatch(IV, PV) && tV.push(IV)
+       addQuadraticCurveTo(UU, oU, yU, qU) {
+         let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const DU = (UU, oU, yU, qU) => (1 - UU) * (1 - UU) * oU + 2 * UU * (1 - UU) * yU + UU * UU * qU,
+           VU = this._points[this._points.length - 1];
+         for (let kU = 0; kU <= RU; kU++) {
+           const MU = kU / RU,
+             ZU = DU(MU, VU.x, UU, yU),
+             nU = DU(MU, VU.y, oU, qU);
+           this.addLineTo(ZU, nU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L728-L745` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L112) · [Before (L728-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L728-L745)

```diff
-         return tV
-       }
-       addEntry(VV) {
-         const XV = this._entrySpecificity(VV);
-         let PV = this.inputMap.length;
-         for (let tV = 0; tV < this.inputMap.length; tV++)
-           if (this._entrySpecificity(this.inputMap[tV]) < XV) {
-             PV = tV;
-             break
-           } this.inputMap.splice(PV, 0, VV)
-       }
-       setInteraction(VV, XV, PV) {
-         const tV = this.resolveInteraction(VV, XV);
-         return tV && this._entryCoversAllConditionsOf(tV, XV) ? (tV.interaction = PV, !0) : (this.addEntry({
-           source: VV,
-           ...XV ?? {},
- ... (2 more removed lines; see GitHub link above)
+         return this
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L747-L757` → after: `L114-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L114-L123) · [Before (L747-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L747-L757)

```diff
-       _entryCoversAllConditionsOf(VV, XV) {
-         if (!XV) return !0;
-         const PV = VV;
-         for (const tV of Object.keys(XV)) {
-           const VV = XV[tV];
-           if (void 0 !== VV)
-             if ("modifiers" === tV) {
-               const XV = PV.modifiers ?? {};
-               for (const PV of Object.keys(VV))
-                 if (void 0 !== VV[PV] && void 0 === XV[PV]) return !1
-             } else if (void 0 === PV[tV]) return !1
+       addBezierCurveTo(UU, oU, yU, qU, RU, DU) {
+         let VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const kU = (UU, oU, yU, qU, RU) => (1 - UU) * (1 - UU) * (1 - UU) * oU + 3 * UU * (1 - UU) * (1 - UU) * yU + 3 * UU * UU * (1 - UU) * qU + UU * UU * UU * RU,
+           MU = this._points[this._points.length - 1];
+         for (let ZU = 0; ZU <= VU; ZU++) {
+           const nU = ZU / VU,
+             TU = kU(nU, MU.x, UU, yU, RU),
+             hU = kU(nU, MU.y, oU, qU, DU);
+           this.addLineTo(TU, hU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L759` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L125) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L759)

```diff
-         return !0
+         return this
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L761-L766` → after: `L127-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L127-L147) · [Before (L761-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L761-L766)

```diff
-       setInteractions(VV, XV, PV) {
-         let tV = 0;
-         const pV = this.inputMap;
-         for (let fV = 0; fV < pV.length; fV++) {
-           const IV = pV[fV];
-           IV.source === VV && this._entryMatches(IV, XV) && (IV.interaction = PV, tV++)
+       isPointInside(UU) {
+         let oU = !1;
+         const yU = this._points.length;
+         for (let qU = yU - 1, RU = 0; RU < yU; qU = RU++) {
+           let yU = this._points[qU],
+             DU = this._points[RU],
+             VU = DU.x - yU.x,
+             kU = DU.y - yU.y;
+           if (Math.abs(kU) > Number.EPSILON) {
+             if (kU < 0 && (yU = this._points[RU], VU = -VU, DU = this._points[qU], kU = -kU), UU.y < yU.y || UU.y > DU.y) continue;
+             if (UU.y === yU.y && UU.x === yU.x) return !0;
+             {
+               const qU = kU * (UU.x - yU.x) - VU * (UU.y - yU.y);
+               if (0 === qU) return !0;
+               if (qU < 0) continue;
+               oU = !oU
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L770-L780` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L151-L152) · [Before (L770-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L770-L780)

```diff
-       _entryMatches(VV, XV) {
-         switch (VV.source) {
-           case "pointer":
-             return (void 0 === VV.button || VV.button === XV?.button) && this._matchModifiers(VV.modifiers, XV?.modifiers);
-           case "wheel":
-             return this._matchModifiers(VV.modifiers, XV?.modifiers);
-           case "touch":
-             return void 0 === VV.touchCount || VV.touchCount === XV?.touchCount;
-           case "keyboard":
-             return (void 0 === VV.key || (Array.isArray(VV.key) ? -1 !== VV.key.indexOf(XV?.key ?? -1) : VV.key === XV?.key)) && this._matchModifiers(VV.modifiers, XV?.modifiers)
-         }
+       close() {
+         return this.closed = !0, this
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L782-L796` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L154-L158) · [Before (L782-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L782-L796)

```diff
-       _entryConditionsMatch(VV, XV) {
-         if (!XV) return !0;
-         switch (VV.source) {
-           case "pointer":
-             return (!("button" in XV) || VV.button === XV.button) && (!("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers));
-           case "wheel":
-             return !("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers);
-           case "touch":
-             return !("touchCount" in XV) || VV.touchCount === XV.touchCount;
-           case "keyboard":
-             if ("key" in XV) {
-               if (void 0 === VV.key) return void 0 === XV.key;
-               if (void 0 === XV.key || (Array.isArray(VV.key) ? -1 === VV.key.indexOf(XV.key) : VV.key !== XV.key)) return !1
-             }
-             return !("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers)
+       length() {
+         let UU = this._length;
+         if (this.closed) {
+           const oU = this._points[this._points.length - 1];
+           UU += this._points[0].subtract(oU).length()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L799` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L162-L163) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L799)

```diff
-       _entrySpecificity(VV) {
+       area() {
+         const UU = this._points.length;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L801` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L165-L166) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L801)

```diff
-         return "button" in VV && void 0 !== VV.button && XV++, "key" in VV && void 0 !== VV.key && XV++, "touchCount" in VV && void 0 !== VV.touchCount && XV++, "modifiers" in VV && VV.modifiers && XV++, XV
+         for (let yU = UU - 1, qU = 0; qU < UU; yU = qU++) oU += this._points[yU].x * this._points[qU].y - this._points[qU].x * this._points[yU].y;
+         return .5 * oU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L803-L804` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L168-L169) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L803-L804)

```diff
-       _matchModifiers(VV, XV) {
-         return !VV || (void 0 === VV.ctrl || VV.ctrl === (XV?.ctrl ?? !1)) && ((void 0 === VV.shift || VV.shift === (XV?.shift ?? !1)) && (void 0 === VV.alt || VV.alt === (XV?.alt ?? !1)))
+       getPoints() {
+         return this._points
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L806-L833` → after: `L171-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L171-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L171-L183) · [Before (L806-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L806-L833)

```diff
-       _entryModifiersMatch(VV, XV) {
-         if (!XV) return !VV;
-         return void 0 !== XV.ctrl || void 0 !== XV.shift || void 0 !== XV.alt ? (void 0 === XV.ctrl || VV?.ctrl === XV.ctrl) && ((void 0 === XV.shift || VV?.shift === XV.shift) && (void 0 === XV.alt || VV?.alt === XV.alt)) : !VV || void 0 === VV.ctrl && void 0 === VV.shift && voi … [truncated]
-       }
-     }
-   },
-   43542: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => nV,
-       h: () => TV
-     });
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(43544),
-       IV = PV(39969),
-       SV = PV(39975),
- ... (12 more removed lines; see GitHub link above)
+       getPointAtLengthPosition(UU) {
+         if (UU < 0 || UU > 1) return DU.p.Zero();
+         const oU = UU * this.length();
+         let yU = 0;
+         for (let qU = 0; qU < this._points.length; qU++) {
+           const UU = (qU + 1) % this._points.length,
+             RU = this._points[qU],
+             VU = this._points[UU].subtract(RU),
+             kU = VU.length() + yU;
+           if (oU >= yU && oU <= kU) {
+             const UU = VU.normalize(),
+               qU = oU - yU;
+             return new DU.p(RU.x + UU.x * qU, RU.y + UU.y * qU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L835` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L185-L187) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L835)

```diff
-         }, (() => this._createDefaultInputMap()))
+           yU = kU
+         }
+         return DU.p.Zero()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L837-L853` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L189-L190) · [Before (L837-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L837-L853)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
-           source: "keyboard",
-           interaction: "translate"
-         }, {
-           source: "keyboard",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "translate"
- ... (1 more removed lines; see GitHub link above)
+       static StartingAt(UU, oU) {
+         return new ZU(UU, oU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L856-L1195` → after: `L193-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L193-L199) · [Before (L856-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L856-L1195)

```diff
-     const kV = IV.b.Zero(),
-       LV = IV.f.Identity();
-     let TV = (() => {
-         var VV;
-         let XV, PV, jV, ZV, cV = fV.e,
-           TV = [],
-           wV = [],
-           nV = [],
-           eV = [],
-           sV = [],
-           YV = [],
-           UV = [],
-           CV = [];
-         return VV = class extends cV {
-           get inertia() {
-             return this._targetInertia
- ... (324 more removed lines; see GitHub link above)
+     class nU {
+       static CreateQuadraticBezier(UU, oU, yU, qU) {
+         qU = qU > 2 ? qU : 3;
+         const RU = [],
+           VU = (UU, oU, yU, qU) => (1 - UU) * (1 - UU) * oU + 2 * UU * (1 - UU) * yU + UU * UU * qU;
+         for (let kU = 0; kU <= qU; kU++) RU.push(new DU.q(VU(kU / qU, UU.x, oU.x, yU.x), VU(kU / qU, UU.y, oU.y, yU.y), VU(kU / qU, UU.z, oU.z, yU.z)));
+         return new nU(RU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1197-L1199` → after: `L201-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L201-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L201-L206) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1197-L1199)

```diff
-       _cloneRenderTargetWrapper() {
-         let VV;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (VV = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), VV.texture.isReady = !0) : VV = super._cloneRenderTargetWrapper(), VV
+       static CreateCubicBezier(UU, oU, yU, qU, RU) {
+         RU = RU > 3 ? RU : 4;
+         const VU = [],
+           kU = (UU, oU, yU, qU, RU) => (1 - UU) * (1 - UU) * (1 - UU) * oU + 3 * UU * (1 - UU) * (1 - UU) * yU + 3 * UU * UU * (1 - UU) * qU + UU * UU * UU * RU;
+         for (let MU = 0; MU <= RU; MU++) VU.push(new DU.q(kU(MU / RU, UU.x, oU.x, yU.x, qU.x), kU(MU / RU, UU.y, oU.y, yU.y, qU.y), kU(MU / RU, UU.z, oU.z, yU.z, qU.z)));
+         return new nU(VU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1201-L1202` → after: `L208-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L208-L212) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1201-L1202)

```diff
-       _swapRenderTargetWrapper(VV) {
-         super._swapRenderTargetWrapper(VV), VV._framebuffer = this._framebuffer, VV._depthStencilBuffer = this._depthStencilBuffer, VV._MSAAFramebuffer = this._MSAAFramebuffer, VV._colorTextureArray = this._colorTextureArray, VV._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       static CreateHermiteSpline(UU, oU, yU, qU, RU) {
+         const VU = [],
+           kU = 1 / RU;
+         for (let MU = 0; MU <= RU; MU++) VU.push(DU.q.Hermite(UU, oU, yU, qU, MU * kU));
+         return new nU(VU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1204-L1215` → after: `L214-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L214-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L214-L233) · [Before (L1204-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1204-L1215)

```diff
-       createDepthStencilTexture() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           fV = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const VV = this._engine,
-             XV = VV._currentFramebuffer,
-             PV = this._context;
-           VV._bindUnboundFramebuffer(this._framebuffer), PV.framebufferRenderbuffer(PV.FRAMEBUFFER, PV.DEPTH_STENCIL_ATTACHMENT, PV.RENDERBUFFER, null), PV.framebufferRenderbuffer(PV.FRAMEBUFFER, PV.DEPTH_ATTACHMENT, PV.RENDERBUFFER, null), PV.framebufferRenderbuffer(PV.FRAMEBUFF … [truncated]
+       static CreateCatmullRomSpline(UU, oU, yU) {
+         const qU = [],
+           RU = 1 / oU;
+         let VU = 0;
+         if (yU) {
+           const yU = UU.length;
+           for (let kU = 0; kU < yU; kU++) {
+             VU = 0;
+             for (let MU = 0; MU < oU; MU++) qU.push(DU.q.CatmullRom(UU[kU % yU], UU[(kU + 1) % yU], UU[(kU + 2) % yU], UU[(kU + 3) % yU], VU)), VU += RU
+           }
+           qU.push(qU[0])
+         } else {
+           const yU = [];
+           yU.push(UU[0].clone()), yU.push(...UU), yU.push(UU[UU.length - 1].clone());
+           let kU = 0;
+           for (; kU < yU.length - 3; kU++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1217` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L235) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1217)

```diff
-         return super.createDepthStencilTexture(VV, XV, PV, tV, pV, fV)
+         return new nU(qU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1219-L1241` → after: `L237-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L237-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L237-L262) · [Before (L1219-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1219-L1241)

```diff
-       shareDepth(VV) {
-         super.shareDepth(VV);
-         const XV = this._context,
-           PV = this._depthStencilBuffer,
-           tV = VV._MSAAFramebuffer || VV._framebuffer,
-           pV = this._engine;
-         VV._depthStencilBuffer && VV._depthStencilBuffer !== PV && XV.deleteRenderbuffer(VV._depthStencilBuffer), VV._depthStencilBuffer = PV;
-         const fV = VV._generateStencilBuffer ? XV.DEPTH_STENCIL_ATTACHMENT : XV.DEPTH_ATTACHMENT;
-         pV._bindUnboundFramebuffer(tV), XV.framebufferRenderbuffer(XV.FRAMEBUFFER, fV, XV.RENDERBUFFER, PV), pV._bindUnboundFramebuffer(null)
-       }
-       _bindTextureRenderTarget(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           PV = arguments.length > 2 ? arguments[2] : void 0,
-           tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const pV = VV._hardwareTexture;
-         if (!pV) return;
- ... (7 more removed lines; see GitHub link above)
+       static ArcThru3Points(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
+           RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           VU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const kU = [],
+           MU = oU.subtract(UU),
+           ZU = yU.subtract(oU),
+           TU = UU.subtract(yU),
+           hU = DU.q.Cross(MU, ZU),
+           PU = hU.length();
+         if (PU < Math.pow(10, -8)) return new nU(kU);
+         const pU = MU.lengthSquared(),
+           mU = ZU.lengthSquared(),
+           CU = TU.lengthSquared(),
+           wU = hU.lengthSquared(),
+           KU = .5 * MU.length() * ZU.length() * TU.length() / PU,
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1243-L1250` → after: `L264-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L264-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L264-L269) · [Before (L1243-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1243-L1250)

```diff
-           const VV = this._context;
-           gV = VV["COLOR_ATTACHMENT" + XV + "_WEBGL"];
-           const fV = void 0 !== PV ? VV.TEXTURE_CUBE_MAP_POSITIVE_X + PV : VV.TEXTURE_2D;
-           VV.framebufferTexture2D(VV.FRAMEBUFFER, gV, fV, pV.underlyingResource, tV)
-         }
-         if (VV._autoMSAAManagement && this._MSAAFramebuffer) {
-           const VV = this._context;
-           IV._bindUnboundFramebuffer(this._MSAAFramebuffer), VV.framebufferRenderbuffer(VV.FRAMEBUFFER, gV, VV.RENDERBUFFER, pV.getMSAARenderBuffer())
+           const oU = 1 / qU;
+           let DU, VU = 0;
+           do {
+             DU = sU.add(rU.scale(KU * Math.cos(VU)).add(aU.scale(KU * Math.sin(VU)))), kU.push(DU), VU += oU
+           } while (!DU.equalsWithEpsilon(yU, KU * oU * 1.1));
+           kU.push(yU), RU && kU.push(UU)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1252` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L271) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1252)

```diff
-         IV._bindUnboundFramebuffer(SV)
+         return new nU(kU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1254-L1257` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L273-L274) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1254-L1257)

```diff
-       setTexture(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(VV, XV, PV), this._bindTextureRenderTarget(VV, XV)
+       constructor(UU) {
+         this._length = 0, this._points = UU, this._length = this._computeLength(UU)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1259-L1265` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L276-L277) · [Before (L1259-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1259-L1265)

```diff
-       setLayerAndFaceIndices(VV, XV) {
-         if (super.setLayerAndFaceIndices(VV, XV), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const PV = this._attachments?.length ?? this.textures.length;
-         for (let tV = 0; tV < PV; tV++) {
-           const VV = this.textures[tV];
-           VV && (VV.is2DArray || VV.is3D ? this._bindTextureRenderTarget(VV, tV, this.layerIndices[tV]) : VV.isCube ? this._bindTextureRenderTarget(VV, tV, this.faceIndices[tV]) : this._bindTextureRenderTarget(VV, tV))
-         }
+       getPoints() {
+         return this._points
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1267-L1273` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L279-L280) · [Before (L1267-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1267-L1273)

```diff
-       setLayerAndFaceIndex() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           XV = arguments.length > 1 ? arguments[1] : void 0,
-           PV = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(VV, XV, PV), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const tV = this.textures[VV];
-         tV.is2DArray || tV.is3D ? this._bindTextureRenderTarget(this.textures[VV], VV, this.layerIndices[VV]) : tV.isCube && this._bindTextureRenderTarget(this.textures[VV], VV, this.faceIndices[VV])
+       length() {
+         return this._length
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1275-L1278` → after: `L282-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L282-L287) · [Before (L1275-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1275-L1278)

```diff
-       resolveMSAATextures() {
-         const VV = this._engine,
-           XV = VV._currentFramebuffer;
-         VV._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), VV._bindUnboundFramebuffer(XV)
+       continue (UU) {
+         const oU = this._points[this._points.length - 1],
+           yU = this._points.slice(),
+           qU = UU.getPoints();
+         for (let RU = 1; RU < qU.length; RU++) yU.push(qU[RU].subtract(qU[0]).add(oU));
+         return new nU(yU)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1280-L1283` → after: `L289-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L289-L292) · [Before (L1280-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1280-L1283)

```diff
-       dispose() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const XV = this._context;
-         VV || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
+       _computeLength(UU) {
+         let oU = 0;
+         for (let yU = 1; yU < UU.length; yU++) oU += UU[yU].subtract(UU[yU - 1]).length();
+         return oU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1363` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L296) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1363)

```diff
-   43156: (VV, XV, PV) => {
+   41678: (UU, oU, yU) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1365` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L298) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1365)

```diff
-       d: () => tV.d
+       e: () => DU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1367-L1402` → after: `L300-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L300-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L300-L333) · [Before (L1367-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L1367-L1402)

```diff
-     var tV = PV(43165);
-     (0, PV(43298).d)();
-     var pV = PV(43178);
-     let fV = !1;
-     ! function() {
-       if (fV) return;
-       fV = !0;
-       const VV = new WeakMap,
-         XV = new WeakMap,
-         PV = new WeakMap,
-         tV = new WeakMap;
-       pV.ThinEngine.prototype.getAlphaToCoverage = function() {
-         return VV.get(this) ?? !1
-       }, pV.ThinEngine.prototype.setAlphaToCoverage = function(PV) {
-         (VV.get(this) !== PV || this._gl && XV.get(this) !== this._gl) && (VV.set(this, PV), this._gl && (PV ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), XV.set(this, this._gl)))
-       }, Object.defineProperty(pV.ThinEngine.prototype, "currentSampleCount", {
- ... (20 more removed lines; see GitHub link above)
+     var qU = yU(41680);
+     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(oU) : null;
+     class DU {
+       static DeepCopy(UU, oU, yU, DU) {
+         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const kU = function(UU) {
+           const oU = [];
+           do {
+             const yU = Object.getOwnPropertyNames(UU);
+             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return oU
+         }(UU);
+         for (const ZU of kU) {
+ ... (18 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2281` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L339) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L2281)

```diff
-   43311: (VV, XV, PV) => {
+   41680: (UU, oU, yU) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2283` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L341) · [Before (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L2283)

```diff
-       e: () => pV
+       d: () => qU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2287-L2373` → after: `L344-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L344-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L344-L368) · [Before (L2287-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L2287-L2373)

```diff
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(VV) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = VV, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, V … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
-       }
-       get isCube() {
-         return this._isCube
-       }
-       get isMulti() {
-         return this._isMulti
-       }
-       get is2DArray() {
- ... (71 more removed lines; see GitHub link above)
+       static _CheckLimit(UU, oU) {
+         let yU = qU._LogLimitOutputs[UU];
+         return yU ? yU.current++ : (yU = {
+           limit: oU,
+           current: 1
+         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const yU = qU._LogLimitOutputs[UU];
+         if (!yU || !qU.MessageLimitReached) return;
+         const RU = this._Levels[oU];
+         yU.current === yU.limit && qU[RU.name](qU.MessageLimitReached.replace(/%LIMIT%/g, "" + yU.limit).replace(/%TYPE%/g, RU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+         qU._LogCache = UU + qU._LogCache, qU.OnNewCacheEntry && qU.OnNewCacheEntry(UU)
+ ... (9 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2376-L7749` → after: `L371-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L371-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/302.js#L371-L408) · [Before (L2376-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/302.js#L2376-L7749)

```diff
-         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== XV && XV >= 0 && (this._layerIndices[VV] = XV), void 0 !== PV && PV >= 0 && (this._faceIndices[VV] = PV)
-       }
-       createDepthStencilTexture() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           fV = arguments.length > 5 ? arguments[5] : void 0;
-         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = PV, this._depthStencilTextureLabel = fV, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
-           bilinearFiltering: XV,
-           comparisonFunction: VV,
-           generateStencil: PV,
-           isCube: this._isCube,
-           samples: tV,
-           depthTextureFormat: pV,
- ... (5358 more removed lines; see GitHub link above)
+         const RU = Array.isArray(oU) ? oU[0] : oU;
+         if (void 0 !== yU && !qU._CheckLimit(RU, yU)) return;
+         const DU = qU._FormatMessage(RU),
+           VU = this._Levels[UU],
+           kU = Array.isArray(oU) ? oU.slice(1) : [];
+         VU.logFunc && VU.logFunc("BJS - " + DU, ...kU);
+         const MU = `<div style='color:${VU.color}'>${DU}</div><br>`;
+         qU._AddLogEntry(MU), qU._GenerateLimitMessage(RU, UU)
+       }
+       static get LogCache() {
+         return qU._LogCache
+       }
+       static ClearLogCache() {
+         qU._LogCache = "", qU._LogLimitOutputs = {}, qU.errorsCount = 0
+       }
+       static set LogLevels(UU) {
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L221) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   43483: (VV, XV, PV) => {
+   41808: (UU, oU, yU) => {
+     var qU = {
+       "./cape_cow_cream.png": 30059,
+       "./cape_cow_normal.png": 30063,
+       "./cape_creator_level1.png": 30069,
+       "./cape_creator_level2.png": 30075,
+       "./cape_creator_level3.png": 30080,
+       "./cape_none.png": 30085,
+       "./cape_pig.png": 30087,
+       "./cape_sheep.png": 30091,
+       "./cape_super.png": 30097,
+       "./cape_super_inverted.png": 30102,
+       "./cape_youtuber.png": 30108
+     };
+ 
+     function RU(UU) {
+ ... (202 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L7` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L224) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L7)

```diff
-       f: () => TV,
+       c: () => ZU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9` → after: `L226-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L226-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L226-L250) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9)

```diff
-       k: () => gV
+       j: () => VU
+     });
+     var qU = yU(236);
+     const RU = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
+       DU = "PetRoot";
+     let VU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       kU = RU;
+     new Map, new Map;
+ 
+     function MU(UU) {
+       var oU;
+       return null !== (oU = (0, qU.e)(VU, UU)) && void 0 !== oU ? oU : null
+     }
+ 
+     function ZU(UU) {
+       var oU;
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L11-L14` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L252-L255) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L11-L14)

```diff
-     var tV = PV(43267),
-       pV = PV(41666),
-       fV = PV(43405),
-       IV = PV(43305);
+     var qU = yU(236),
+       RU = yU(3444),
+       DU = yU(42159);
+     const VU = ["hat", "head"];
```
