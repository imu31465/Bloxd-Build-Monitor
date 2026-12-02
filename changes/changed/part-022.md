# Changed — Bundle Modifications Report (Part 022 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `22 / 83` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 27. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L357-L416` → after: `L11945-L11970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11945-L11970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11945-L11970) · [Before (L357-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L357-L416)

```diff
-           },
-           metadata: jV
-         }, SV, gV), jV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: jV
-         })
-       })(), VV
-     })();
-     SV.d.FreeCameraMouseInput = kV;
-     var LV = PV(43520);
-     let TV = (() => {
-       var VV;
-       let XV, PV, fV, IV = [],
-         SV = [],
- ... (44 more removed lines; see GitHub link above)
+           }
+           setupSiteApp(UU) {
+             const oU = this.apps[UU.id],
+               yU = () => {
+                 var yU;
+                 !oU.errored && this._bufferedInvocations.length && (rh.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${UU.id}`), this._bufferedInvocations.forEach((UU => this._runWithPreparedSiteAppElements((() => {
+                   var yU;
+                   return null === (yU = oU.processEvent) || void 0 === yU ? void 0 : yU.call(oU, UU)
+                 })))), oU.processedBuffer = !0), Object.values(this.apps).every((UU => UU.processedBuffer || UU.errored)) && (null === (yU = this._stopBuffering) || void 0 === yU || yU.call(this))
+               };
+             let qU = !1;
+             const RU = RU => {
+               oU.errored = !RU, oU.loaded = !0, rh.info(`Site app with id ${UU.id} ${RU?"loaded":"errored"}`), qU && yU()
+             };
+             try {
+               const {
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L418-L429` → after: `L11972-L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11972-L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11972-L11975) · [Before (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L418-L429)

```diff
-           },
-           metadata: jV
-         }, IV, SV), (0, tV.j)(null, null, PV, {
-           kind: "field",
-           name: "wheelPrecisionY",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelPrecisionY" in VV,
-             get: VV => VV.wheelPrecisionY,
-             set: (VV, XV) => {
-               VV.wheelPrecisionY = XV
+             if (qU && oU.loaded) try {
+               yU()
+             } catch (yU) {
+               rh.error(`Error while processing buffered events PostHog app with config id ${UU.id}`, yU), oU.errored = !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L431-L442` → after: `L11977-L11997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11977-L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11977-L11997) · [Before (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L431-L442)

```diff
-           },
-           metadata: jV
-         }, gV, ZV), (0, tV.j)(null, null, fV, {
-           kind: "field",
-           name: "wheelPrecisionZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelPrecisionZ" in VV,
-             get: VV => VV.wheelPrecisionZ,
-             set: (VV, XV) => {
-               VV.wheelPrecisionZ = XV
+           }
+           _setupSiteApps() {
+             const UU = this.siteAppLoaders || [];
+             for (const oU of UU) this.apps[oU.id] = {
+               id: oU.id,
+               loaded: !1,
+               errored: !1,
+               processedBuffer: !1
+             };
+             for (const oU of UU) this.setupSiteApp(oU)
+           }
+           _onCapturedEvent(UU) {
+             if (0 === Object.keys(this.apps).length) return;
+             const oU = this.globalsForEvent(UU);
+             for (const yU of Object.values(this.apps)) try {
+               this._runWithPreparedSiteAppElements((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L444-L521` → after: `L11999-L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11999-L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11999-L12017) · [Before (L444-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L444-L521)

```diff
-           },
-           metadata: jV
-         }, kV, TV), jV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: jV
-         })
-       })(), VV
-     })();
-     var wV;
-     ! function(VV) {
-       VV[VV.MoveRelative = 0] = "MoveRelative", VV[VV.RotateRelative = 1] = "RotateRelative", VV[VV.MoveScene = 2] = "MoveScene"
-     }(wV || (wV = {}));
-     let nV = (() => {
-       var VV;
- ... (62 more removed lines; see GitHub link above)
+           }
+           onRemoteConfig(UU) {
+             var oU, yU, qU;
+             if (null === (oU = this.siteAppLoaders) || void 0 === oU ? void 0 : oU.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (UU => this._onCapturedEvent(UU)))) : void rh.error('PostHog site apps are disabled. Enable the "opt_ … [truncated]
+             if (null === (yU = this._stopBuffering) || void 0 === yU || yU.call(this), !UU.ok) return;
+             const RU = UU.config;
+             if (null === (qU = RU.siteApps) || void 0 === qU ? void 0 : qU.length)
+               if (this.isEnabled)
+                 for (const {
+                     id: kU,
+                     url: MU
+                   }
+                   of RU.siteApps) {
+                   var DU, VU;
+                   Zy[`__$$ph_site_app_${kU}`] = this._instance, null === (DU = Zy.__PosthogExtensions__) || void 0 === DU || null === (VU = DU.loadSiteApp) || void 0 === VU || VU.call(DU, this._instance, MU, (UU => {
+                     if (UU) return rh.error(ah + kU, UU)
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L523-L529` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12019-L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12019-L12053) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.KXV(0), this._rotateRelative.KXV(0), this._moveScene.KXV(0), this._updateCamera(), this.camera.xJ().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const VV = fV.b.Zero();
-           this.camera.getViewMatrix().invertToRef(VV);
-           const XV = fV.o.Zero();
-           fV.o.TransformNormalToRef(this._moveRelative, VV, XV), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(XV), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+       },
+       gP = {
+         tracingHeaders: class {
+           constructor(UU) {
+             this._instance = UU, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const UU = this._syncHostnamesForPatch();
+               var oU, yU;
+               UU ? (Oy(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (oU = Zy.__PosthogExtensions__) || void 0 === oU || null === (oU = oU.tracingHeadersPatchFns) || void 0 === oU ? void 0 : oU._patchXHR(UU, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(UU) {
+             var oU, yU, qU;
+             (null === (oU = Zy.__PosthogExtensions__) || void 0 === oU ? void 0 : oU.tracingHeadersPatchFns) ? UU(): null === (yU = Zy.__PosthogExtensions__) || void 0 === yU || null === (qU = yU.loadExternalDependency) || void 0 === qU || qU.call(yU, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L531-L532` → after: `L12055-L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12055-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12055-L12084) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+       },
+       LP = eR({
+         surveys: class extends Yh {
+           constructor(UU) {
+             var oU;
+             super(new Nh(UU), (oU = UU, {
+               get projectToken() {
+                 return oU.config.token
+               },
+               kv: new xh(oU)
+             })), this._instance = UU
+           }
+           _sendSurveysRequest(UU, oU) {
+             const yU = oU.query ? Gn(UU, oU.query) : UU;
+             return new Promise((UU => {
+               var qU;
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L534-L546` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12086-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12086-L12090) · [Before (L534-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L534-L546)

```diff
-         _updateCameraProperty(VV, XV, PV) {
-           if (0 === VV) return;
-           if (null === XV || null === PV) return;
-           let tV = null;
-           switch (XV) {
-             case wV.MoveRelative:
-               tV = this._moveRelative;
-               break;
-             case wV.RotateRelative:
-               tV = this._rotateRelative;
-               break;
-             case wV.MoveScene:
-               tV = this._moveScene
+       }, bP),
+       IP = {
+         toolbar: class {
+           constructor(UU) {
+             this.instance = UU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L548-L605` → after: `L12092-L12124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12092-L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12092-L12124) · [Before (L548-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L548-L605)

```diff
-           switch (PV) {
-             case 0:
-               tV.set(VV, 0, 0);
-               break;
-             case 1:
-               tV.set(0, VV, 0);
-               break;
-             case 2:
-               tV.set(0, 0, VV)
-           }
-         }
-       }, (() => {
-         const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(kV[Symbol.metadata] ?? null) : void 0;
-         XV = [(0, pV.K)()], PV = [(0, pV.K)()], IV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], (0, tV.j)(VV, null, XV, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
- ... (42 more removed lines; see GitHub link above)
+           _setToolbarState(UU) {
+             Zy.ph_toolbar_state = UU
+           }
+           _getToolbarState() {
+             var UU;
+             return null !== (UU = Zy.ph_toolbar_state) && void 0 !== UU ? UU : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var qU, RU;
+             if (cV(this.instance.config)) return !1;
+ ... (17 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L607-L617` → after: `L12126-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12126-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12126-L12152) · [Before (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L607-L617)

```diff
-           },
-           metadata: fV
-         }, null, LV), (0, tV.j)(VV, null, gV, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelYRotateRelative" in VV,
-             set: (VV, XV) => {
-               VV.wheelYRotateRelative = XV
+           }
+           _callLoadToolbar(UU) {
+             const oU = Zy.ph_load_toolbar || Zy.ph_load_editor;
+             !Qy(oU) && sy(oU) ? oU(UU, this.instance) : th.warn("No toolbar load function found")
+           }
+           loadToolbar(UU) {
+             const oU = !!(null == oy ? void 0 : oy.getElementById("__POSTHOG_TOOLBAR__"));
+             if (!io || oU) return !1;
+             const yU = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
+               qU = eR(eR({
+                 token: this.instance.config.token
+               }, UU), {}, {
+                 apiURL: this.instance.requestRouter.endpointFor("ui")
+               }, yU ? {
+                 instrument: !1
+               } : {});
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L619-L629` → after: `L12154-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12154-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12154-L12207) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L619-L629)

```diff
-           },
-           metadata: fV
-         }, null, LV), (0, tV.j)(VV, null, jV, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelZRotateRelative" in VV,
-             set: (VV, XV) => {
-               VV.wheelZRotateRelative = XV
+             return !0
+           }
+           _loadEditor(UU) {
+             return this.loadToolbar(UU)
+           }
+           maybeLoadEditor() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(UU, oU, yU)
+           }
+         }
+       },
+       BP = eR({
+         experiments: class UU {
+           get _config() {
+ ... (38 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L631-L641` → after: `L12209-L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12209-L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12209-L12217) · [Before (L631-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L631-L641)

```diff
-           },
-           metadata: fV
-         }, null, LV), (0, tV.j)(VV, null, ZV, {
-           kind: "setter",
-           name: "wheelXMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelXMoveScene" in VV,
-             set: (VV, XV) => {
-               VV.wheelXMoveScene = XV
+           }
+           previewWebExperiment() {
+             const oU = UU.getWindowLocation();
+             if (null == oU ? void 0 : oU.search) {
+               const yU = IM(null == oU ? void 0 : oU.search, "__experiment_id"),
+                 qU = IM(null == oU ? void 0 : oU.search, "__experiment_variant");
+               yU && qU && (UU._logInfo(`previewing web experiments ${yU} && ${qU}`), this.getWebExperiments((UU => {
+                 this._showPreviewWebExperiment(parseInt(yU), qU, UU)
+               }), !1, !0))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L643-L653` → after: `L12219-L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12219-L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12219-L12248) · [Before (L643-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L643-L653)

```diff
-           },
-           metadata: fV
-         }, null, LV), (0, tV.j)(VV, null, cV, {
-           kind: "setter",
-           name: "wheelYMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelYMoveScene" in VV,
-             set: (VV, XV) => {
-               VV.wheelYMoveScene = XV
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(UU, oU, yU) {
+             if (this._config.disable_web_experiments && !yU) return UU([]);
+             const qU = this._instance.get_property("$web_experiments");
+             if (qU && !oU) return UU(qU);
+             this._instance._send_request({
+               url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
+               method: "GET",
+               timestampMode: "query",
+               callback: oU => UU(200 === oU.statusCode && oU.json && oU.json.experiments || [])
+             })
+           }
+           _showPreviewWebExperiment(oU, yU, qU) {
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L655-L665` → after: `L12250-L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12250-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12250-L12265) · [Before (L655-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L655-L665)

```diff
-           },
-           metadata: fV
-         }, null, LV), (0, tV.j)(VV, null, bV, {
-           kind: "setter",
-           name: "wheelZMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelZMoveScene" in VV,
-             set: (VV, XV) => {
-               VV.wheelZMoveScene = XV
+             return !1
+           }
+           static getWindowLocation() {
+             return null == io ? void 0 : io.location
+           }
+           static _matchUTMConditions(UU) {
+             var oU;
+             if (Qy(UU.conditions) || Qy(null === (oU = UU.conditions) || void 0 === oU ? void 0 : oU.utm)) return !0;
+             const yU = EM();
+             if (yU.utm_source) {
+               var qU, RU, DU, VU, kU, MU, ZU, nU;
+               const oU = !(null === (qU = UU.conditions) || void 0 === qU || null === (qU = qU.utm) || void 0 === qU ? void 0 : qU.utm_campaign) || (null === (RU = UU.conditions) || void 0 === RU || null === (RU = RU.utm) || void 0 === RU ? void 0 : RU.utm_campaign) == yU.utm_cam … [truncated]
+                 TU = !(null === (DU = UU.conditions) || void 0 === DU || null === (DU = DU.utm) || void 0 === DU ? void 0 : DU.utm_source) || (null === (VU = UU.conditions) || void 0 === VU || null === (VU = VU.utm) || void 0 === VU ? void 0 : VU.utm_source) == yU.utm_source,
+                 hU = !(null === (kU = UU.conditions) || void 0 === kU || null === (kU = kU.utm) || void 0 === kU ? void 0 : kU.utm_medium) || (null === (MU = UU.conditions) || void 0 === MU || null === (MU = MU.utm) || void 0 === MU ? void 0 : MU.utm_medium) == yU.utm_medium,
+                 PU = !(null === (ZU = UU.conditions) || void 0 === ZU || null === (ZU = ZU.utm) || void 0 === ZU ? void 0 : ZU.utm_term) || (null === (nU = UU.conditions) || void 0 === nU || null === (nU = nU.utm) || void 0 === nU ? void 0 : nU.utm_term) == yU.utm_term;
+               return oU && hU && PU && TU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L667-L713` → after: `L12267-L12282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12267-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12267-L12282) · [Before (L667-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L667-L713)

```diff
-           },
-           metadata: fV
-         }, null, LV), fV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: fV
-         })
-       })(), VV
-     })();
-     SV.d.FreeCameraMouseWheelInput = nV;
-     let eV = (() => {
-       var VV;
-       let XV, PV, IV = [],
-         SV = [],
-         gV = [],
- ... (31 more removed lines; see GitHub link above)
+             return !1
+           }
+           static _logInfo(UU) {
+             for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
+             tV.info(`[WebExperiments] ${UU}`, yU)
+           }
+           _applyTransforms(oU, yU, qU) {
+             this._is_bot() ? UU._logInfo(qP) : "control" !== yU ? qU.forEach((qU => {
+               if (qU.selector) {
+                 var RU;
+                 UU._logInfo(`applying transform of variant ${yU} for experiment ${oU} `, qU);
+                 const DU = null === (RU = document) || void 0 === RU ? void 0 : RU.querySelectorAll(qU.selector);
+                 null == DU || DU.forEach((UU => {
+                   const oU = UU;
+                   qU.html && (oU.innerHTML = qU.html), qU.css && oU.setAttribute("style", qU.css)
+                 }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L715-L717` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12284) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L715-L717)

```diff
-             }), this._observer = this.camera.xJ()._inputManager._addCameraPointerObserver(this._pointerInput, bV.e.POINTERDOWN | bV.e.POINTERUP | bV.e.POINTERMOVE), this._onLostFocus) {
-             const VV = this.camera.QL().getInputElement();
-             VV && VV.addEventListener("blur", this._onLostFocus)
+             })) : UU._logInfo("Control variants leave the page unmodified.")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L719-L726` → after: `L12286-L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12286-L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12286-L12287) · [Before (L719-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L719-L726)

```diff
-         }
-         detachControl() {
-           if (this._pointerInput) {
-             if (this._observer && (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const VV = this.camera.QL().getInputElement();
-               VV && VV.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
-             }
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           _is_bot() {
+             return Uy && this._instance ? oT(Uy, this._config.custom_blocked_useragents) : void 0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L729-L836` → after: `L12290-L12294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12290-L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12290-L12294) · [Before (L729-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L729-L836)

```diff
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const VV = this.camera,
-             XV = VV.movement.input,
-             PV = XV.getEntry("touch", "rotate"),
-             tV = XV.getEntry("touch", "translate"),
-             pV = VV._calculateHandednessMultiplier(),
-             IV = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
-           if (PV) {
-             const XV = PV.sensitivity ?? 1 / this.touchAngularSensibility;
-             VV.cameraRotation.y = this._offsetX * pV * XV, IV && (VV.cameraRotation.x = -this._offsetY * pV * XV)
-           }
-           if (!IV && tV) {
-             const XV = VV._computeLocalCameraSpeed(),
-               PV = tV.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
- ... (92 more removed lines; see GitHub link above)
+       }, bP),
+       jP = {
+         conversations: class {
+           constructor(UU) {
+             this._instance = UU, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L838-L840` → after: `L12296-L12297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12296-L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12296-L12297) · [Before (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L838-L840)

```diff
-           set angularSensibility(VV) {
-             const XV = this.inputs.attached.mouse;
-             XV && (XV.angularSensibility = VV)
+           initialize() {
+             this.loadIfEnabled()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L842-L844` → after: `L12299-L12303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12299-L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12299-L12303) · [Before (L842-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L842-L844)

```diff
-           get keysUp() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysUp : []
+           onRemoteConfig(UU) {
+             if (this._instance.config.disable_conversations) return;
+             if (this._remoteConfigSuccessful = UU.ok, !UU.ok) return;
+             const oU = UU.config.conversations;
+             Qy(oU) || (by(oU) ? this._isConversationsEnabled = oU : (this._isConversationsEnabled = oU.enabled, this._remoteConfig = oU), this.loadIfEnabled())
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L846-L848` → after: `L12305-L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12305-L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12305-L12307) · [Before (L846-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L846-L848)

```diff
-           set keysUp(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysUp = VV)
+           reset() {
+             var UU;
+             null === (UU = this._conversationsManager) || void 0 === UU || UU.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L850-L852` → after: `L12309-L12330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12309-L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12309-L12330) · [Before (L850-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L850-L852)

```diff
-           get keysUpward() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysUpward : []
+           loadIfEnabled() {
+             if (this._conversationsManager) return;
+             if (this._isInitializing) return;
+             if (this._instance.config.disable_conversations) return;
+             if (cV(this._instance.config)) return;
+             if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
+             const UU = null == Zy ? void 0 : Zy.__PosthogExtensions__;
+             if (UU && !Oy(this._isConversationsEnabled) && this._isConversationsEnabled)
+               if (this._remoteConfig && this._remoteConfig.token) {
+                 this._isInitializing = !0;
+                 try {
+                   const oU = UU.initConversations;
+                   if (oU) return this._completeInitialization(oU), void(this._isInitializing = !1);
+                   const yU = UU.loadExternalDependency;
+                   if (!yU) return void this._handleLoadError(Io);
+                   yU(this._instance, "conversations", (oU => {
+ ... (6 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L854-L856` → after: `L12332-L12337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12332-L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12332-L12337) · [Before (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L854-L856)

```diff
-           set keysUpward(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysUpward = VV)
+           _completeInitialization(UU) {
+             if (this._remoteConfig) try {
+               this._conversationsManager = UU(this._remoteConfig, this._instance), this._loadFailed = !1, DP.info("Conversations loaded successfully")
+             } catch (UU) {
+               this._handleLoadError("Error completing conversations initialization", UU)
+             } else DP.error("Cannot complete initialization: remote config is null")
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L858-L860` → after: `L12339-L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12339-L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12339-L12340) · [Before (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L858-L860)

```diff
-           get keysDown() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysDown : []
+           _handleLoadError(UU, oU) {
+             DP.error(UU, oU), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L862-L864` → after: `L12342-L12343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12342-L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12342-L12343) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L862-L864)

```diff
-           set keysDown(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysDown = VV)
+           show() {
+             this._conversationsManager ? this._conversationsManager.show() : DP.warn("Conversations not loaded yet.")
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L866-L868` → after: `L12345-L12346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12345-L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12345-L12346) · [Before (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L866-L868)

```diff
-           get keysDownward() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysDownward : []
+           hide() {
+             this._conversationsManager && this._conversationsManager.hide()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L870-L872` → after: `L12348-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12348-L12349) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L870-L872)

```diff
-           set keysDownward(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysDownward = VV)
+           isAvailable() {
+             return !0 === this._isConversationsEnabled && !Yy(this._conversationsManager)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L874-L876` → after: `L12351-L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12351-L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12351-L12352) · [Before (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L874-L876)

```diff
-           get keysLeft() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysLeft : []
+           getUnavailableReason() {
+             return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : cV(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === thi … [truncated]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L878-L880` → after: `L12354-L12356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12354-L12356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12354-L12356) · [Before (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L878-L880)

```diff
-           set keysLeft(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysLeft = VV)
+           isVisible() {
+             var UU, oU;
+             return null !== (UU = null === (oU = this._conversationsManager) || void 0 === oU ? void 0 : oU.isVisible()) && void 0 !== UU && UU
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L882-L884` → after: `L12358-L12362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12358-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12358-L12362) · [Before (L882-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L882-L884)

```diff
-           get keysRight() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysRight : []
+           sendMessage(UU, oU, yU) {
+             var qU = this;
+             return dy((function*() {
+               return qU._conversationsManager ? qU._conversationsManager.sendMessage(UU, oU, yU) : (DP.warn(VP), null)
+             }))()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L886-L888` → after: `L12364-L12368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12364-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12364-L12368) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L886-L888)

```diff
-           set keysRight(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysRight = VV)
+           getMessages(UU, oU) {
+             var yU = this;
+             return dy((function*() {
+               return yU._conversationsManager ? yU._conversationsManager.getMessages(UU, oU) : (DP.warn(VP), null)
+             }))()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L890-L892` → after: `L12370-L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12370-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12370-L12374) · [Before (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L890-L892)

```diff
-           get keysRotateLeft() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysRotateLeft : []
+           markAsRead(UU) {
+             var oU = this;
+             return dy((function*() {
+               return oU._conversationsManager ? oU._conversationsManager.markAsRead(UU) : (DP.warn(VP), null)
+             }))()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L894-L896` → after: `L12376-L12380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12376-L12380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12376-L12380) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L894-L896)

```diff
-           set keysRotateLeft(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysRotateLeft = VV)
+           getTickets(UU) {
+             var oU = this;
+             return dy((function*() {
+               return oU._conversationsManager ? oU._conversationsManager.getTickets(UU) : (DP.warn(VP), null)
+             }))()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L898-L900` → after: `L12382-L12386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12382-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12382-L12386) · [Before (L898-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L898-L900)

```diff
-           get keysRotateRight() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysRotateRight : []
+           requestRestoreLink(UU) {
+             var oU = this;
+             return dy((function*() {
+               return oU._conversationsManager ? oU._conversationsManager.requestRestoreLink(UU) : (DP.warn(VP), null)
+             }))()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L902-L904` → after: `L12388-L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12388-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12388-L12392) · [Before (L902-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L902-L904)

```diff
-           set keysRotateRight(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysRotateRight = VV)
+           restoreFromToken(UU) {
+             var oU = this;
+             return dy((function*() {
+               return oU._conversationsManager ? oU._conversationsManager.restoreFromToken(UU) : (DP.warn(VP), null)
+             }))()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L906-L908` → after: `L12394-L12398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12394-L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12394-L12398) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L906-L908)

```diff
-           get keysRotateUp() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysRotateUp : []
+           restoreFromUrlToken() {
+             var UU = this;
+             return dy((function*() {
+               return UU._conversationsManager ? UU._conversationsManager.restoreFromUrlToken() : (DP.warn(VP), null)
+             }))()
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L910-L912` → after: `L12400-L12402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12400-L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12400-L12402) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L910-L912)

```diff
-           set keysRotateUp(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysRotateUp = VV)
+           getCurrentTicketId() {
+             var UU, oU;
+             return null !== (UU = null === (oU = this._conversationsManager) || void 0 === oU ? void 0 : oU.getCurrentTicketId()) && void 0 !== UU ? UU : null
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L914-L916` → after: `L12404-L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12404-L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12404-L12406) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L914-L916)

```diff
-           get keysRotateDown() {
-             const VV = this.inputs.attached.keyboard;
-             return VV ? VV.keysRotateDown : []
+           getWidgetSessionId() {
+             var UU, oU;
+             return null !== (UU = null === (oU = this._conversationsManager) || void 0 === oU ? void 0 : oU.getWidgetSessionId()) && void 0 !== UU ? UU : null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L918-L920` → after: `L12408-L12410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12408-L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12408-L12410) · [Before (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L918-L920)

```diff
-           set keysRotateDown(VV) {
-             const XV = this.inputs.attached.keyboard;
-             XV && (XV.keysRotateDown = VV)
+           _onIdentityChanged() {
+             var UU;
+             null === (UU = this._conversationsManager) || void 0 === UU || UU.setIdentity()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L922` → after: `L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12412) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L922)

```diff
-           constructor(VV, XV, PV) {
+           _onIdentityCleared() {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L924-L927` → after: `L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12414) · [Before (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L924-L927)

```diff
-             super(VV, XV, PV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), pV = this, this.ellipsoid = (0, tV.k)(this, cV, new fV.o(.5, 1, .5)), this.ellipsoidOffset = ((0, tV.k)(this, bV), (0, tV.k)(this, kV, new fV.o(0, 0, 0))), this.checkCollisions = (( … [truncated]
-               let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-               pV._newPosition.oB(XV), pV._newPosition.subtractToRef(pV._oldPosition, pV._diffPosition), pV._diffPosition.length() > EV.d.CollisionsEpsilon && (pV.position.addToRef(pV._diffPosition, pV._deferredPositionUpdate), pV._deferOnly ? pV._deferredUpdated = !0 : pV.positio … [truncated]
-             }, this.inputs = new lV(this), this.inputs.addKeyboard().addMouse()
+             null === (UU = this._conversationsManager) || void 0 === UU || UU.clearIdentity()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L929-L930` → after: `L12416-L12448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12416-L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12416-L12448) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L929-L930)

```diff
-           attachControl(VV, XV) {
-             XV = jV.i.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(XV)
+         }
+       },
+       SP = {
+         logs: class extends pP {
+           constructor(UU) {
+             super({
+               get() {
+                 var oU;
+                 return null == UU || null === (oU = UU.config) || void 0 === oU ? void 0 : oU.logs
+               },
+               captureHintKey: BU,
+               get remoteConfigWillArrive() {
+                 var oU, yU;
+                 return !(null === (oU = UU._shouldDisableFlags) || void 0 === oU ? void 0 : oU.call(UU)) || !!(null === (yU = Zy._POSTHOG_REMOTE_CONFIG) || void 0 === yU || null === (yU = yU[UU.config.token]) || void 0 === yU ? void 0 : yU.config)
+               }
+             }, (() => function(UU) {
+ ... (17 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L932-L933` → after: `L12450-L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12450-L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12450-L12451) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L932-L933)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this.cameraDirection = new fV.o(0, 0, 0), this.cameraRotation = new fV.n(0, 0)
+           get _isRequestReady() {
+             return this._instance.__loaded
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L935-L936` → after: `L12453-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12453-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12453-L12470) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L935-L936)

```diff
-           get collisionMask() {
-             return this._collisionMask
+           _getConsoleLoader() {
+             const UU = gV("[logs]"),
+               oU = null == Zy ? void 0 : Zy.__PosthogExtensions__;
+             if (!oU) return void UU.error("PostHog Extensions not found.");
+             const yU = oU.loadExternalDependency;
+             if (yU) return UU => {
+               yU(this._instance, "logs", (yU => {
+                 const qU = oU.logs;
+                 UU(yU, (null == qU ? void 0 : qU.initializeLogs) ? {
+                   initialize: UU => qU.initializeLogs(UU),
+                   replay(UU, oU) {
+                     var yU;
+                     return null === (yU = qU.replayConsoleBuffer) || void 0 === yU ? void 0 : yU.call(qU, UU, oU)
+                   }
+                 } : void 0)
+               }))
+ ... (2 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L938-L939` → after: `L12472-L12477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12472-L12477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12472-L12477) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L938-L939)

```diff
-           set collisionMask(VV) {
-             this._collisionMask = isNaN(VV) ? -1 : VV
+         }
+       },
+       dP = {
+         metrics: class {
+           constructor(UU) {
+             this._instance = UU, this._logger = gV("[metrics]"), this._disposed = !1
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L941-L947` → after: `L12479-L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12479-L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12479-L12480) · [Before (L941-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L941-L947)

```diff
-           _collideWithWorld(VV) {
-             let XV;
-             XV = this.parent ? fV.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, XV.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const PV = this.xJ().collisionCoordinator;
-             this._collider || (this._collider = PV.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
-             let tV = VV;
-             this.applyGravity && (tV = VV.add(this.xJ().gravity)), PV.getNewPosition(this._oldPosition, tV, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+           initialize() {
+             this.onConfigChange()
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L949-L950` → after: `L12482-L12516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12482-L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12482-L12516) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L949-L950)

```diff
-           _checkInputs() {
-             this._localDirection || (this._localDirection = fV.o.Zero(), this._transformedDirection = fV.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
+           onConfigChange() {
+             var UU;
+             if (this._disposed) return;
+             const oU = !!(null === (UU = this._instance.config.metrics) || void 0 === UU ? void 0 : UU.network);
+             oU && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (UU => {
+               let oU = !0;
+               const yU = () => oU ? (UU => {
+                   var oU;
+                   const yU = null === (oU = UU.config.metrics) || void 0 === oU ? void 0 : oU.network;
+                   return !0 === yU ? {} : yU || void 0
+                 })(UU) : void 0,
+                 qU = sP(UU, yU),
+                 RU = rP(UU, yU);
+               return () => {
+                 oU = !1, qU(), RU()
+               }
+ ... (19 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L952-L953` → after: `L12518-L12521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12518-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12518-L12521) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L952-L953)

```diff
-           set needMoveForGravity(VV) {
-             this._needMoveForGravity = VV
+           count(UU) {
+             let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+               yU = arguments.length > 2 ? arguments[2] : void 0;
+             this._getCore().count(UU, oU, yU)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L955-L956` → after: `L12523-L12524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12523-L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12523-L12524) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L955-L956)

```diff
-           get needMoveForGravity() {
-             return this._needMoveForGravity
+           gauge(UU, oU, yU) {
+             this._getCore().gauge(UU, oU, yU)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L958-L959` → after: `L12526-L12535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12526-L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12526-L12535) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L958-L959)

```diff
-           _decideIfNeedsToMove() {
-             return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
+           histogram(UU, oU, yU) {
+             this._getCore().histogram(UU, oU, yU)
+           }
+           flush(UU) {
+             if (!this._core) return Promise.resolve();
+             if (UU) {
+               const oU = this._core.drainWindow();
+               return oU && this._sendMetricsBatch(oU, UU), Promise.resolve()
+             }
+             return this._core.flush().catch((UU => this._logger.error("PostHog metrics flush failed:", UU)))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L961-L962` → after: `L12537-L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12537-L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12537-L12539) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L961-L962)

```diff
-           _updatePosition() {
-             this.checkCollisions && this.xJ().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+           reset() {
+             var UU;
+             null === (UU = this._core) || void 0 === UU || UU.reset()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L965-L994` → after: `L12542-L12637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12542-L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12542-L12637) · [Before (L965-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L965-L994)

```diff
-             this.inputs.clear(), super.dispose()
-           }
-           getClassName() {
-             return "FreeCamera"
-           }
-         }, (() => {
-           const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZV[Symbol.metadata] ?? null) : void 0;
-           XV = [(0, pV.G)()], PV = [(0, pV.G)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
-             kind: "field",
-             name: "ellipsoid",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "ellipsoid" in VV,
-               get: VV => VV.ellipsoid,
-               set: (VV, XV) => {
- ... (14 more removed lines; see GitHub link above)
+             var UU, oU;
+             this._disposed = !0, null === (UU = this._stopNetworkMetrics) || void 0 === UU || UU.call(this), this._stopNetworkMetrics = void 0, null === (oU = this._core) || void 0 === oU || oU.reset()
+           }
+           _createHost() {
+             const UU = this._instance,
+               oU = this;
+             return {
+               get isDisabled() {
+                 return !1
+               },
+               get optedOut() {
+                 return !UU.is_capturing()
+               },
+               _sendMetricsBatch: UU => oU._sendMetricsBatch(UU),
+               getLibraryId: () => DU.LIB_NAME,
+               getLibraryVersion: () => DU.LIB_VERSION
+ ... (80 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L996-L1007` → after: `L12639-L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12639-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12639-L12736) · [Before (L996-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L996-L1007)

```diff
-             },
-             metadata: fV
-           }, kV, LV), (0, tV.j)(null, null, SV, {
-             kind: "field",
-             name: "checkCollisions",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "checkCollisions" in VV,
-               get: VV => VV.checkCollisions,
-               set: (VV, XV) => {
-                 VV.checkCollisions = XV
+             })), UU.registerTool !== qU && (aP.set(UU, yU), this._isPatched = !0)
+           }
+           _wrapTool(UU, oU) {
+             if (!UU || !sy(UU.execute)) return UU;
+             const yU = UU.execute,
+               qU = this,
+               {
+                 tool: RU,
+                 injected: DU
+               } = function(UU, oU) {
+                 const yU = {
+                     intent: !1,
+                     model: !1
+                   },
+                   qU = UU.inputSchema;
+                 if (! function(UU) {
+ ... (82 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1009-L1020` → after: `L12738-L12764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12738-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12738-L12764) · [Before (L1009-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L1009-L1020)

```diff
-             },
-             metadata: fV
-           }, TV, wV), (0, tV.j)(null, null, gV, {
-             kind: "field",
-             name: "applyGravity",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "applyGravity" in VV,
-               get: VV => VV.applyGravity,
-               set: (VV, XV) => {
-                 VV.applyGravity = XV
+             }), RU
+           }
+           _captureToolCall(UU, oU, yU, qU, RU) {
+             const DU = Date.now() - yU.getTime();
+             for (const VU of UU.instances) {
+               const kU = GP(VU.config.capture_webmcp);
+               if (kU) try {
+                 VU.capture("$mcp_tool_call", eR(eR({
+                   $mcp_source: "posthog_mcp_analytics",
+                   $mcp_interface: "webmcp",
+                   $mcp_tool_name: oU.name,
+                   $mcp_resource_name: oU.name,
+                   $mcp_tool_description: oU.description,
+                   $mcp_server_name: null == yy ? void 0 : yy.hostname,
+                   $mcp_duration_ms: DU,
+                   $mcp_is_error: qU
+ ... (11 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1022-L1033` → after: `L12766-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12766-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L12766-L12783) · [Before (L1022-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L1022-L1033)

```diff
-             },
-             metadata: fV
-           }, nV, eV), fV && Object.defineProperty(VV, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: fV
-           })
-         })(), VV
-       })(),
-       KV = !1;
-     KV || (KV = !0, (0, OV.g)("BABYLON.FreeCamera", FV))
+             }
+           }
+         }
+       };
+     WT.__defaultExtensionClasses = eR({}, eR(eR(eR(eR(eR(eR(eR(eR(eR(eR(eR(eR(eR(eR({}, bP), xP), NP), zP), vP), tP), LP), gP), IP), BP), jP), SP), dP), uP));
+     const XP = function() {
+       DU.SDK_DIST_CHANNEL = "npm";
+       const UU = YT[jT] = new WT;
+       return function() {
+         function UU() {
+           UU.done || (UU.done = !0, In = !1, IV(YT, (function(UU) {
+             UU._dom_loaded()
+           })))
+         }(null == oy ? void 0 : oy.addEventListener) ? "complete" === oy.readyState ? UU() : WV(oy, "DOMContentLoaded", UU, {
+           capture: !1
+         }): io && tV.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   43582: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => bV
+   43200: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       playDocsSound: () => MU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L43` → after: `L8-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L71) · [Before (L8-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L43)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(39969),
-       IV = PV(40089),
-       SV = PV(43549),
-       gV = PV(43472),
-       jV = PV(40011),
-       ZV = PV(43531),
-       cV = PV(43358);
-     let bV = (() => {
-       var VV, XV;
-       let PV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV = SV.e,
-         OV = [],
-         FV = [],
-         KV = [],
-         rV = [],
- ... (20 more removed lines; see GitHub link above)
+     var qU = yU(6353),
+       RU = yU(39243),
+       DU = yU(1449),
+       VU = yU(39252);
+     const kU = new Map;
+ 
+     function MU(UU, oU, yU, MU, ZU) {
+       let nU, TU = 0;
+       if (oU) nU = new qU.Howl({
+         src: [`${DU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
+         html5: !0,
+         volume: yU
+       });
+       else {
+         const oU = (0, RU.v)(UU);
+         TU = oU.ms / 1e3, nU = kU.get(UU), nU || (nU = new qU.Howl({
+ ... (48 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L6)

```diff
-   44186: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => oV
+   43212: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => XU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L816` → after: `L8-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L8-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L144) · [Before (L8-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L816)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(39997),
-       IV = PV(39969),
-       SV = PV(40003),
-       gV = PV(43549),
-       jV = PV(43717),
-       ZV = PV(43506),
-       cV = PV(43247),
-       bV = PV(39975);
-     class kV {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
- ... (793 more removed lines; see GitHub link above)
+     yU(7922);
+     var qU = yU(68),
+       RU = yU(43215),
+       DU = yU(43468),
+       VU = yU(43575),
+       kU = yU(43623),
+       MU = yU(43636),
+       ZU = yU(40080),
+       nU = yU(39972),
+       TU = yU(43776),
+       hU = yU(43829),
+       PU = (yU(43862), yU(1477)),
+       pU = yU(224),
+       mU = yU(1440),
+       CU = yU(21),
+       wU = yU(4404),
+ ... (121 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L818-L851` → after: `L146-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L146-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L146-L249) · [Before (L818-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L818-L851)

```diff
-               } else if (-1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysReset.indexOf(PV.keyCode) || -1 !== this.keysZoomIn.indexOf(PV.k … [truncated]
-               const XV = this._keys.indexOf(PV.keyCode);
-               XV >= 0 && this._keys.splice(XV, 1), PV.preventDefault && (VV || PV.preventDefault())
-             }
-           })))
-         }
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const VV = this.camera,
-               XV = VV.movement.input;
-             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
-             const PV = this._rotateDirection.set(0, 0),
-               tV = this._panDirection.set(0, 0);
- ... (18 more removed lines; see GitHub link above)
+                 const qU = (0 - UU[TU]) / oU[TU],
+                   VU = (yU[TU] - UU[TU]) / oU[TU];
+                 RU = Math.max(RU, Math.min(qU, VU)), DU = Math.min(DU, Math.max(qU, VU))
+               }
+               if (RU > DU) return null;
+               const VU = [0, 1, 2].map((qU => Math.min(yU[qU] - 1, Math.max(0, Math.floor(UU[qU] + oU[qU] * RU))))),
+                 kU = [0, 1, 2].map((UU => Math.sign(oU[UU]))),
+                 MU = [0, 1, 2].map((yU => {
+                   if (0 === kU[yU]) return 1 / 0;
+                   return ((kU[yU] > 0 ? VU[yU] + 1 : VU[yU]) - UU[yU]) / oU[yU]
+                 })),
+                 ZU = [0, 1, 2].map((UU => 0 === kU[UU] ? 1 / 0 : Math.abs(1 / oU[UU])));
+               let nU = null;
+               for (;;) {
+                 const UU = qU(VU[0], VU[1], VU[2]);
+                 if (UU >= 1) return VU;
+ ... (88 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L853-L854` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L251-L255) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L853-L854)

```diff
-         getSimpleName() {
-           return "keyboard"
+         return no.current = oU, oU.engine.runRenderLoop((() => {
+           const UU = oU.camera;
+           UU.fov !== oU.targetFieldOfView && (UU.fov += (oU.targetFieldOfView - UU.fov) * (UU.fov > oU.targetFieldOfView ? .3 : .2), Math.abs(oU.targetFieldOfView - UU.fov) < 5e-4 && (UU.fov = oU.targetFieldOfView), oU.needsRender = !0), oU.needsRender && (oU.kC.render(), oU.need … [truncated]
+         })), () => {
+           no.current = null, oU.engine.dispose()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L856-L865` → after: `L257-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L257-L261) · [Before (L856-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L856-L865)

```diff
-       }, (() => {
-         const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], kV = [(0, pV.K)()], LV = [(0, pV.K)()], (0, tV.j)(VV, null, LV, {
-           kind: "getter",
-           name: "useAltToZoom",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "useAltToZoom" in VV,
-             get: VV => VV.useAltToZoom
+       }), []), (0, qU.useEffect)((() => {
+         const UU = Zo.current;
+         if (!UU) return;
+         const oU = () => {
+             Ko.current = !1, mo(document.pointerLockElement === UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L867-L878` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L263-L264) · [Before (L867-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L867-L878)

```diff
-           metadata: IV
-         }, null, TV), (0, tV.j)(null, null, XV, {
-           kind: "field",
-           name: "keysUp",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysUp" in VV,
-             get: VV => VV.keysUp,
-             set: (VV, XV) => {
-               VV.keysUp = XV
-             }
+           yU = () => {
+             Ko.current && (Ko.current = !1, wo(!1))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L880-L930` → after: `L266-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L266-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L266-L359) · [Before (L880-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L880-L930)

```diff
-           metadata: IV
-         }, wV, nV), (0, tV.j)(null, null, PV, {
-           kind: "field",
-           name: "keysDown",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysDown" in VV,
-             get: VV => VV.keysDown,
-             set: (VV, XV) => {
-               VV.keysDown = XV
-             }
-           },
-           metadata: IV
-         }, eV, sV), (0, tV.j)(null, null, fV, {
-           kind: "field",
- ... (35 more removed lines; see GitHub link above)
+           qU = oU => {
+             const yU = !Lo.current.canLock && document.activeElement === UU && 0 !== (1 & oU.buttons);
+             if (document.pointerLockElement !== UU && !yU) return;
+             const qU = Lo.current.mouseSensitivity * JU;
+             Yo((UU => function(UU, oU, yU) {
+               const qU = 2 * Math.PI;
+               return {
+                 ...UU,
+                 heading: ((UU.heading + oU) % qU + qU) % qU,
+                 pitch: Math.max(-vU, Math.min(vU, UU.pitch + yU))
+               }
+             }(null !== UU && void 0 !== UU ? UU : Lo.current.fittedView, oU.movementX * qU, oU.movementY * qU)))
+           };
+         return document.addEventListener("pointerlockchange", oU), document.addEventListener("pointerlockerror", yU), document.addEventListener("pointermove", qU), () => {
+           document.removeEventListener("pointerlockchange", oU), document.removeEventListener("pointerlockerror", yU), document.removeEventListener("pointermove", qU), document.pointerLockElement === UU && (0, sU.b)()
+         }
+ ... (78 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L932-L943` → after: `L361-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L361-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L361-L372) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L932-L943)

```diff
-           metadata: IV
-         }, FV, KV), (0, tV.j)(null, null, jV, {
-           kind: "field",
-           name: "keysZoomIn",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysZoomIn" in VV,
-             get: VV => VV.keysZoomIn,
-             set: (VV, XV) => {
-               VV.keysZoomIn = XV
-             }
+           tabIndex: 0,
+           "aria-label": XU("3D heatmap"),
+           onClick: () => {
+             const UU = Zo.current;
+             if (null === UU) return;
+             if (UU.focus({
+                 preventScroll: !0
+               }), po || !Co) return;
+             const oU = UU.requestPointerLock();
+             oU instanceof Promise ? oU.catch((UU => {
+               UU instanceof DOMException && ("WrongDocumentError" === UU.name || "NotSupportedError" === UU.name) && wo(!1)
+             })) : Ko.current = !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L945-L956` → after: `L374-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L374-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L374-L381) · [Before (L945-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L945-L956)

```diff
-           metadata: IV
-         }, rV, WV), (0, tV.j)(null, null, ZV, {
-           kind: "field",
-           name: "keysZoomOut",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysZoomOut" in VV,
-             get: VV => VV.keysZoomOut,
-             set: (VV, XV) => {
-               VV.keysZoomOut = XV
-             }
+           ...Bo,
+           onKeyDown: UU => {
+             if (so && GU.has(UU.code)) return UU.preventDefault(), void(() => {
+               const UU = Zo.current;
+               null !== UU && document.pointerLockElement === UU ? (0, sU.b)() : null === UU || void 0 === UU || UU.blur()
+             })();
+             const oU = YU[UU.code];
+             return so && void 0 !== oU ? (UU.preventDefault(), void BU(oU)) : so && (0, lU.e)("replayPlayPause", UU.code) && !(0, lU.e)("Zoom", UU.code) ? (UU.preventDefault(), void(UU.repeat || SU())) : so && UU.code === QU ? (UU.preventDefault(), void jU()) : so && UU.code ===  … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L958-L969` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L383-L384) · [Before (L958-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L958-L969)

```diff
-           metadata: IV
-         }, dV, aV), (0, tV.j)(null, null, cV, {
-           kind: "field",
-           name: "panningSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "panningSensibility" in VV,
-             get: VV => VV.panningSensibility,
-             set: (VV, XV) => {
-               VV.panningSensibility = XV
-             }
+           onFocus: () => {
+             eo(!0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L971-L982` → after: `L386-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L386-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L386-L409) · [Before (L971-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L971-L982)

```diff
-           metadata: IV
-         }, iV, zV), (0, tV.j)(null, null, bV, {
-           kind: "field",
-           name: "zoomingSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "zoomingSensibility" in VV,
-             get: VV => VV.zoomingSensibility,
-             set: (VV, XV) => {
-               VV.zoomingSensibility = XV
-             }
+           onBlur: () => {
+             eo(!1), Bo.onBlur()
+           }
+         }), ho && (0, rU.jsx)("div", {
+           className: "StudioHeatmap3DUnavailable SmallTextLight",
+           children: XU("3D view isn't available in this browser.")
+         }), so && (0, rU.jsx)("div", {
+           className: "StudioHeatmap3DCrosshair"
+         }), (0, rU.jsx)("div", {
+           className: "StudioHeatmap3DCoordinates SmallTextLight",
+           children: go.position.map(((UU, oU) => (UU + Qo[oU]).toFixed(2))).join(" ")
+         }), Oo && (0, rU.jsx)(EU, {
+           heading: go.heading,
+           pitch: go.pitch,
+           onViewFrom: UU => {
+             const oU = ko(UU, -1),
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L984-L995` → after: `L411-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L411-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L411-L417) · [Before (L984-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L984-L995)

```diff
-           metadata: IV
-         }, uV, vV), (0, tV.j)(null, null, kV, {
-           kind: "field",
-           name: "angularSpeed",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "angularSpeed" in VV,
-             get: VV => VV.angularSpeed,
-             set: (VV, XV) => {
-               VV.angularSpeed = XV
-             }
+           onTurn: (UU, oU) => {
+             Yo((yU => function(UU, oU, yU, qU) {
+               return qo(UU, oU, {
+                 heading: UU.heading + yU * dU,
+                 pitch: Math.max(-vU, Math.min(vU, UU.pitch + qU * dU))
+               })
+             }(null !== yU && void 0 !== yU ? yU : Lo.current.fittedView, Ro(vo), UU, oU)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L997-L1095` → after: `L419-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L419-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L419-L471) · [Before (L997-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L997-L1095)

```diff
-           metadata: IV
-         }, DV, BV), IV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: IV
-         })
-       })(), VV
-     })();
-     YV.d.ArcRotateCameraKeyboardMoveInput = FV;
-     var KV = PV(40651),
-       rV = PV(43520);
-     let WV = (() => {
-       var VV;
-       let XV, PV, fV, gV = [],
-         jV = [],
- ... (83 more removed lines; see GitHub link above)
+           onFlip: () => {
+             Yo((UU => function(UU, oU) {
+               return qo(UU, oU, {
+                 heading: UU.heading + Math.PI,
+                 pitch: -UU.pitch
+               })
+             }(null !== UU && void 0 !== UU ? UU : Lo.current.fittedView, Ro(vo))))
+           }
+         }), null !== Io && (0, rU.jsx)("div", {
+           className: "StudioHeatmapMapReadout SmallTextLight",
+           children: null === uU ? XU("studio:heatmapBlockReadout", {
+             x: Io.x,
+             y: Io.y,
+             z: Io.z,
+             count: (0, PU.J)(Io.value)
+           }) : uU(Io.x, Io.y, Io.z, Io.value)
+ ... (37 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1097-L1098` → after: `L473-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L473-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L473-L590) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L1097-L1098)

```diff
-         _zeroIfClose(VV) {
-           Math.abs(VV.x) < bV.e && (VV.x = 0), Math.abs(VV.y) < bV.e && (VV.y = 0), Math.abs(VV.z) < bV.e && (VV.z = 0)
+       })))).sort(((UU, oU) => oU.depth - UU.depth));
+       return (0, rU.jsxs)("svg", {
+         className: "StudioHeatmap3DGizmo",
+         width: 2 * hU,
+         height: 2 * hU,
+         "aria-hidden": !0,
+         onPointerDown: UU => {
+           var oU, yU;
+           UU.currentTarget.setPointerCapture(UU.pointerId);
+           const qU = UU.target,
+             RU = qU.getAttribute("data-end");
+           MU.current = {
+             pointerId: UU.pointerId,
+             x: UU.clientX,
+             y: UU.clientY,
+             travel: 0,
+ ... (102 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1100-L1180` → after: `L592-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L592-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L592-L657) · [Before (L1100-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L1100-L1180)

```diff
-       }, (() => {
-         const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
-           kind: "field",
-           name: "wheelPrecision",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelPrecision" in VV,
-             get: VV => VV.wheelPrecision,
-             set: (VV, XV) => {
-               VV.wheelPrecision = XV
-             }
-           },
-           metadata: IV
-         }, gV, jV), (0, tV.j)(null, null, PV, {
- ... (65 more removed lines; see GitHub link above)
+         return yU
+       }(oU, qU), 16, !0), UU.hqU("color", yU, 4, !0), UU.isVisible = qU > 0
+     }
+ 
+     function iU(UU) {
+       const {
+         camera: oU,
+         translucent: yU
+       } = UU, qU = [oU.position.x, oU.position.y, oU.position.z], RU = UU.translucentSortedFrom;
+       if (null !== RU && Math.hypot(qU[0] - RU[0], qU[1] - RU[1], qU[2] - RU[2]) < bU) return;
+       UU.translucentSortedFrom = qU;
+       const DU = new Float64Array(yU.count),
+         VU = new Uint32Array(yU.count);
+       for (let ZU = 0; ZU < yU.count; ZU++) {
+         const UU = yU.eC[3 * ZU] - qU[0],
+           oU = yU.eC[3 * ZU + 1] - qU[1],
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1182-L1220` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L659-L669) · [Before (L1182-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L1182-L1220)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           button: 0,
-           modifiers: {
-             ctrl: !0
-           },
-           interaction: "pan"
-         }, {
-           source: "pointer",
-           button: 0,
-           interaction: "rotate"
-         }, {
-           source: "pointer",
-           button: 2,
-           interaction: "pan"
- ... (23 more removed lines; see GitHub link above)
+     }
+ 
+     function qo(UU, oU, yU) {
+       const qU = Do(UU),
+         RU = Do(yU),
+         DU = Vo(UU.position, ko(oU, -1)),
+         VU = [0, 1, 2].reduce(((UU, oU) => Vo(UU, ko(RU[oU], Mo(DU, qU[oU])))), [0, 0, 0]);
+       return {
+         position: Vo(oU, VU),
+         heading: yU.heading,
+         pitch: yU.pitch
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1225` → after: `L684-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L684-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L684-L692) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L1225)

```diff
-       return isNaN(VV) ? XV : VV
+       return [UU[0] + oU[0], UU[1] + oU[1], UU[2] + oU[2]]
+     }
+ 
+     function ko(UU, oU) {
+       return [UU[0] * oU, UU[1] * oU, UU[2] * oU]
+     }
+ 
+     function Mo(UU, oU) {
+       return UU[0] * oU[0] + UU[1] * oU[1] + UU[2] * oU[2]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L2234-L2235` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/311.js#L695-L696) · [Before (L2234-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/311.js#L2234-L2235)

```diff
-     function bV() {
-       cV || (cV = !0, gV.e.AddNodeConstructor("Light_Type_3", ((VV, XV) => () => new ZV(VV, fV.o.Zero(), XV))), (0, jV.g)("BABYLON.HemisphericLight", ZV))
+     function Zo(UU, oU) {
+       return [UU[1] * oU[2] - UU[2] * oU[1], UU[2] * oU[0] - UU[0] * oU[2], UU[0] * oU[1] - UU[1] * oU[0]]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (164 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L4)

```diff
-   43709: (VV, XV, PV) => {
+   43587: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L6)

```diff
-       d: () => pV
+       d: () => CU,
+       g: () => FU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L8-L23` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L9-L52) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L23)

```diff
-     var tV = PV(43346);
- 
-     function pV(VV) {
-       return class extends VV {
-         constructor() {
-           super(...arguments);
-           const VV = new.target;
-           if (!VV[Symbol.metadata]) {
-             const XV = Object.getPrototypeOf(VV)?.[Symbol.metadata];
-             VV[Symbol.metadata] = XV ? Object.create(XV) : {}
-           }
-           const XV = (0, tV.e)(VV[Symbol.metadata]);
-           XV._imageProcessingConfiguration || (XV._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(43497),
+       VU = yU(40003),
+       kU = yU(39975),
+       MU = yU(43595),
+       ZU = yU(41680),
+       nU = yU(40021),
+       TU = yU(43262),
+       hU = yU(41034),
+       PU = yU(40653),
+       pU = yU(43345),
+       mU = yU(43411);
+     let CU = (() => {
+       var UU;
+       let oU, yU, nU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU, HU = MU.b,
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L25-L26` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L54-L55) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L25-L26)

```diff
-         get imageProcessingConfiguration() {
-           return this._imageProcessingConfiguration
+         set position(UU) {
+           this._position = UU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L28-L29` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L57-L58) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L28-L29)

```diff
-         set imageProcessingConfiguration(VV) {
-           this._attachImageProcessingConfiguration(VV), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
+         set upVector(UU) {
+           this._upVector = UU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L31-L34` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L60-L61) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L31-L34)

```diff
-         _attachImageProcessingConfiguration(VV) {
-           VV !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !VV && this.xJ ? this._imageProcessingConfiguration = this.x … [truncated]
-             this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
-           }))))
+         get upVector() {
+           return this._upVector
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L36-L37` → after: `L63-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L63-L71) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L36-L37)

```diff
-         get cameraColorCurvesEnabled() {
-           return this.imageProcessingConfiguration.colorCurvesEnabled
+         get screenArea() {
+           let oU, yU;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) this.fovMode === UU.FOVMODE_VERTICAL_FIXED ? (yU = 2 * this.minZ * Math.tan(this.fov / 2), oU = this.Ep().getAspectRatio(this) * yU) : (oU = 2 * this.minZ * Math.tan(this.fov / 2), yU = oU / this.Ep().getAspectRatio(this));
+           else {
+             const UU = this.Ep().getRenderWidth() / 2,
+               qU = this.Ep().getRenderHeight() / 2;
+             oU = (this.orthoRight ?? UU) - (this.orthoLeft ?? -UU), yU = (this.orthoTop ?? qU) - (this.orthoBottom ?? -qU)
+           }
+           return oU * yU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L39-L40` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L73-L75) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L39-L40)

```diff
-         set cameraColorCurvesEnabled(VV) {
-           this.imageProcessingConfiguration.colorCurvesEnabled = VV
+         set orthoLeft(UU) {
+           this._orthoLeft = UU;
+           for (const oU of this._rigCameras) oU.orthoLeft = UU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L42-L43` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L77-L78) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L42-L43)

```diff
-         get cameraColorGradingEnabled() {
-           return this.imageProcessingConfiguration.colorGradingEnabled
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L45-L46` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L80-L82) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L45-L46)

```diff
-         set cameraColorGradingEnabled(VV) {
-           this.imageProcessingConfiguration.colorGradingEnabled = VV
+         set orthoRight(UU) {
+           this._orthoRight = UU;
+           for (const oU of this._rigCameras) oU.orthoRight = UU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L48-L49` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L84-L85) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L48-L49)

```diff
-         get cameraToneMappingEnabled() {
-           return this._imageProcessingConfiguration.toneMappingEnabled
+         get orthoRight() {
+           return this._orthoRight
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L51-L52` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L87-L89) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L51-L52)

```diff
-         set cameraToneMappingEnabled(VV) {
-           this._imageProcessingConfiguration.toneMappingEnabled = VV
+         set orthoBottom(UU) {
+           this._orthoBottom = UU;
+           for (const oU of this._rigCameras) oU.orthoBottom = UU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L54-L55` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L91-L92) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L54-L55)

```diff
-         get cameraExposure() {
-           return this._imageProcessingConfiguration.exposure
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L57-L58` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L94-L96) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L57-L58)

```diff
-         set cameraExposure(VV) {
-           this._imageProcessingConfiguration.exposure = VV
+         set orthoTop(UU) {
+           this._orthoTop = UU;
+           for (const oU of this._rigCameras) oU.orthoTop = UU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L60-L61` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L98-L99) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L60-L61)

```diff
-         get cameraContrast() {
-           return this._imageProcessingConfiguration.contrast
+         get orthoTop() {
+           return this._orthoTop
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L63-L64` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L101-L103) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L63-L64)

```diff
-         set cameraContrast(VV) {
-           this._imageProcessingConfiguration.contrast = VV
+         setFocalLength(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(oU / (2 * UU))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L66-L67` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L105-L106) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L66-L67)

```diff
-         get cameraColorGradingTexture() {
-           return this._imageProcessingConfiguration.colorGradingTexture
+         get inertia() {
+           return this._baseInertia
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L69-L70` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L108-L109) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L69-L70)

```diff
-         set cameraColorGradingTexture(VV) {
-           this._imageProcessingConfiguration.colorGradingTexture = VV
+         set inertia(UU) {
+           this._baseInertia = UU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L72-L73` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L111-L113) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L72-L73)

```diff
-         get cameraColorCurves() {
-           return this._imageProcessingConfiguration.colorCurves
+         set mode(UU) {
+           this._mode = UU;
+           for (const oU of this._rigCameras) oU.mode = UU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L75-L76` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L115-L116) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L75-L76)

```diff
-         set cameraColorCurves(VV) {
-           this._imageProcessingConfiguration.colorCurves = VV
+         get mode() {
+           return this._mode
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L78-L91` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L118-L119) · [Before (L78-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L78-L91)

```diff
-       }
-     }
-   },
-   43605: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => fV,
-       e: () => pV
-     });
-     var tV = PV(43612);
- 
-     function pV(VV) {
-       return class extends VV {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
+         get hasMoved() {
+           return this._hasMoved
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L93-L134` → after: `L121-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L121-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L121-L126) · [Before (L93-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L93-L134)

```diff
-       }
-     }
-     class fV extends tV.d {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
-       }
-     }
-   },
-   43672: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => cV
-     });
-     var tV = PV(43335),
-       pV = PV(43615),
-       fV = PV(43343),
-       IV = PV(43661),
- ... (26 more removed lines; see GitHub link above)
+         constructor(oU, yU, RU) {
+           let MU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, pU.b)(), super(oU, RU, !1), this.inputs = (0, qU.j)(this, bU), this._position = (0, qU.j)(this, xU, kU.q.Zero()), this._upVector = ((0, qU.j)(this, NU), (0, qU.j)(this, zU, kU.q.Up())), this.oblique = ((0, qU.j)(this, vU), null), this._orthoLeft = null, this._orthoR … [truncated]
+         }
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L136-L137` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L128-L129) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L136-L137)

```diff
-         set texture(VV) {
-           (0, tV.g)(this, XV, VV, "f")
+         hasStateStored() {
+           return !!this._stateStored
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L139-L140` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L131-L132) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L139-L140)

```diff
-         get normalBlendMethod() {
-           return (0, tV.c)(this, PV, "f")
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L142-L143` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L134-L135) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L142-L143)

```diff
-         set normalBlendMethod(VV) {
-           (0, tV.g)(this, PV, VV, "f")
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L145-L146` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L137-L138) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L145-L146)

```diff
-         get isEnabled() {
-           return (0, tV.c)(this, SV, "f")
+         getClassName() {
+           return "mw"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L148-L149` → after: `L140-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L140-L144) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L148-L149)

```diff
-         set isEnabled(VV) {
-           (0, tV.g)(this, SV, VV, "f")
+         toString(UU) {
+           let oU = "Name: " + this.name;
+           if (oU += ", type: " + this.getClassName(), this.animations)
+             for (let yU = 0; yU < this.animations.length; yU++) oU += ", animation[0]: " + this.animations[yU].toString(UU);
+           return oU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L151-L152` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L146-L148) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L151-L152)

```diff
-         _markAllSubMeshesAsTexturesDirty() {
-           this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
+         applyVerticalCorrection() {
+           const UU = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -UU.x : UU.x
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L154-L155` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L150-L151) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L154-L155)

```diff
-         isCompatible() {
-           return !0
+         get globalPosition() {
+           return this._globalPosition
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L157-L159` → after: `L153-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L153-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L153-L229) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L157-L159)

```diff
-         constructor(VV) {
-           let fV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           super(VV, "DetailMap", 140, new ZV, fV), this._texture = null, XV.set(this, (0, tV.k)(this, eV, void 0)), this.diffuseBlendLevel = ((0, tV.k)(this, sV), (0, tV.k)(this, YV, 1)), this.roughnessBlendLevel = ((0, tV.k)(this, UV), (0, tV.k)(this, CV, 1)), this.bumpLevel = ( … [truncated]
+         getActiveMeshes() {
+           return this._activeMeshes
+         }
+         isActiveMesh(UU) {
+           return -1 !== this._activeMeshes.indexOf(UU)
+         }
+         isReady() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (UU)
+             for (const oU of this._postProcesses)
+               if (oU && !oU.isReady()) return !1;
+           return super.isReady(UU)
+         }
+         _initCache() {
+           super._initCache(), this._cache.position = new kU.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new kU.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+         }
+ ... (61 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L161-L162` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L231-L232) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L161-L162)

```diff
-         isReadyForSubMesh(VV, XV, PV) {
-           return !this._isEnabled || !(VV._areTexturesDirty && XV.texturesEnabled && PV.getCaps().standardDerivatives && this._texture && IV.b.DetailTextureEnabled && !this._texture.isReady())
+         freezeProjectionMatrix(UU) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== UU && (this._projectionMatrix = UU)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L164-L169` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L234-L235) · [Before (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L164-L169)

```diff
-         prepareDefines(VV, XV) {
-           if (this._isEnabled) {
-             VV.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
-             const PV = XV.QL();
-             VV._areTexturesDirty && (PV.getCaps().standardDerivatives && this._texture && IV.b.DetailTextureEnabled && this._isEnabled ? ((0, jV.Z)(this._texture, VV, "DETAIL"), VV.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : VV.DETAIL = !1)
-           } else VV.DETAIL = !1
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L171-L174` → after: `L237-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L237-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L237-L252) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L171-L174)

```diff
-         bindForSubMesh(VV, XV) {
-           if (!this._isEnabled) return;
-           const PV = this._material.isFrozen;
-           VV.useUbo && PV && VV.isSync || this._texture && IV.b.DetailTextureEnabled && (VV.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, jV.x)(this._texture, VV, "detail")), XV.texturesEnabled  … [truncated]
+         getProjectionMatrix(oU) {
+           if (this._doNotComputeProjectionMatrix || !oU && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const yU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = yU, this._refreshFrustumPlanes = !0;
+           const qU = this.Ep(),
+             RU = this.iW(),
+             DU = qU.tVU;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) {
+             let oU;
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = qU.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), oU = RU.useRightHandedSystem ? kU.e.PerspectiveFovRHToRef … [truncated]
+           } else {
+             const UU = qU.getRenderWidth() / 2,
+               oU = qU.getRenderHeight() / 2;
+             RU.useRightHandedSystem ? this.oblique ? kU.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -UU, this.orthoRight ?? UU, this.orthoBottom ?? -oU, this.orthoTop ?? oU, DU ? yU : this.minZ, DU ? this.minZ : yU, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+           }
+           return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L176-L177` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L254-L255) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L176-L177)

```diff
-         hasTexture(VV) {
-           return this._texture === VV
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L179-L180` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L257-L258) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L179-L180)

```diff
-         getActiveTextures(VV) {
-           this._texture && VV.push(this._texture)
+         _computeObliqueDistance(UU) {
+           return (this.radius || (this.target ? kU.q.Distance(this.position, this.target) : this.position.length())) + UU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L182-L183` → after: `L260-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L260-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L260-L279) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L182-L183)

```diff
-         getAnimatables(VV) {
-           this._texture && this._texture.animations && this._texture.animations.length > 0 && VV.push(this._texture)
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? PU.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = PU.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+         }
+         isInFrustum(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), oU && this.rigCameras.length > 0) {
+             let oU = !1;
+             for (const yU of this.rigCameras) yU._updateFrustumPlanes(), oU = oU || UU.isInFrustum(yU._frustumPlanes);
+             return oU
+           }
+           return UU.isInFrustum(this._frustumPlanes)
+         }
+         isCompletelyInFrustum(UU) {
+           return this._updateFrustumPlanes(), UU.isCompletelyInFrustum(this._frustumPlanes)
+         }
+         getForwardRay() {
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L186` → after: `L282-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L282-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L282-L302) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L186)

```diff
-           VV && this._texture?.dispose()
+           let yU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.iW().stopAnimation(this), this.iW().removeCamera … [truncated]
+             const UU = this._rigCameras.pop();
+             UU && UU.dispose()
+           }
+           if (this._parentContainer) {
+             const UU = this._parentContainer.cameras.indexOf(this);
+             UU > -1 && this._parentContainer.cameras.splice(UU, 1), this._parentContainer = null
+           }
+           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
+           else if (this.cameraRigMode !== UU.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+           else {
+             let UU = this._postProcesses.length;
+             for (; --UU >= 0;) {
+               const oU = this._postProcesses[UU];
+               oU && oU.dispose(this)
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L188-L189` → after: `L304-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L304-L311) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L188-L189)

```diff
-         getClassName() {
-           return "DetailMapConfiguration"
+         get isLeftCamera() {
+           return this._isLeftCamera
+         }
+         get isRightCamera() {
+           return this._isRightCamera
+         }
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L191-L192` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L313-L314) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L191-L192)

```diff
-         getSamplers(VV) {
-           VV.push("detailSampler")
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L194-L204` → after: `L316-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L316-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L316-L334) · [Before (L194-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L194-L204)

```diff
-         getUniforms() {
-           return {
-             ubo: [{
-               name: "vDetailInfos",
-               size: 4,
-               type: "vec4"
-             }, {
-               name: "detailMatrix",
-               size: 16,
-               type: "mat4"
-             }]
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
+         }
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
+         }
+         setCameraRigMode(oU, yU) {
+           if (this.cameraRigMode !== oU) {
+             for (; this._rigCameras.length > 0;) {
+               const UU = this._rigCameras.pop();
+               UU && UU.dispose()
+             }
+             if (this.cameraRigMode = oU, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = yU.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== UU.RI … [truncated]
+               const UU = this.createRigCamera(this.name + "_L", 0);
+               UU && (UU._isLeftCamera = !0);
+               const oU = this.createRigCamera(this.name + "_R", 1);
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L207` → after: `L337-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L337-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L337-L387) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L207)

```diff
-       }, XV = new WeakMap, PV = new WeakMap, SV = new WeakMap, (() => {
+         _setRigMode(UU) {}
+         _getVRProjectionMatrix() {
+           return kU.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.Ep().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+         }
+         setCameraRigParameter(UU, oU) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[UU] = oU, "interaxialDistance" === UU && (this._cameraRigParams.stereoHalfAngle = oU / .0637 * (Math.PI / 180))
+         }
+         createRigCamera(UU, oU) {
+           return null
+         }
+         _updateRigCameras() {
+           for (let UU = 0; UU < this._rigCameras.length; UU++) this._rigCameras[UU].minZ = this.minZ, this._rigCameras[UU].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[UU].fov = this.fov, this._rigCameras[UU].upVector.Av(this.upVector);
+           this.cameraRigMode === UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
+         }
+         _setupInputs() {}
+         serialize() {
+ ... (35 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L209-L211` → after: `L389-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L389-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L389-L529) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L209-L211)

```diff
-         cV = [(0, fV.C)("detailTexture"), (0, fV.g)("_markAllSubMeshesAsTexturesDirty")], bV = [(0, fV.K)()], kV = [(0, fV.K)()], LV = [(0, fV.K)()], TV = [(0, fV.K)(), (0, fV.g)("_markAllSubMeshesAsTexturesDirty")], wV = [(0, fV.K)(), (0, fV.g)("_markAllSubMeshesAsTexturesDirty" … [truncated]
-           kind: "accessor",
-           name: "texture",
+         oU = [(0, RU.J)("position")], yU = [(0, RU.J)("upVector")], nU = [(0, RU.L)()], CU = [(0, RU.L)()], wU = [(0, RU.L)()], KU = [(0, RU.L)()], FU = [(0, RU.L)()], eU = [(0, RU.L)()], lU = [(0, RU.L)()], sU = [(0, RU.L)()], rU = [(0, RU.L)()], aU = [(0, RU.L)()], OU = [(0, RU … [truncated]
+           kind: "getter",
+           name: "orthoLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "orthoLeft" in UU,
+             get: UU => UU.orthoLeft
+           },
+           metadata: DU
+         }, null, bU), (0, qU.g)(UU, null, CU, {
+           kind: "getter",
+           name: "orthoRight",
+           static: !1,
+           private: !1,
+           access: {
+ ... (125 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L215-L216` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L533-L534) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L215-L216)

```diff
-             has: VV => "texture" in VV,
-             get: VV => VV.texture,
+             has: UU => "layerMask" in UU,
+             get: UU => UU.layerMask,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L218` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L536) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L218)

```diff
-               VV.texture = XV
+               UU.layerMask = oU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L222-L224` → after: `L540-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L540-L542) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L222-L224)

```diff
-         }, eV, sV), (0, tV.j)(VV, null, TV, {
-           kind: "accessor",
-           name: "normalBlendMethod",
+         }, uU, XU), (0, qU.g)(null, null, JU, {
+           kind: "field",
+           name: "fovMode",
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L228-L229` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L546-L547) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L228-L229)

```diff
-             has: VV => "normalBlendMethod" in VV,
-             get: VV => VV.normalBlendMethod,
+             has: UU => "fovMode" in UU,
+             get: UU => UU.fovMode,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L231` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L549) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L231)

```diff
-               VV.normalBlendMethod = XV
+               UU.fovMode = oU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L235-L237` → after: `L553-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L553-L555) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L235-L237)

```diff
-         }, FV, KV), (0, tV.j)(VV, null, wV, {
-           kind: "accessor",
-           name: "isEnabled",
+         }, EU, WU), (0, qU.g)(null, null, GU, {
+           kind: "field",
+           name: "cameraRigMode",
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L241-L242` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L559-L560) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L241-L242)

```diff
-             has: VV => "isEnabled" in VV,
-             get: VV => VV.isEnabled,
+             has: UU => "cameraRigMode" in UU,
+             get: UU => UU.cameraRigMode,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L244` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L562) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L244)

```diff
-               VV.isEnabled = XV
+               UU.cameraRigMode = oU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L248` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L566) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L248)

```diff
-         }, rV, WV), (0, tV.j)(null, null, bV, {
+         }, cU, iU), (0, qU.g)(null, null, YU, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L250` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L568) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L250)

```diff
-           name: "diffuseBlendLevel",
+           name: "interaxialDistance",
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L254-L255` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L572-L573) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L254-L255)

```diff
-             has: VV => "diffuseBlendLevel" in VV,
-             get: VV => VV.diffuseBlendLevel,
+             has: UU => "interaxialDistance" in UU,
+             get: UU => UU.interaxialDistance,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L257` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L575) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L257)

```diff
-               VV.diffuseBlendLevel = XV
+               UU.interaxialDistance = oU
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L261` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L579) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L261)

```diff
-         }, YV, UV), (0, tV.j)(null, null, kV, {
+         }, fU, Uo), (0, qU.g)(null, null, QU, {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L263` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L581) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L263)

```diff
-           name: "roughnessBlendLevel",
+           name: "isStereoscopicSideBySide",
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L267-L268` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L585-L586) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L267-L268)

```diff
-             has: VV => "roughnessBlendLevel" in VV,
-             get: VV => VV.roughnessBlendLevel,
+             has: UU => "isStereoscopicSideBySide" in UU,
+             get: UU => UU.isStereoscopicSideBySide,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L270` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L588) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L270)

```diff
-               VV.roughnessBlendLevel = XV
+               UU.isStereoscopicSideBySide = oU
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L274` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L592) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L274)

```diff
-         }, CV, lV), (0, tV.j)(null, null, LV, {
+         }, oo, yo), (0, qU.g)(null, null, AU, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L276` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L594) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L276)

```diff
-           name: "bumpLevel",
+           name: "ignoreCameraMaxZ",
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L280-L281` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L598-L599) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L280-L281)

```diff
-             has: VV => "bumpLevel" in VV,
-             get: VV => VV.bumpLevel,
+             has: UU => "ignoreCameraMaxZ" in UU,
+             get: UU => UU.ignoreCameraMaxZ,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L283` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L601) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L283)

```diff
-               VV.bumpLevel = XV
+               UU.ignoreCameraMaxZ = oU
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L293-L294` → after: `L611-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L611-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L611-L640) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L293-L294)

```diff
-       })(), VV
-     })()
+       })(), UU._CreateDefaultParsedCamera = (UU, oU) => {
+         throw (0, TU.k)("UniversalCamera")
+       }, UU.PERSPECTIVE_CAMERA = 0, UU.ORTHOGRAPHIC_CAMERA = 1, UU.FOVMODE_VERTICAL_FIXED = 0, UU.FOVMODE_HORIZONTAL_FIXED = 1, UU.RIG_MODE_NONE = 0, UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, UU.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, UU.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CRO … [truncated]
+     })();
+ 
+     function wU(UU, oU) {
+       const yU = UU.type,
+         qU = CU.GetConstructorFromName(yU, UU.name, oU, UU.interaxial_distance, UU.isStereoscopicSideBySide),
+         RU = mU.c.Parse(qU, UU, oU);
+       if (void 0 !== UU.parentId && (RU._waitingParentId = UU.parentId), void 0 !== UU.parentInstanceIndex && (RU._waitingParentInstanceIndex = UU.parentInstanceIndex), RU.inputs && (RU.inputs.parse(UU), RU._setupInputs()), UU.upVector && (RU.upVector = kU.q.FromArray(UU.upVector … [truncated]
+         const oU = UU.interaxial_distance ? {
+           interaxialDistance: UU.interaxial_distance
+         } : {};
+         RU.setCameraRigMode(UU.cameraRigMode, oU)
+       }
+       if (UU.animations) {
+ ... (14 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L296` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L642) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L296)

```diff
-   43612: (VV, XV, PV) => {
+   43608: (UU, oU, yU) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L298` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L644) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L298)

```diff
-       d: () => tV
+       c: () => RU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L301-L303` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L648-L649) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L301-L303)

```diff
-       constructor(VV) {
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const XV in VV) Object.prototype.hasOwnProperty.call(VV, XV) && this._setDefaultValue(XV)
+       constructor(UU, oU, yU) {
+         this._cameraPosition = oU, this._behavior = yU, this.activeInput = !1, this.speed = 1, this.EUU = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L305-L306` → after: `L651-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L651-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L651-L656) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L305-L306)

```diff
-       get isDirty() {
-         return this._isDirty
+       computeCurrentFrameDeltas() {
+         const UU = this._scene.Ep().getDeltaTime(),
+           oU = this._getEffectiveDeltaMs(UU);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.jyU(0), this.rotationDeltaCurrentFrame.jyU(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.KqU(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L308-L309` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L658-L659) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L308-L309)

```diff
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
+       resetRotationVelocity() {
+         this._rotationVelocity.jyU(0), this.rotationAccumulatedPixels.jyU(0)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L311-L312` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L661-L662) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L311-L312)

```diff
-       markAsUnprocessed() {
-         this._isDirty = !0
+       resetPanVelocity() {
+         this._panVelocity.jyU(0), this.panAccumulatedPixels.jyU(0)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L314-L315` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L664-L665) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L314-L315)

```diff
-       markAllAsDirty() {
-         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
+       resetZoomVelocity() {
+         this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L317-L318` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L667-L668) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L317-L318)

```diff
-       markAsImageProcessingDirty() {
-         this._areImageProcessingDirty = !0, this._isDirty = !0
+       get isInterpolating() {
+         return !!this._behavior?.isInterpolating
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L320-L322` → after: `L670-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L670-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L670-L704) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L320-L322)

```diff
-       markAsLightDirty() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || VV, this._isDirty = !0
+       getFrameIndependentDecay(UU) {
+         const oU = this._scene.Ep().getDeltaTime(),
+           yU = this._getEffectiveDeltaMs(oU),
+           qU = 1e3 / this.referenceFrameRate;
+         return Math.pow(UU, yU / qU)
+       }
+       getFrameIndependentInputScale(UU) {
+         const oU = 1 - UU;
+         if (oU <= 0) return 1;
+         return (1 - this.getFrameIndependentDecay(UU)) / oU
+       }
+       _getEffectiveDeltaMs(UU) {
+         return UU > 0 ? UU : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       }
+       _calculateCurrentVelocity(UU, oU, yU) {
+         let qU = UU;
+ ... (19 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L324-L325` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L706-L709) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L324-L325)

```diff
-       markAsAttributesDirty() {
-         this._areAttributesDirty = !0, this._isDirty = !0
+       resolveInteraction(UU, oU) {
+         for (const yU of this.inputMap)
+           if (yU.source === UU && this._entryMatches(yU, oU)) return yU;
+         return null
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L327-L328` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L711-L712) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L327-L328)

```diff
-       markAsTexturesDirty() {
-         this._areTexturesDirty = !0, this._isDirty = !0
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L330-L331` → after: `L714-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L714-L719) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L330-L331)

```diff
-       markAsFresnelDirty() {
-         this._areFresnelDirty = !0, this._isDirty = !0
+       getEntry(UU, oU, yU) {
+         const qU = this.inputMap;
+         for (let RU = 0; RU < qU.length; RU++) {
+           const DU = qU[RU];
+           if (DU.source === UU && DU.interaction === oU && this._entryConditionsMatch(DU, yU)) return DU
+         }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L333-L334` → after: `L721-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L721-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L721-L728) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L333-L334)

```diff
-       markAsMiscDirty() {
-         this._areMiscDirty = !0, this._isDirty = !0
+       getEntries(UU, oU, yU) {
+         const qU = [],
+           RU = this.inputMap;
+         for (let DU = 0; DU < RU.length; DU++) {
+           const VU = RU[DU];
+           VU.source === UU && VU.interaction === oU && this._entryConditionsMatch(VU, yU) && qU.push(VU)
+         }
+         return qU
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L336-L337` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L730-L737) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L336-L337)

```diff
-       markAsPrePassDirty() {
-         this._arePrePassDirty = !0, this._isDirty = !0
+       addEntry(UU) {
+         const oU = this._entrySpecificity(UU);
+         let yU = this.inputMap.length;
+         for (let qU = 0; qU < this.inputMap.length; qU++)
+           if (this._entrySpecificity(this.inputMap[qU]) < oU) {
+             yU = qU;
+             break
+           } this.inputMap.splice(yU, 0, UU)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L339-L343` → after: `L739-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L739-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L739-L745) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L339-L343)

```diff
-       rebuild() {
-         this._keys.length = 0;
-         for (const VV of Object.keys(this)) "_" !== VV[0] && this._keys.push(VV);
-         if (this._externalProperties)
-           for (const VV in this._externalProperties) - 1 === this._keys.indexOf(VV) && this._keys.push(VV)
+       setInteraction(UU, oU, yU) {
+         const qU = this.resolveInteraction(UU, oU);
+         return qU && this._entryCoversAllConditionsOf(qU, oU) ? (qU.interaction = yU, !0) : (this.addEntry({
+           source: UU,
+           ...oU ?? {},
+           interaction: yU
+         }), !0)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L345-L349` → after: `L747-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L747-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L747-L757) · [Before (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L345-L349)

```diff
-       isEqual(VV) {
-         if (this._keys.length !== VV._keys.length) return !1;
-         for (let XV = 0; XV < this._keys.length; XV++) {
-           const PV = this._keys[XV];
-           if (this[PV] !== VV[PV]) return !1
+       _entryCoversAllConditionsOf(UU, oU) {
+         if (!oU) return !0;
+         const yU = UU;
+         for (const qU of Object.keys(oU)) {
+           const UU = oU[qU];
+           if (void 0 !== UU)
+             if ("modifiers" === qU) {
+               const oU = yU.modifiers ?? {};
+               for (const yU of Object.keys(UU))
+                 if (void 0 !== UU[yU] && void 0 === oU[yU]) return !1
+             } else if (void 0 === yU[qU]) return !1
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L353-L357` → after: `L761-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L761-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L761-L766) · [Before (L353-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L353-L357)

```diff
-       cloneTo(VV) {
-         this._keys.length !== VV._keys.length && (VV._keys = this._keys.slice(0));
-         for (let XV = 0; XV < this._keys.length; XV++) {
-           const PV = this._keys[XV];
-           VV[PV] = this[PV]
+       setInteractions(UU, oU, yU) {
+         let qU = 0;
+         const RU = this.inputMap;
+         for (let DU = 0; DU < RU.length; DU++) {
+           const VU = RU[DU];
+           VU.source === UU && this._entryMatches(VU, oU) && (VU.interaction = yU, qU++)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L360-L389` → after: `L770-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L770-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L770-L796) · [Before (L360-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L360-L389)

```diff
-       reset() {
-         for (const VV of this._keys) this._setDefaultValue(VV)
-       }
-       _setDefaultValue(VV) {
-         const XV = this._externalProperties?.[VV]?.type ?? typeof this[VV],
-           PV = this._externalProperties?.[VV]?.default;
-         switch (XV) {
-           case "number":
-             this[VV] = PV ?? 0;
-             break;
-           case "string":
-             this[VV] = PV ?? "";
-             break;
-           default:
-             this[VV] = PV ?? !1
-         }
- ... (14 more removed lines; see GitHub link above)
+       _entryMatches(UU, oU) {
+         switch (UU.source) {
+           case "pointer":
+             return (void 0 === UU.button || UU.button === oU?.button) && this._matchModifiers(UU.modifiers, oU?.modifiers);
+           case "wheel":
+             return this._matchModifiers(UU.modifiers, oU?.modifiers);
+           case "touch":
+             return void 0 === UU.touchCount || UU.touchCount === oU?.touchCount;
+           case "keyboard":
+             return (void 0 === UU.key || (Array.isArray(UU.key) ? -1 !== UU.key.indexOf(oU?.key ?? -1) : UU.key === oU?.key)) && this._matchModifiers(UU.modifiers, oU?.modifiers)
+         }
+       }
+       _entryConditionsMatch(UU, oU) {
+         if (!oU) return !0;
+         switch (UU.source) {
+           case "pointer":
+ ... (11 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L391` → after: `L798-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L798-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L798-L808) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L391)

```diff
-         return VV
+       }
+       _entrySpecificity(UU) {
+         let oU = 0;
+         return "button" in UU && void 0 !== UU.button && oU++, "key" in UU && void 0 !== UU.key && oU++, "touchCount" in UU && void 0 !== UU.touchCount && oU++, "modifiers" in UU && UU.modifiers && oU++, oU
+       }
+       _matchModifiers(UU, oU) {
+         return !UU || (void 0 === UU.ctrl || UU.ctrl === (oU?.ctrl ?? !1)) && ((void 0 === UU.shift || UU.shift === (oU?.shift ?? !1)) && (void 0 === UU.alt || UU.alt === (oU?.alt ?? !1)))
+       }
+       _entryModifiersMatch(UU, oU) {
+         if (!oU) return !UU;
+         return void 0 !== oU.ctrl || void 0 !== oU.shift || void 0 !== oU.alt ? (void 0 === oU.ctrl || UU?.ctrl === oU.ctrl) && ((void 0 === oU.shift || UU?.shift === oU.shift) && (void 0 === oU.alt || UU?.alt === oU.alt)) : !UU || void 0 === UU.ctrl && void 0 === UU.shift && voi … [truncated]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L395` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L812) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L395)

```diff
-   43689: (VV, XV, PV) => {
+   43584: (UU, oU, yU) => {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L399` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L815) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L399)

```diff
-       e: () => fV
+       f: () => mU
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L401-L758` → after: `L817-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L817-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L817-L833) · [Before (L401-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L401-L758)

```diff
-     var tV, pV = PV(39969);
- 
-     function fV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const tV = XV(VV);
-       if (!Number.isInteger(tV) || tV < 0 || tV > PV) throw new Error(`Invalid geometry object ID ${tV} for mesh "${VV.name}". Object IDs must be integers between 0 and 0x${PV.toString(16).toUpperCase()}.`);
-       return tV
-     }
- 
-     function IV(VV, XV) {
-       const PV = XV(VV);
-       if (!Number.isInteger(PV) || PV < 0 || PV > 255 || 0 !== PV && 0 === (63 & PV)) throw new Error(`Invalid geometry mesh-blending tag ${PV} for mesh "${VV.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
-       return PV
-     }! function(VV) {
-       VV[VV.Zero = 0] = "Zero", VV[VV.One = 1] = "One", VV[VV.MaxViewZ = 2] = "MaxViewZ", VV[VV.NoClear = 3] = "NoClear"
-     }(tV || (tV = {}));
- ... (342 more removed lines; see GitHub link above)
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(43587),
+       VU = yU(39975),
+       kU = yU(39979),
+       MU = yU(43603),
+       ZU = yU(43595),
+       nU = yU(43608),
+       TU = yU(43613);
+     class hU extends nU.c {
+       constructor(UU, oU, yU) {
+         super(UU, oU, yU), this.input = new TU.c({
+           translate: (UU, oU, yU) => {
+             this.panAccumulatedPixels.x += UU, this.panAccumulatedPixels.y += oU, this.panAccumulatedPixels.z += yU
+           },
+           rotate: (UU, oU) => {
+ ... (1 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L760` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L835) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L760)

```diff
-         }
+         }, (() => this._createDefaultInputMap()))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L762-L818` → after: `L837-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L837-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L837-L853) · [Before (L762-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L762-L818)

```diff
-       _collectPointNames(VV, XV) {
-         if (XV)
-           for (const PV in XV) this._codeInjectionPoints[VV] || (this._codeInjectionPoints[VV] = {}), this._codeInjectionPoints[VV][PV] = !0
-       }
-       _injectCustomCode(VV, XV) {
-         return (PV, tV) => {
-           XV && (tV = XV(PV, tV)), this._uboDeclaration && (tV = tV.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (tV = tV.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const pV = this._codeInjectionPoints?.[PV];
-           if (!pV) return tV;
-           let gV = null;
-           for (let XV in pV) {
-             let pV = "";
-             for (const tV of this._activePlugins) {
-               const SV = this._material.shaderLanguage;
-               let jV = tV.getCustomCode(PV, SV)?.[XV];
-               jV && (tV.resolveIncludes && (null === gV && (gV = {
- ... (41 more removed lines; see GitHub link above)
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "translate"
+ ... (1 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L821-L830` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L856-L857) · [Before (L821-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L821-L830)

```diff
-     gV._MaterialPluginClassToMainDefine = {}, gV._MaterialPluginCounter = 0;
- 
-     function jV(VV, XV) {
-       return VV.replace(/\$(\d+)/g, ((VV, PV) => {
-         const tV = Number(PV);
-         return tV < XV.length ? XV[tV] : ""
-       }))
-     }
-     var ZV = PV(43358),
-       cV = PV(40011);
+     const PU = VU.e.Zero(),
+       pU = VU.h.Identity();
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L833` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L860-L861) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L833)

```diff
-         let XV, PV, fV, IV, SV = [],
+         let oU, yU, ZU, nU, TU = DU.d,
+           mU = [],
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L841-L843` → after: `L869-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L869-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L869-L955) · [Before (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L841-L843)

```diff
-         return VV = class {
-           isCompatible(VV) {
-             return 0 === VV
+         return UU = class extends TU {
+           get inertia() {
+             return this._targetInertia
+           }
+           set inertia(UU) {
+             this._targetInertia = UU, this.movement && (this.movement.panInertia = UU, this.movement.rotationInertia = UU)
+           }
+           constructor(UU, oU, yU) {
+             super(UU, oU, yU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new VU.q(0, 0, 0), this.cameraRotation = new VU.p(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, qU.j)(this, mU, !1), this.rotation =  … [truncated]
+           }
+           getFrontPosition(UU) {
+             this.getWorldMatrix();
+             const oU = VU.l.cp[0],
+               yU = VU.l.cp[1];
+             return yU.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(yU, oU), oU.scaleInPlace(UU), this.globalPosition.add(oU)
+           }
+ ... (71 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L845-L846` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L957-L958) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L845-L846)

```diff
-           _enable(VV) {
-             VV && this._pluginManager._activatePlugin(this)
+           _updateCameraRotationMatrix() {
+             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : VU.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L848-L854` → after: `L960-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L960-L961) · [Before (L848-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L848-L854)

```diff
-           constructor(VV, XV, PV, pV) {
-             let fV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-               IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-               ZV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-             this.name = (0, tV.k)(this, SV, void 0), this.priority = ((0, tV.k)(this, jV), (0, tV.k)(this, cV, 500)), this.resolveIncludes = ((0, tV.k)(this, bV), (0, tV.k)(this, kV, !1)), this.registerForExtraEvents = ((0, tV.k)(this, LV), (0, tV.k)(this, TV, !1)), this.doNotSer … [truncated]
-               VV.pluginManager = void 0
-             }))), this._pluginDefineNames = pV, this._pluginManager = VV.pluginManager, fV && this._pluginManager._addPlugin(this), IV && this._enable(!0), this.markAllDefinesAsDirty = VV._dirtyCallbacks[127]
+           _rotateUpVectorWithCameraRotationMatrix() {
+             return VU.q.TransformNormalToRef(VU.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L856-L857` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L963-L964) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L856-L857)

```diff
-           getClassName() {
-             return "MaterialPluginBase"
+           _getViewMatrix() {
+             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L859-L860` → after: `L966-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L966-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L966-L970) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L859-L860)

```diff
-           isReadyForSubMesh(VV, XV, PV, tV) {
-             return !0
+           _computeViewMatrix(UU, oU, yU) {
+             if (this.iW().useRightHandedSystem ? VU.e.LookAtRHToRef(UU, oU, yU, this._viewMatrix) : VU.e.LookAtLHToRef(UU, oU, yU, this._viewMatrix), this.parent) {
+               const UU = this.parent.getWorldMatrix();
+               this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(UU, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+             }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L862-L865` → after: `L972-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L972-L976) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L862-L865)

```diff
-           hardBindForSubMesh(VV, XV, PV, tV) {}
-           bindForSubMesh(VV, XV, PV, tV) {}
-           dispose(VV) {}
-           getCustomCode(VV) {
+           createRigCamera(oU, yU) {
+             if (this.cameraRigMode !== DU.d.RIG_MODE_NONE) {
+               const yU = new UU(oU, this.position.clone(), this.iW());
+               return yU.isRigCamera = !0, yU.rigParent = this, this.cameraRigMode === DU.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new VU.h), yU._cameraRigParams = {}, yU.rotationQuaternion = new VU.h), yU.mode = this.mode, yU.orthoLeft = this.orthoL … [truncated]
+             }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L868-L876` → after: `L979-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L979-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L979-L991) · [Before (L868-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L868-L876)

```diff
-           collectDefines(VV) {
-             if (this._pluginDefineNames)
-               for (const XV of Object.keys(this._pluginDefineNames)) {
-                 if ("_" === XV[0]) continue;
-                 const PV = typeof this._pluginDefineNames[XV];
-                 VV[XV] = {
-                   type: "number" === PV ? "number" : "string" === PV ? "string" : "boolean" === PV ? "boolean" : "object",
-                   default: this._pluginDefineNames[XV]
-                 }
+           _updateRigCameras() {
+             const UU = this._rigCameras[0],
+               oU = this._rigCameras[1];
+             switch (this.computeWorldMatrix(), this.cameraRigMode) {
+               case DU.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case DU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case DU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+               case DU.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case DU.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+                 const yU = this.cameraRigMode === DU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                   qU = this.cameraRigMode === DU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+                 this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * yU, UU), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * qU, oU);
+                 break
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L879-L903` → after: `L998-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L998-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L998-L1001) · [Before (L879-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L879-L903)

```diff
-           prepareDefinesBeforeAttributes(VV, XV, PV) {}
-           prepareDefines(VV, XV, PV) {}
-           hasTexture(VV) {
-             return !1
-           }
-           hasRenderTargetTextures() {
-             return !1
-           }
-           fillRenderTargetTextures(VV) {}
-           getActiveTextures(VV) {}
-           getAnimatables(VV) {}
-           addFallbacks(VV, XV, PV) {
-             return PV
-           }
-           getSamplers(VV) {}
-           getAttributes(VV, XV, PV) {}
- ... (9 more removed lines; see GitHub link above)
+           _getRigCamPositionAndTarget(oU, yU) {
+             this.getTarget().subtractToRef(this.position, UU._TargetFocalPoint), UU._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
+             const qU = UU._TargetFocalPoint.addInPlace(this.position);
+             VU.e.TranslationToRef(-qU.x, -qU.y, -qU.z, UU._TargetTransformMatrix), UU._TargetTransformMatrix.multiplyToRef(VU.e.RotationAxis(yU.upVector, oU), UU._RigCamTransformMatrix), VU.e.TranslationToRef(qU.x, qU.y, qU.z, UU._TargetTransformMatrix), UU._RigCamTransformMatrix … [truncated]
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L905-L906` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1003-L1004) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L905-L906)

```diff
-           parse(VV, XV, PV) {
-             ZV.b.Parse((() => this), VV, XV, PV)
+           getClassName() {
+             return "TargetCamera"
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L909-L910` → after: `L1007-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1007-L1008) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L909-L910)

```diff
-           const gV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], IV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
+           const DU = "function" === typeof Symbol && Symbol.metadata ? Object.create(TU[Symbol.metadata] ?? null) : void 0;
+           oU = [(0, RU.L)()], yU = [(0, RU.J)()], ZU = [(0, RU.L)()], nU = [(0, RU.y)("lockedTargetId")], (0, qU.g)(null, null, oU, {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L912` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1010) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L912)

```diff
-             name: "name",
+             name: "updateUpVectorFromRotation",
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L916-L917` → after: `L1014-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1014-L1015) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L916-L917)

```diff
-               has: VV => "name" in VV,
-               get: VV => VV.name,
+               has: UU => "updateUpVectorFromRotation" in UU,
+               get: UU => UU.updateUpVectorFromRotation,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L919` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1017) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L919)

```diff
-                 VV.name = XV
+                 UU.updateUpVectorFromRotation = oU
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L923` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1021) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L923)

```diff
-           }, SV, jV), (0, tV.j)(null, null, PV, {
+           }, mU, CU), (0, qU.g)(null, null, yU, {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L925` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1023) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L925)

```diff
-             name: "priority",
+             name: "rotation",
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L929-L930` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1027-L1028) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L929-L930)

```diff
-               has: VV => "priority" in VV,
-               get: VV => VV.priority,
+               has: UU => "rotation" in UU,
+               get: UU => UU.rotation,
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L932` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1030) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L932)

```diff
-                 VV.priority = XV
+                 UU.rotation = oU
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L936` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1034) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L936)

```diff
-           }, cV, bV), (0, tV.j)(null, null, fV, {
+           }, wU, KU), (0, qU.g)(null, null, ZU, {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L938` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1036) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L938)

```diff
-             name: "resolveIncludes",
+             name: "speed",
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L942-L943` → after: `L1040-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1040-L1041) · [Before (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L942-L943)

```diff
-               has: VV => "resolveIncludes" in VV,
-               get: VV => VV.resolveIncludes,
+               has: UU => "speed" in UU,
+               get: UU => UU.speed,
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L945` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1043) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L945)

```diff
-                 VV.resolveIncludes = XV
+                 UU.speed = oU
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L949` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1047) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L949)

```diff
-           }, kV, LV), (0, tV.j)(null, null, IV, {
+           }, FU, eU), (0, qU.g)(null, null, nU, {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L951` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1049) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L951)

```diff
-             name: "registerForExtraEvents",
+             name: "lockedTarget",
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L955-L956` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1053-L1054) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L955-L956)

```diff
-               has: VV => "registerForExtraEvents" in VV,
-               get: VV => VV.registerForExtraEvents,
+               has: UU => "lockedTarget" in UU,
+               get: UU => UU.lockedTarget,
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L958` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1056) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L958)

```diff
-                 VV.registerForExtraEvents = XV
+                 UU.lockedTarget = oU
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L968` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1066) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L968)

```diff
-         })(), VV
+         })(), UU._RigCamTransformMatrix = new VU.e, UU._TargetTransformMatrix = new VU.e, UU._TargetFocalPoint = new VU.q, UU
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L973` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1071) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L973)

```diff
-       kV || (kV = !0, (0, cV.g)("BABYLON.MaterialPluginBase", bV))
+       CU || (CU = !0, ZU.b.AddNodeConstructor("TargetCamera", ((UU, oU) => () => new mU(UU, VU.q.Zero(), oU))))
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L976` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1074) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L976)

```diff
-   43600: (VV, XV, PV) => {
+   43342: (UU, oU, yU) => {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L978` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1076) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L978)

```diff
-       e: () => tV
+       c: () => DU
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L980-L982` → after: `L1078-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1078-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1078-L1199) · [Before (L980-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L980-L982)

```diff
-     class tV {
-       constructor() {
-         this.previousWorldMatrices = {}, this.previousBones = {}
+     var qU = yU(43281);
+     let RU = !1;
+ 
+     function DU() {
+       RU || (RU = !0, qU.d.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, qU.d.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, qU.d.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, qU.d.prototype.getAspectRatio = function(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const yU = UU.viewport;
+         return this.getRenderWidth(oU) * yU.width / (this.getRenderHeight(oU) * yU.height)
+       }, qU.d.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+ ... (106 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L984-L985` → after: `L1201-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1201-L1202) · [Before (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L984-L985)

```diff
-       static AddUniforms(VV) {
-         VV.push("previousWorld", "previousViewProjection", "mPreviousBones")
+       _swapRenderTargetWrapper(UU) {
+         super._swapRenderTargetWrapper(UU), UU._framebuffer = this._framebuffer, UU._depthStencilBuffer = this._depthStencilBuffer, UU._MSAAFramebuffer = this._MSAAFramebuffer, UU._colorTextureArray = this._colorTextureArray, UU._depthStencilTextureArray = this._depthStencilTextu … [truncated]
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L987-L992` → after: `L1204-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1204-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1204-L1215) · [Before (L987-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L987-L992)

```diff
-       static AddSamplers(VV) {}
-       bindForSubMesh(VV, XV, PV, tV, pV) {
-         if (XV.prePassRenderer && XV.prePassRenderer.enabled && XV.prePassRenderer.currentRTisSceneRT && (-1 !== XV.prePassRenderer.getIndex(2) || -1 !== XV.prePassRenderer.getIndex(11))) {
-           this.previousWorldMatrices[PV.uniqueId] || (this.previousWorldMatrices[PV.uniqueId] = tV.clone()), this.previousViewProjection || (this.previousViewProjection = XV.getTransformMatrix().clone(), this.currentViewProjection = XV.getTransformMatrix().clone());
-           const pV = XV.QL();
-           this.currentViewProjection.updateFlag !== XV.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = pV.frameId, this.previousViewProjection.oB(this.currentViewProjection), this.currentViewProjection.oB(XV.getTransformMatrix())) : this._lastUpdateFrameId !== pV.fra … [truncated]
+       createDepthStencilTexture() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           DU = arguments.length > 5 ? arguments[5] : void 0;
+         if (this._depthStencilBuffer) {
+           const UU = this._engine,
+             oU = UU._currentFramebuffer,
+             yU = this._context;
+           UU._bindUnboundFramebuffer(this._framebuffer), yU.framebufferRenderbuffer(yU.FRAMEBUFFER, yU.DEPTH_STENCIL_ATTACHMENT, yU.RENDERBUFFER, null), yU.framebufferRenderbuffer(yU.FRAMEBUFFER, yU.DEPTH_ATTACHMENT, yU.RENDERBUFFER, null), yU.framebufferRenderbuffer(yU.FRAMEBUFF … [truncated]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L995-L1001` → after: `L1219-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1219-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1219-L1264) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L995-L1001)

```diff
-     }
-   },
-   43702: (VV, XV, PV) => {
-     function tV(VV) {
-       return class extends VV {
-         constructor() {
-           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
+       shareDepth(UU) {
+         super.shareDepth(UU);
+         const oU = this._context,
+           yU = this._depthStencilBuffer,
+           qU = UU._MSAAFramebuffer || UU._framebuffer,
+           RU = this._engine;
+         UU._depthStencilBuffer && UU._depthStencilBuffer !== yU && oU.deleteRenderbuffer(UU._depthStencilBuffer), UU._depthStencilBuffer = yU;
+         const DU = UU._generateStencilBuffer ? oU.DEPTH_STENCIL_ATTACHMENT : oU.DEPTH_ATTACHMENT;
+         RU._bindUnboundFramebuffer(qU), oU.framebufferRenderbuffer(oU.FRAMEBUFFER, DU, oU.RENDERBUFFER, yU), RU._bindUnboundFramebuffer(null)
+       }
+       _bindTextureRenderTarget(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         const RU = UU._hardwareTexture;
+         if (!RU) return;
+ ... (30 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1005-L1006` → after: `L1286-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1286-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1286-L1360) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1005-L1006)

```diff
-     PV.d(XV, {
-       b: () => tV
+     let ZU = !1;
+     ZU || (ZU = !0, DU.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(UU, oU, yU) {
+       const qU = new MU(UU, oU, yU, this, this._gl);
+       return this._renderTargetWrapperCache.push(qU), qU
+     }, DU.ThinEngine.prototype.createRenderTargetTexture = function(UU, oU) {
+       const yU = this._createHardwareRenderTargetWrapper(!1, !1, UU);
+       let qU, RU, DU = !0,
+         VU = !1,
+         kU = !1,
+         MU = 1;
+       void 0 !== oU && "object" === typeof oU && (DU = oU.generateDepthBuffer ?? !0, VU = !!oU.generateStencilBuffer, kU = !!oU.noColorAttachment, qU = oU.colorAttachment, MU = oU.samples ?? 1, RU = oU.label);
+       const ZU = qU || (kU ? null : this._createInternalTexture(UU, oU, !0, 5)),
+         nU = UU.width || UU,
+         TU = UU.height || UU,
+         hU = this._currentFramebuffer,
+         PU = this._gl,
+ ... (59 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1009` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1363) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1009)

```diff
-   43591: (VV, XV, PV) => {
+   43215: (UU, oU, yU) => {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1011` → after: `L1365-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1365-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1365-L1818) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1011)

```diff
-       StandardMaterial: () => tV.h
+       b: () => qU.e
+     });
+     var qU = yU(43219);
+     (0, yU(43351).c)();
+     var RU = yU(43237);
+     let DU = !1;
+     ! function() {
+       if (DU) return;
+       DU = !0;
+       const UU = new WeakMap,
+         oU = new WeakMap,
+         yU = new WeakMap,
+         qU = new WeakMap;
+       RU.ThinEngine.prototype.getAlphaToCoverage = function() {
+         return UU.get(this) ?? !1
+       }, RU.ThinEngine.prototype.setAlphaToCoverage = function(yU) {
+ ... (438 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1013-L1014` → after: `L1820-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1820-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1820-L1828) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1013-L1014)

```diff
-     var tV = PV(43594);
-     (0, tV.d)()
+     yU(43428), yU(43459);
+     let JU = !1;
+     JU || (JU = !0, RU.ThinEngine.prototype.enableScissor = function(UU, oU, yU, qU) {
+       const RU = this._gl;
+       RU.enable(RU.SCISSOR_TEST), RU.scissor(UU, oU, yU, qU)
+     }, RU.ThinEngine.prototype.disableScissor = function() {
+       const UU = this._gl;
+       UU.disable(UU.SCISSOR_TEST)
+     })
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1016` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1830) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1016)

```diff
-   43594: (VV, XV, PV) => {
+   43219: (UU, oU, yU) => {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1018-L1019` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1832) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1018-L1019)

```diff
-       d: () => vV,
-       h: () => zV
+       e: () => lU
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1021-L1052` → after: `L1834-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1834-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1834-L1885) · [Before (L1021-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1021-L1052)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(43448),
-       IV = PV(43431),
-       SV = PV(40089),
-       gV = PV(43483),
-       jV = PV(43600),
-       ZV = PV(43605),
-       cV = PV(43455),
-       bV = PV(43615),
-       kV = PV(43612),
-       LV = PV(43665),
-       TV = PV(43661),
-       wV = PV(43669),
-       nV = PV(43672),
-       eV = PV(43659),
- ... (16 more removed lines; see GitHub link above)
+     var qU = yU(43224),
+       RU = yU(39996),
+       DU = yU(43237),
+       VU = yU(43290);
+     class kU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
+         this._enabled = !0, this._rollingFrameTime = new MU(UU)
+       }
+       sampleFrame() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.d.Now;
+         if (this._enabled) {
+           if (null != this._lastFrameTimeMs) {
+             const oU = UU - this._lastFrameTimeMs;
+             this._rollingFrameTime.add(oU)
+           }
+ ... (36 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1054` → after: `L1887-L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1887-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1887-L1910) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1054)

```diff
-         super(VV), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTU … [truncated]
+         this._samples = new Array(UU), this.reset()
+       }
+       add(UU) {
+         let oU;
+         if (this.isSaturated()) {
+           const UU = this._samples[this._pos];
+           oU = UU - this.average, this.average -= oU / (this._sampleCount - 1), this._m2 -= oU * (UU - this.average)
+         } else this._sampleCount++;
+         oU = UU - this.average, this.average += oU / this._sampleCount, this._m2 += oU * (UU - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = UU, this._pos++, this._pos %= this._samples.length
+       }
+       history(UU) {
+         if (UU >= this._sampleCount || UU >= this._samples.length) return 0;
+         const oU = this._wrapPosition(this._pos - 1);
+         return this._samples[this._wrapPosition(oU - UU)]
+       }
+       isSaturated() {
+ ... (8 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1057-L2351` → after: `L1913-L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1913-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L1913-L2186) · [Before (L1057-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L1057-L2351)

```diff
-     class iV extends((0, FV.d)(LV.b)) {}
-     let zV = (() => {
-         var VV, XV, ZV, kV, EV, OV, FV, KV, rV, dV, zV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, NV, RV, MV, AV, yV, xV, HV, mV, VX, XX, PX, tX;
-         let pX, fX, IX, SX, gX, jX, ZX, cX, bX, kX, LX, TX, wX, nX, eX, sX, YX, UX, CX, lX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP,  … [truncated]
-           FP = [],
-           KP = [],
-           rP = [],
-           WP = [],
-           dP = [],
-           aP = [],
-           iP = [],
-           zP = [],
-           uP = [],
-           vP = [],
-           DP = [],
-           BP = [],
- ... (1279 more removed lines; see GitHub link above)
+     var ZU = yU(43304),
+       nU = yU(41680),
+       TU = yU(43322),
+       hU = yU(43281),
+       PU = yU(43250);
+ 
+     function pU(UU) {
+       const oU = function(UU) {
+         if (!(0, PU.c)() || !document.body) return null;
+         const oU = document.createElement("span");
+         oU.textContent = "Hg", oU.style.font = UU;
+         const yU = document.createElement("div");
+         yU.style.display = "inline-block", yU.style.width = "1px", yU.style.height = "0px", yU.style.verticalAlign = "bottom";
+         const qU = document.createElement("div");
+         let RU, DU;
+         qU.style.whiteSpace = "nowrap", qU.appendChild(oU), qU.appendChild(yU), document.body.appendChild(qU);
+ ... (258 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2353-L2363` → after: `L2188-L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2188-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L2188-L3265) · [Before (L2353-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2353-L2363)

```diff
-             metadata: XV
-           }, rt, Wt), (0, tV.j)(null, null, zX, {
-             kind: "field",
-             name: "_useSpecularOverAlpha",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_useSpecularOverAlpha" in VV,
-               get: VV => VV._useSpecularOverAlpha,
-               set: (VV, XV) => {
-                 VV._useSpecularOverAlpha = XV
+             kU = this._rescalePostProcess.getEffect();
+           kU ? kU.executeWhenCompiled(VU) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((UU => {
+             UU.executeWhenCompiled(VU)
+           }))
+         }
+       }
+       wrapWebGLTexture(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+           RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const VU = new TU.d(UU, this._gl),
+           kU = new qU.b(this, 15, !0);
+         return kU._hardwareTexture = VU, kU.baseWidth = RU, kU.baseHeight = DU, kU.width = RU, kU.height = DU, kU.isReady = !0, kU.useMipMaps = oU, this.updateTextureSamplingMode(yU, kU), kU
+       }
+       updateWrappedWebGLTexture(UU, oU) {
+ ... (1062 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2365-L2376` → after: `L3267-L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3267-L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3267-L3302) · [Before (L2365-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2365-L2376)

```diff
-             },
-             metadata: XV
-           }, zt, ut), (0, tV.j)(null, null, vX, {
-             kind: "field",
-             name: "_useReflectionOverAlpha",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_useReflectionOverAlpha" in VV,
-               get: VV => VV._useReflectionOverAlpha,
-               set: (VV, XV) => {
-                 VV._useReflectionOverAlpha = XV
+             }(UU, oU, yU, qU, RU, kU, MU)
+           }
+           _getData(oU, yU) {
+             let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VU.n.PositionKind;
+             const RU = oU.cache,
+               kU = UU => {
+                 if (RU) {
+                   const oU = RU._vertexData || (RU._vertexData = {});
+                   return oU[UU] || this.copyVerticesData(UU, oU), oU[UU]
+                 }
+                 return this.getVerticesData(UU)
+               };
+             if (yU || (yU = kU(qU)), !yU) return null;
+             RU ? (RU._outputData ? RU._outputData.set(yU) : RU._outputData = new Float32Array(yU), yU = RU._outputData) : (oU.applyMorph && this.morphTargetManager || oU.applySkeleton && this.skeleton || oU.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) … [truncated]
+               let qU;
+               switch (oU) {
+ ... (20 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2378-L2389` → after: `L3304-L3314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3304-L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3304-L3314) · [Before (L2378-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2378-L2389)

```diff
-             },
-             metadata: XV
-           }, Bt, Qt), (0, tV.j)(null, null, BX, {
-             kind: "field",
-             name: "_disableLighting",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_disableLighting" in VV,
-               get: VV => VV._disableLighting,
-               set: (VV, XV) => {
-                 VV._disableLighting = XV
+               for (let RU = 0; RU < UU.length; RU++) {
+                 let oU = UU[RU];
+                 for (let DU = 0; DU < yU.numTargets; DU++) {
+                   const VU = yU.getTarget(DU),
+                     kU = VU.influence;
+                   if (0 !== kU) {
+                     const yU = qU(VU);
+                     yU && (oU += (yU[RU] - UU[RU]) * kU)
+                   }
+                 }
+                 UU[RU] = oU
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2391-L2402` → after: `L3316-L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3316-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3316-L3326) · [Before (L2391-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2391-L2402)

```diff
-             },
-             metadata: XV
-           }, qt, Gt), (0, tV.j)(null, null, oX, {
-             kind: "field",
-             name: "_useObjectSpaceNormalMap",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_useObjectSpaceNormalMap" in VV,
-               get: VV => VV._useObjectSpaceNormalMap,
-               set: (VV, XV) => {
-                 VV._useObjectSpaceNormalMap = XV
+             }(yU, qU, this.morphTargetManager);
+             const MU = this.bakedVertexAnimationManager;
+             let ZU = !1;
+             if (oU.applyBakedVertexAnimation && MU?.isEnabled) {
+               const UU = kU(VU.n.MatricesIndicesKind),
+                 RU = kU(VU.n.MatricesWeightsKind);
+               if (RU && UU) {
+                 const DU = this.numBoneInfluencers > 4,
+                   nU = DU ? kU(VU.n.MatricesIndicesExtraKind) : null,
+                   TU = DU ? kU(VU.n.MatricesWeightsExtraKind) : null;
+                 ZU = YU(yU, qU, MU, oU.bakedVertexAnimationSettings ?? MU.animationParameters, UU, RU, nU, TU, this.numBoneInfluencers)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2404-L2415` → after: `L3328-L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3328-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3328-L3337) · [Before (L2404-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2404-L2415)

```diff
-             },
-             metadata: XV
-           }, Rt, Mt), (0, tV.j)(null, null, qX, {
-             kind: "field",
-             name: "_useParallax",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_useParallax" in VV,
-               get: VV => VV._useParallax,
-               set: (VV, XV) => {
-                 VV._useParallax = XV
+             }
+             if (!ZU && oU.applySkeleton && this.skeleton) {
+               const oU = kU(VU.n.MatricesIndicesKind),
+                 RU = kU(VU.n.MatricesWeightsKind);
+               if (RU && oU) {
+                 const DU = this.numBoneInfluencers > 4,
+                   MU = DU ? kU(VU.n.MatricesIndicesExtraKind) : null,
+                   ZU = DU ? kU(VU.n.MatricesWeightsExtraKind) : null,
+                   nU = this.skeleton.getTransformMatrices(this);
+                 UU._ApplySkeleton(yU, qU, nU, oU, RU, MU, ZU)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2417-L2428` → after: `L3339-L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3339-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3339-L3470) · [Before (L2417-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2417-L2428)

```diff
-             },
-             metadata: XV
-           }, xt, Ht), (0, tV.j)(null, null, JX, {
-             kind: "field",
-             name: "_useParallaxOcclusion",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_useParallaxOcclusion" in VV,
-               get: VV => VV._useParallaxOcclusion,
-               set: (VV, XV) => {
-                 VV._useParallaxOcclusion = XV
+             }
+             if (!1 !== oU.updatePositionsArray && qU === VU.n.PositionKind) {
+               const UU = this._internalAbstractMeshDataInfo._positions || [],
+                 oU = UU.length;
+               if (UU.length = yU.length / 3, oU < UU.length)
+                 for (let yU = oU; yU < UU.length; yU++) UU[yU] = new DU.q;
+               for (let qU = 0, RU = 0; qU < UU.length; qU++, RU += 3) UU[qU].KqU(yU[RU], yU[RU + 1], yU[RU + 2]);
+               this._internalAbstractMeshDataInfo._positions = UU
+             }
+             return yU
+           }
+           getNormalsData() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+               oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             return this._getData({
+               applySkeleton: UU,
+ ... (116 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2430-L2441` → after: `L3472-L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3472-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3472-L3518) · [Before (L2430-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2430-L2441)

```diff
-             },
-             metadata: XV
-           }, Xp, Pp), (0, tV.j)(null, null, RX, {
-             kind: "field",
-             name: "parallaxScaleBias",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "parallaxScaleBias" in VV,
-               get: VV => VV.parallaxScaleBias,
-               set: (VV, XV) => {
-                 VV.parallaxScaleBias = XV
+             }
+             if (!mU) return kU.hit = !0, kU.pickedMesh = this, kU.distance = DU.q.Distance(UU.origin, TU.LZU.center), kU.subMeshId = -1, kU;
+             for (let DU = 0; DU < pU; DU++) {
+               const qU = PU.data[DU];
+               if (pU > 1 && !VU && !qU.canIntersects(UU)) continue;
+               const RU = qU.intersects(UU, this._positions, this.IVU(), oU, yU);
+               if (RU && (oU || !hU || RU.distance < hU.distance) && (hU = RU, hU.subMeshId = qU._id, hU._internalSubMeshId = DU, oU)) break
+             }
+             if (hU) {
+               const oU = RU ?? this.getWorldMatrix(),
+                 yU = DU.l.cp[0],
+                 qU = DU.l.cp[1];
+               DU.q.TransformCoordinatesToRef(UU.origin, oU, yU), UU.direction.scaleToRef(hU.distance, qU);
+               const VU = DU.q.TransformNormal(qU, oU).addInPlace(yU);
+               return kU.hit = !0, kU.distance = DU.q.Distance(yU, VU), kU.pickedPoint = VU, kU.pickedMesh = this, kU.bu = hU.bu || 0, kU.bv = hU.bv || 0, kU.subMeshFaceId = hU.faceId, kU.faceId = hU.faceId + PU.data[hU._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
+             }
+ ... (31 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2443-L2454` → after: `L3520-L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3520-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3520-L3553) · [Before (L2443-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2443-L2454)

```diff
-             },
-             metadata: XV
-           }, fp, Ip), (0, tV.j)(null, null, MX, {
-             kind: "field",
-             name: "_roughness",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_roughness" in VV,
-               get: VV => VV._roughness,
-               set: (VV, XV) => {
-                 VV._roughness = XV
+             }
+             this.releaseSubMeshes(qU._isDisposing);
+             const DU = qU.Ep();
+             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, DU.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), DU.wipeCaches(), qU.B3(this), this._parentContainer) {
+               const UU = this._parentContainer.meshes.indexOf(this);
+               UU > -1 && this._parentContainer.meshes.splice(UU, 1), this._parentContainer = null
+             }
+             if (yU && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !UU)
+               for (oU = 0; oU < qU.TY.length; oU++) qU.TY[oU].emitter === this && (qU.TY[oU].dispose(), oU--);
+             this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuil … [truncated]
+           }
+           _initFacetData() {
+             const UU = this._internalAbstractMeshDataInfo._facetData;
+             UU.facetNormals || (UU.facetNormals = []), UU.facetPositions || (UU.facetPositions = []), UU.facetPartitioning || (UU.facetPartitioning = new Array), UU.facetNb = this.IVU().length / 3 | 0, UU.partitioningSubdivisions = UU.partitioningSubdivisions ? UU.partitioningSub … [truncated]
+             for (let oU = 0; oU < UU.facetNb; oU++) UU.facetNormals[oU] = DU.q.Zero(), UU.facetPositions[oU] = DU.q.Zero();
+             return UU.facetDataEnabled = !0, this
+ ... (18 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2456-L2467` → after: `L3555-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3555-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3555-L3559) · [Before (L2456-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2456-L2467)

```diff
-             },
-             metadata: XV
-           }, Sp, gp), (0, tV.j)(null, null, yX, {
-             kind: "field",
-             name: "indexOfRefraction",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "indexOfRefraction" in VV,
-               get: VV => VV.indexOfRefraction,
-               set: (VV, XV) => {
-                 VV.indexOfRefraction = XV
+               if (UU.facetDepthSortFunction = function(UU, oU) {
+                   return oU.sqDistance - UU.sqDistance
+                 }, !UU.facetDepthSortFrom) {
+                 const oU = this.iW().activeCamera;
+                 UU.facetDepthSortFrom = oU ? oU.position : DU.q.Zero()
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2469-L2480` → after: `L3561-L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3561-L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3561-L3567) · [Before (L2469-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2469-L2480)

```diff
-             },
-             metadata: XV
-           }, cp, bp), (0, tV.j)(null, null, xX, {
-             kind: "field",
-             name: "invertRefractionY",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "invertRefractionY" in VV,
-               get: VV => VV.invertRefractionY,
-               set: (VV, XV) => {
-                 VV.invertRefractionY = XV
+               UU.depthSortedFacets = [];
+               for (let oU = 0; oU < UU.facetNb; oU++) {
+                 const yU = {
+                   ind: 3 * oU,
+                   sqDistance: 0
+                 };
+                 UU.depthSortedFacets.push(yU)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2482-L2493` → after: `L3569-L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3569-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3569-L3578) · [Before (L2482-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2482-L2493)

```diff
-             },
-             metadata: XV
-           }, kp, Lp), (0, tV.j)(null, null, HX, {
-             kind: "field",
-             name: "alphaCutOff",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "alphaCutOff" in VV,
-               get: VV => VV.alphaCutOff,
-               set: (VV, XV) => {
-                 VV.alphaCutOff = XV
+               UU.invertedMatrix = DU.e.Identity(), UU.facetDepthSortOrigin = DU.q.Zero()
+             }
+             UU.bbSize.x = RU.maximum.x - RU.minimum.x > eU.b ? RU.maximum.x - RU.minimum.x : eU.b, UU.bbSize.y = RU.maximum.y - RU.minimum.y > eU.b ? RU.maximum.y - RU.minimum.y : eU.b, UU.bbSize.z = RU.maximum.z - RU.minimum.z > eU.b ? RU.maximum.z - RU.minimum.z : eU.b;
+             let MU = UU.bbSize.x > UU.bbSize.y ? UU.bbSize.x : UU.bbSize.y;
+             if (MU = MU > UU.bbSize.z ? MU : UU.bbSize.z, UU.subDiv.max = UU.partitioningSubdivisions, UU.subDiv.X = Math.floor(UU.subDiv.max * UU.bbSize.x / MU), UU.subDiv.Y = Math.floor(UU.subDiv.max * UU.bbSize.y / MU), UU.subDiv.Z = Math.floor(UU.subDiv.max * UU.bbSize.z / MU … [truncated]
+               UU.depthSortedFacets.sort(UU.facetDepthSortFunction);
+               const oU = UU.depthSortedIndices.length / 3 | 0;
+               for (let qU = 0; qU < oU; qU++) {
+                 const oU = UU.depthSortedFacets[qU].ind;
+                 UU.depthSortedIndices[3 * qU] = yU[oU], UU.depthSortedIndices[3 * qU + 1] = yU[oU + 1], UU.depthSortedIndices[3 * qU + 2] = yU[oU + 2]
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2495-L2500` → after: `L3580-L3695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3580-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3580-L3695) · [Before (L2495-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2495-L2500)

```diff
-             },
-             metadata: XV
-           }, Tp, wp), (0, tV.j)(null, null, mX, {
-             kind: "field",
-             name: "_useLightmapAsShadowmap",
-             static: !1,
+               this.updateIndices(UU.depthSortedIndices, void 0, !0)
+             }
+             return this
+           }
+           getFacetLocalNormals() {
+             const UU = this._internalAbstractMeshDataInfo._facetData;
+             return UU.facetNormals || this.updateFacetData(), UU.facetNormals
+           }
+           getFacetLocalPositions() {
+             const UU = this._internalAbstractMeshDataInfo._facetData;
+             return UU.facetPositions || this.updateFacetData(), UU.facetPositions
+           }
+           getFacetLocalPartitioning() {
+             const UU = this._internalAbstractMeshDataInfo._facetData;
+             return UU.facetPartitioning || this.updateFacetData(), UU.facetPartitioning
+           }
+ ... (100 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2503-L2507` → after: `L3698-L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3698-L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3698-L3699) · [Before (L2503-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2503-L2507)

```diff
-               has: VV => "_useLightmapAsShadowmap" in VV,
-               get: VV => VV._useLightmapAsShadowmap,
-               set: (VV, XV) => {
-                 VV._useLightmapAsShadowmap = XV
-               }
+               has: UU => "_ApplySkeleton" in UU,
+               get: UU => UU._ApplySkeleton
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2510-L2519` → after: `L3702-L4201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3702-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L3702-L4201) · [Before (L2510-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2510-L2519)

```diff
-           }, np, ep), (0, tV.j)(null, null, XP, {
-             kind: "field",
-             name: "_diffuseFresnelParameters",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_diffuseFresnelParameters" in VV,
-               get: VV => VV._diffuseFresnelParameters,
-               set: (VV, XV) => {
-                 VV._diffuseFresnelParameters = XV
+           }, null, PU), yU && Object.defineProperty(UU, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: yU
+           })
+         })(), UU.OCCLUSION_TYPE_NONE = ((0, qU.j)(UU, PU), 0), UU.OCCLUSION_TYPE_OPTIMISTIC = 1, UU.OCCLUSION_TYPE_STRICT = 2, UU.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, UU.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, UU.CULLINGSTRATEGY_STANDARD = 0, UU.CULLINGSTRATEGY_BOUNDINGSPHER … [truncated]
+       })(),
+       bU = !1;
+ 
+     function xU() {
+       bU || (bU = !0, (0, OU.e)("BABYLON.AbstractMesh", HU))
+     }(PU = HU.prototype).createOrUpdateSubmeshesOctree ?? (PU.createOrUpdateSubmeshesOctree = (0, CU.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (pU = HU.prototype).getPhysicsImpostor ?? (pU.getPhysicsImpostor = (0, CU.h)("AbstractMesh", "getPhysicsImpostor")), (mU = HU … [truncated]
+   },
+   43796: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (484 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2521-L2532` → after: `L4203-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4203-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L4203-L4964) · [Before (L2521-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2521-L2532)

```diff
-             },
-             metadata: XV
-           }, Up, Cp), (0, tV.j)(null, null, tP, {
-             kind: "field",
-             name: "_opacityFresnelParameters",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_opacityFresnelParameters" in VV,
-               get: VV => VV._opacityFresnelParameters,
-               set: (VV, XV) => {
-                 VV._opacityFresnelParameters = XV
+               oU.setVerticesData(VU.n.MatricesIndicesKind, yU, UU.matricesIndices._updatable || UU.matricesIndicesUpdatable)
+             } if (UU.matricesIndicesExtra)
+             if (UU.matricesIndicesExtraExpanded || UU.matricesIndicesExtra._isExpanded) delete UU.matricesIndices._isExpanded, delete UU.matricesIndicesExtraExpanded, oU.setVerticesData(VU.n.MatricesIndicesExtraKind, UU.matricesIndicesExtra, UU.matricesIndicesExtra._updatable ||  … [truncated]
+             else {
+               const yU = [];
+               for (let oU = 0; oU < UU.matricesIndicesExtra.length; oU++) {
+                 const qU = UU.matricesIndicesExtra[oU];
+                 yU.push(255 & qU), yU.push((65280 & qU) >> 8), yU.push((16711680 & qU) >> 16), yU.push(qU >> 24 & 255)
+               }
+               oU.setVerticesData(VU.n.MatricesIndicesExtraKind, yU, UU.matricesIndicesExtra._updatable || UU.matricesIndicesExtraUpdatable)
+             } UU.matricesWeights && (wU._CleanMatricesWeights(UU, oU), oU.setVerticesData(VU.n.MatricesWeightsKind, UU.matricesWeights, UU.matricesWeights._updatable)), UU.matricesWeightsExtra && oU.setVerticesData(VU.n.MatricesWeightsExtraKind, UU.matricesWeightsExtra, UU.matric … [truncated]
+         }
+         if (UU.ZY) {
+           oU.ZY = [];
+           for (let yU = 0; yU < UU.ZY.length; yU++) {
+             const qU = UU.ZY[yU];
+ ... (746 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2534-L2545` → after: `L4966-L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4966-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L4966-L5039) · [Before (L2534-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2534-L2545)

```diff
-             },
-             metadata: XV
-           }, Op, Fp), (0, tV.j)(null, null, fP, {
-             kind: "field",
-             name: "_reflectionFresnelParameters",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_reflectionFresnelParameters" in VV,
-               get: VV => VV._reflectionFresnelParameters,
-               set: (VV, XV) => {
-                 VV._reflectionFresnelParameters = XV
+               yU.currentRenderPassId = VU
+             }
+           }
+         }
+         for (const kU of this._internalMeshDataInfo._LODLevels)
+           if (kU.mesh && !kU.mesh.isReady(RU)) return !1;
+         return !0
+       }
+       get areNormalsFrozen() {
+         return this._internalMeshDataInfo._areNormalsFrozen
+       }
+       ym() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
+       }
+       unfreezeNormals() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
+ ... (58 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2547-L2558` → after: `L5041-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L5041-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L5041-L5043) · [Before (L2547-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2547-L2558)

```diff
-             },
-             metadata: XV
-           }, Wp, dp), (0, tV.j)(null, null, SP, {
-             kind: "field",
-             name: "_refractionFresnelParameters",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_refractionFresnelParameters" in VV,
-               get: VV => VV._refractionFresnelParameters,
-               set: (VV, XV) => {
-                 VV._refractionFresnelParameters = XV
+               if (UU.verticesStart + UU.verticesCount > oU) {
+                 RU = !0;
+                 break
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2560-L2571` → after: `L5045-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L5045-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L5045-L5229) · [Before (L2560-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2560-L2571)

```diff
-             },
-             metadata: XV
-           }, zp, vp), (0, tV.j)(null, null, jP, {
-             kind: "field",
-             name: "_emissiveFresnelParameters",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_emissiveFresnelParameters" in VV,
-               get: VV => VV._emissiveFresnelParameters,
-               set: (VV, XV) => {
-                 VV._emissiveFresnelParameters = XV
+             }
+           if (!RU) return this.ZY[0]
+         }
+         return this.releaseSubMeshes(), new HU.d(0, 0, oU, 0, this.getTotalIndices() || (this.isUnIndexed ? oU : 0), this)
+       }
+       subdivide(UU) {
+         if (UU < 1) return;
+         const oU = this.getTotalIndices();
+         let yU = oU / UU | 0,
+           qU = 0;
+         for (; yU % 3 !== 0;) yU++;
+         this.releaseSubMeshes();
+         for (let RU = 0; RU < UU && !(qU >= oU); RU++) HU.d.CreateFromIndices(0, qU, qU + yU >= oU ? oU - qU : yU, this, void 0, !1), qU += yU;
+         this.refreshBoundingInfo(), this.synchronizeInstances()
+       }
+       setVerticesData(UU, oU) {
+ ... (169 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2573-L2584` → after: `L5231-L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L5231-L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L5231-L5847) · [Before (L2573-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2573-L2584)

```diff
-             },
-             metadata: XV
-           }, Qp, op), (0, tV.j)(null, null, cP, {
-             kind: "field",
-             name: "_useReflectionFresnelFromSpecular",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_useReflectionFresnelFromSpecular" in VV,
-               get: VV => VV._useReflectionFresnelFromSpecular,
-               set: (VV, XV) => {
-                 VV._useReflectionFresnelFromSpecular = XV
+               VU.sort(((UU, oU) => UU._distanceToCamera > oU._distanceToCamera ? -1 : UU._distanceToCamera < oU._distanceToCamera ? 1 : 0))
+             }
+             for (let UU = 0; UU < VU.length; UU++) {
+               const oU = VU[UU],
+                 yU = oU.getWorldMatrix();
+               yU.copyToArray(MU.instancesData, hU), this._scene.needsPreviousWorldMatrices && (oU._previousWorldMatrix ? (oU._previousWorldMatrix.copyToArray(MU.instancesPreviousData, hU), oU._previousWorldMatrix.Av(yU)) : (oU._previousWorldMatrix = yU.clone(), oU._previousWorldM … [truncated]
+               const qU = yU.LVU();
+               MU.instancesData[hU + 12] = qU[12] - mU.x, MU.instancesData[hU + 13] = qU[13] - mU.y, MU.instancesData[hU + 14] = qU[14] - mU.z, hU += 16, PU++
+             }
+           }
+         }
+         if (CU) {
+           let UU;
+           if (nU && nU.dispose(), TU && TU.dispose(), nU = new GU.e(qU, MU.instancesData, !0, 16, !1, !0), MU.instancesBuffer = nU, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+               data: {},
+               vertexBuffers: {},
+ ... (601 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2586-L2597` → after: `L5849-L6000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R5849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L5849-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L5849-L6000) · [Before (L2586-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2586-L2597)

```diff
-             },
-             metadata: XV
-           }, Gp, Jp), (0, tV.j)(null, null, kP, {
-             kind: "field",
-             name: "_useGlossinessFromSpecularMapAlpha",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_useGlossinessFromSpecularMapAlpha" in VV,
-               get: VV => VV._useGlossinessFromSpecularMapAlpha,
-               set: (VV, XV) => {
-                 VV._useGlossinessFromSpecularMapAlpha = XV
+           }
+           const sU = [];
+           YU.e.ComputeNormals(ZU, nU, sU), UU.positions = ZU, UU.indices = nU, UU.normals = sU, null !== oU && void 0 !== oU && (UU.uvs = TU), null !== RU && void 0 !== RU && (UU.colors = hU), null !== DU && void 0 !== DU && (UU.matricesIndices = PU), null !== VU && void 0 !== VU … [truncated]
+         }
+       }
+       static _instancedMeshFactory(UU, oU) {
+         throw (0, LU.k)("InstancedMesh")
+       }
+       static _PhysicsImpostorParser(UU, oU, yU) {
+         throw (0, LU.k)("PhysicsImpostor")
+       }
+       createInstance(UU) {
+         const oU = cU._instancedMeshFactory(UU, this);
+         return oU.parent = this.parent, oU
+       }
+       synchronizeInstances() {
+ ... (136 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2599-L2610` → after: `L6002-L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6002-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6002-L6524) · [Before (L2599-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2599-L2610)

```diff
-             },
-             metadata: XV
-           }, Mp, Ap), (0, tV.j)(null, null, TP, {
-             kind: "field",
-             name: "_maxSimultaneousLights",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_maxSimultaneousLights" in VV,
-               get: VV => VV._maxSimultaneousLights,
-               set: (VV, XV) => {
-                 VV._maxSimultaneousLights = XV
+               JU.b.ParseAnimationRanges(RU, yU, oU), yU.autoAnimate && oU.beginAnimation(RU, yU.autoAnimateFrom, yU.autoAnimateTo, yU.autoAnimateLoop, yU.autoAnimateSpeed || 1)
+             }
+           }
+         if (UU.thinInstances) {
+           const oU = UU.thinInstances;
+           if (qU.cRU = !!oU.enablePicking, oU.matrixData ? (qU.hqU("matrix", new Float32Array(oU.matrixData), 16, !1), qU._thinInstanceDataStorage.matrixBufferSize = oU.matrixBufferSize, qU._thinInstanceDataStorage.instancesCount = oU.instancesCount) : qU._thinInstanceDataStorage … [truncated]
+             const oU = UU.thinInstances.userThinInstance;
+             for (const UU in oU.data) qU.hqU(UU, new Float32Array(oU.data[UU]), oU.strides[UU], !1), qU._userThinInstanceBuffersStorage.sizes[UU] = oU.sizes[UU]
+           }
+         }
+         return qU
+       }
+       setPositionsForCPUSkinning() {
+         const UU = this._internalMeshDataInfo;
+         if (!UU._sourcePositions) {
+           const oU = this.getVerticesData(GU.n.PositionKind);
+ ... (507 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2612-L2623` → after: `L6526-L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6526-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6526-L6539) · [Before (L2612-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2612-L2623)

```diff
-             },
-             metadata: XV
-           }, Hp, mp), (0, tV.j)(null, null, nP, {
-             kind: "field",
-             name: "_invertNormalMapX",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_invertNormalMapX" in VV,
-               get: VV => VV._invertNormalMapX,
-               set: (VV, XV) => {
-                 VV._invertNormalMapX = XV
+               qU += yU.indices.length, RU += yU.positions.length / 3
+             }
+             const MU = kU.splice(0, 1)[0];
+             nU = MU.vertexData, oU = MU.transform, ZU = kU.map((UU => UU.vertexData)), yU = kU, this.materialInfos = DU
+           }
+           const TU = ZU.reduce(((UU, oU) => UU + (oU.indices?.length ?? 0)), nU.indices?.length ?? 0);
+           let hU = VU || ZU.some((UU => UU.indices === nU.indices)) ? nU.indices?.slice() : nU.indices;
+           if (TU > 0) {
+             let DU = hU?.length ?? 0;
+             if (hU || (hU = new Array(TU)), hU.length !== TU) {
+               if (Array.isArray(hU)) hU.length = TU;
+               else {
+                 const UU = qU || hU instanceof Uint32Array ? new Uint32Array(TU) : new Uint16Array(TU);
+                 UU.set(hU), hU = UU
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2625-L2636` → after: `L6541-L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6541-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6541-L6546) · [Before (L2625-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2625-L2636)

```diff
-             },
-             metadata: XV
-           }, Pf, tf), (0, tV.j)(null, null, sP, {
-             kind: "field",
-             name: "_invertNormalMapY",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_invertNormalMapY" in VV,
-               get: VV => VV._invertNormalMapY,
-               set: (VV, XV) => {
-                 VV._invertNormalMapY = XV
+               oU && oU.determinant() < 0 && UU._FlipFaces(hU, 0, DU)
+             }
+             let VU = nU.positions ? nU.positions.length / 3 : 0;
+             for (const {
+                 vertexData: oU,
+                 transform: qU
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2638-L2649` → after: `L6548-L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6548-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6548-L6551) · [Before (L2638-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2638-L2649)

```diff
-             },
-             metadata: XV
-           }, If, Sf), (0, tV.j)(null, null, UP, {
-             kind: "field",
-             name: "_twoSidedLighting",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_twoSidedLighting" in VV,
-               get: VV => VV._twoSidedLighting,
-               set: (VV, XV) => {
-                 VV._twoSidedLighting = XV
+               of yU)
+               if (oU.indices) {
+                 for (let UU = 0; UU < oU.indices.length; UU++) hU[DU + UU] = oU.indices[UU] + VU;
+                 qU && qU.determinant() < 0 && UU._FlipFaces(hU, DU, oU.indices.length), VU += oU.positions.length / 3, DU += oU.indices.length, RU && (yield)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2652-L2662` → after: `L6587-L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6587-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6587-L6749) · [Before (L2652-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2652-L2662)

```diff
-             metadata: XV
-           }, Zf, bf), (0, tV.j)(null, null, lP, {
-             kind: "field",
-             name: "_applyDecalMapAfterDetailMap",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "_applyDecalMapAfterDetailMap" in VV,
-               get: VV => VV._applyDecalMapAfterDetailMap,
-               set: (VV, XV) => {
-                 VV._applyDecalMapAfterDetailMap = XV
+             oU = UU(DU.n.PositionKind, this.positions),
+             yU = (yU, qU) => {
+               const RU = UU(yU, qU);
+               if (RU !== oU) throw new Error("The " + yU + "s element count (" + RU + ") does not match the positions count (" + oU + ")")
+             };
+           this.normals && yU(DU.n.NormalKind, this.normals), this.tangents && yU(DU.n.TangentKind, this.tangents), this.uvs && yU(DU.n.UVKind, this.uvs), this.uvs2 && yU(DU.n.UV2Kind, this.uvs2), this.uvs3 && yU(DU.n.UV3Kind, this.uvs3), this.uvs4 && yU(DU.n.UV4Kind, this.uvs4),  … [truncated]
+         }
+         clone() {
+           const oU = this.serialize();
+           return UU.Parse(oU)
+         }
+         serialize() {
+           const UU = {};
+           if (this.positions && (UU.positions = Array.from(this.positions)), this.normals && (UU.normals = Array.from(this.normals)), this.tangents && (UU.tangents = Array.from(this.tangents)), this.uvs && (UU.uvs = Array.from(this.uvs)), this.uvs2 && (UU.uvs2 = Array.from(this.u … [truncated]
+             UU.materialInfos = [];
+             for (const oU of this.materialInfos) {
+ ... (147 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2664-L2679` → after: `L6751-L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6751-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6751-L6866) · [Before (L2664-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2664-L2679)

```diff
-             },
-             metadata: XV
-           }, Tf, wf), XV && Object.defineProperty(VV, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: XV
-           })
-         })(), VV.ForceGLSL = !1, VV._ShaderLoader = new CV.b((() => [Promise.all([PV.e(653), PV.e(652)]).then((() => PV(55625))), Promise.all([PV.e(658), PV.e(654), PV.e(667), PV.e(657)]).then((() => PV(55816)))]), (() => [Promise.all([PV.e(674), PV.e(669)]).then((() => PV(55946) … [truncated]
-       })(),
-       uV = !1;
- 
-     function vV() {
-       uV || (uV = !0, (0, cV.h)(), (0, KV.g)("BABYLON.StandardMaterial", zV), IV.f.DefaultMaterialFactory = VV => new zV("default material", VV))
-     }
-     Object.getOwnPropertyDescriptor(zV.prototype, "decalMap") || Object.defineProperty(zV.prototype, "decalMap", (0, rV.g)("StandardMaterial", "decalMap"))
+               for (hU = 0; hU < nU; hU++) DU[hU] = -DU[hU];
+               break;
+             case UU.DOUBLESIDE: {
+               const UU = yU.length,
+                 oU = UU / 3;
+               for (let qU = 0; qU < UU; qU++) yU[UU + qU] = yU[qU];
+               for (TU = 0; TU < ZU; TU += 3) qU[TU + ZU] = qU[TU + 2] + oU, qU[TU + 1 + ZU] = qU[TU + 1] + oU, qU[TU + 2 + ZU] = qU[TU] + oU;
+               for (hU = 0; hU < nU; hU++) DU[nU + hU] = -DU[hU];
+               const PU = VU.length;
+               let pU;
+               for (pU = 0; pU < PU; pU++) VU[pU + PU] = VU[pU];
+               for (kU = kU || new RU.u(0, 0, 1, 1), MU = MU || new RU.u(0, 0, 1, 1), pU = 0, TU = 0; TU < PU / 2; TU++) VU[pU] = kU.x + (kU.z - kU.x) * VU[pU], VU[pU + 1] = kU.y + (kU.w - kU.y) * VU[pU + 1], VU[pU + PU] = MU.x + (MU.z - MU.x) * VU[pU + PU], VU[pU + PU + 1] = MU.y … [truncated]
+               break
+             }
+           }
+         }
+ ... (100 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2681` → after: `L6868-L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6868-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6868-L6875) · [Before (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2681)

```diff
-   43696: (VV, XV, PV) => {
+   43862: (UU, oU, yU) => {
+     var qU = yU(39975),
+       RU = yU(41680),
+       DU = yU(43673),
+       VU = yU(43778),
+       kU = yU(43520);
+     const MU = "bakedVertexAnimationSettingsInstanced";
+ 
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2683-L2686` → after: `L6877-L6887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6877-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6877-L6887) · [Before (L2683-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2683-L2686)

```diff
-       return class extends VV {
-         constructor() {
-           super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
-         }
+       const oU = UU.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
+       return oU instanceof Float32Array || oU instanceof Uint16Array
+     }
+ 
+     function nU(UU, oU, yU, qU) {
+       yU.jyU(Number.POSITIVE_INFINITY), qU.jyU(Number.NEGATIVE_INFINITY);
+       for (let RU = 0; RU < 3 * oU; RU += 3) {
+         const oU = UU[RU],
+           DU = UU[RU + 1],
+           VU = UU[RU + 2];
+         oU < yU.x && (yU.x = oU), DU < yU.y && (yU.y = DU), VU < yU.z && (yU.z = VU), oU > qU.x && (qU.x = oU), DU > qU.y && (qU.y = DU), VU > qU.z && (qU.z = VU)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2689-L2690` → after: `L6890-L7068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6890-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L6890-L7068) · [Before (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2689-L2690)

```diff
-     PV.d(XV, {
-       d: () => tV
+ 
+     function TU(UU, oU, yU) {
+       yU && (UU.x -= UU.x * yU.x + yU.y, UU.y -= UU.y * yU.x + yU.y, UU.z -= UU.z * yU.x + yU.y, oU.x += oU.x * yU.x + yU.y, oU.y += oU.y * yU.x + yU.y, oU.z += oU.z * yU.x + yU.y)
+     }
+ 
+     function hU(UU, oU, yU, RU, DU) {
+       const VU = qU.l.cp[7],
+         kU = qU.l.cp[8];
+       for (let MU = 0; MU < 2; ++MU)
+         for (let ZU = 0; ZU < 2; ++ZU)
+           for (let nU = 0; nU < 2; ++nU) VU.set(MU ? oU.x : UU.x, ZU ? oU.y : UU.y, nU ? oU.z : UU.z), qU.q.TransformCoordinatesToRef(VU, yU, kU), RU.minimizeInPlace(kU), DU.maximizeInPlace(kU)
+     }
+ 
+     function PU(UU, oU, yU, RU, DU) {
+       const VU = qU.l.cp[7];
+       for (let kU = 0; kU < 3 * oU; kU += 3) qU.q.TransformCoordinatesFromFloatsToRef(UU[kU], UU[kU + 1], UU[kU + 2], yU, VU), RU.minimizeInPlace(VU), DU.maximizeInPlace(VU)
+ ... (163 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2693` → after: `L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R7071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L7071) · [Before (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2693)

```diff
-   43686: (VV, XV, PV) => {
+   43818: (UU, oU, yU) => {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2695` → after: `L7073-L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L7073-L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L7073-L7074) · [Before (L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2695)

```diff
-       b: () => tV
+       e: () => KU,
+       i: () => mU
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2697-L2724` → after: `L7076-L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L7076-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L7076-L7390) · [Before (L2697-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2697-L2724)

```diff
-     class tV {
-       constructor(VV, XV) {
-         this._webGL = {
-           load: VV,
-           loaded: !1,
-           loadPromise: null
-         }, this._webGPU = {
-           load: XV,
-           loaded: !1,
-           loadPromise: null
-         }
-       }
-       getLoadCallback(VV) {
-         const XV = 1 === VV ? this._webGPU : this._webGL;
-         return XV.loaded ? void 0 : async () => {
-           await this._loadAsync(XV)
- ... (12 more removed lines; see GitHub link above)
+     var qU, RU, DU, VU, kU = yU(43384),
+       MU = yU(43388),
+       ZU = yU(43411),
+       nU = yU(40003),
+       TU = yU(39975),
+       hU = yU(43595),
+       PU = yU(40021),
+       pU = yU(43262);
+     let mU = (() => {
+       var UU;
+       let oU, yU, qU, RU, DU, VU, PU, pU, mU, CU = hU.b,
+         wU = [],
+         KU = [],
+         FU = [],
+         eU = [],
+         lU = [],
+ ... (299 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2727-L2728` → after: `L7712-L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L7712-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/312.js#L7712-L7741) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/312.js#L2727-L2728)

```diff
-       _completeLoad(VV, XV) {
-         VV.loaded = XV, VV.loadPromise = null
+     }
+ 
+     function DU(UU, oU, yU, qU, RU) {
+       const DU = () => {
+         let VU;
+         const kU = UU => {
+           UU.done ? yU(UU.value) : void 0 === VU ? VU = !0 : DU()
+         };
+         do {
+           VU = void 0, RU && RU.aborted ? qU(new Error("Aborted")) : oU(UU, kU, qU), void 0 === VU && (VU = !1)
+         } while (VU)
+       };
+       DU()
+     }
+ 
+     function VU(UU, oU) {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (235 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L4)

```diff
-   43626: (VV, XV, PV) => {
+   43520: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L6)

```diff
-       c: () => tV
+       e: () => kU,
+       h: () => mU,
+       k: () => ZU,
+       n: () => MU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L10` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L16-L17) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L9-L10)

```diff
-       constructor(VV, XV, PV) {
-         this.bu = VV, this.bv = XV, this.distance = PV, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       get FQ() {
+         return this._isDisposed
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L23-L108` → after: `L20-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L20-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L20-L49) · [Before (L23-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L23-L108)

```diff
-         this.vectors = (0, tV.b)(8, pV.o.Zero), this.center = pV.o.Zero(), this.centerWorld = pV.o.Zero(), this.extendSize = pV.o.Zero(), this.extendSizeWorld = pV.o.Zero(), this.directions = (0, tV.b)(3, pV.o.Zero), this.vectorsWorld = (0, tV.b)(8, pV.o.Zero), this.minimumWorld  … [truncated]
-       }
-       reConstruct(VV, XV, PV) {
-         const tV = VV.x,
-           fV = VV.y,
-           IV = VV.z,
-           SV = XV.x,
-           gV = XV.y,
-           jV = XV.z,
-           ZV = this.vectors;
-         this.minimum.IPV(tV, fV, IV), this.maximum.IPV(SV, gV, jV), ZV[0].IPV(tV, fV, IV), ZV[1].IPV(SV, gV, jV), ZV[2].IPV(SV, fV, IV), ZV[3].IPV(tV, gV, IV), ZV[4].IPV(tV, fV, jV), ZV[5].IPV(SV, gV, IV), ZV[6].IPV(tV, gV, jV), ZV[7].IPV(SV, fV, jV), XV.addToRef(VV, this.center) … [truncated]
-       }
-       scale(VV) {
-         const XV = IV._TmpVector3,
-           PV = this.maximum.subtractToRef(this.minimum, XV[0]),
-           tV = PV.length();
- ... (70 more removed lines; see GitHub link above)
+         let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           kU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           MU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           ZU = arguments.length > 7 ? arguments[7] : void 0,
+           nU = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, VU.b)(), UU && UU.iW ? this._engine = UU.iW().Ep() : this._engine = UU, this._updatable = yU, this._instanced = kU, this._divisor = ZU || 1, this._label = nU, oU instanceof qU.c ? (this._data = null, this._buffer = oU) … [truncated]
+       }
+       createVertexBuffer(UU, oU, yU, qU, RU) {
+         let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           VU = arguments.length > 6 ? arguments[6] : void 0;
+         const kU = DU ? oU : oU * Float32Array.BYTES_PER_ELEMENT,
+           ZU = qU ? DU ? qU : qU * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new MU(this._engine, this, UU, this._updatable, !0, ZU, void 0 === RU ? this._instanced : RU, kU, yU, void 0, void 0, !0, this._divisor || VU)
+       }
+       isUpdatable() {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L110-L111` → after: `L51-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L51-L57) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L110-L111)

```diff
-       dispose() {
-         this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
+       _rebuild() {
+         if (this._data) this._buffer = null, this.create(this._data);
+         else {
+           if (!this._buffer) return;
+           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
+           RU.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L113-L114` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L59-L60) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L113-L114)

```diff
-       static Intersects(VV, XV) {
-         return VV.intersectsMinMax(XV.minimumWorld, XV.maximumWorld)
+       update(UU) {
+         this.create(UU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L116-L119` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L62-L64) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L116-L119)

```diff
-       static IntersectsSphere(VV, XV, PV, tV) {
-         const fV = IV._TmpVector3[0];
-         pV.o.ClampToRef(PV, VV, XV, fV);
-         return pV.o.DistanceSquared(PV, fV) <= tV * tV
+       updateDirectly(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, UU, qU ? oU : oU * Float32Array.BYTES_PER_ELEMENT, yU ? yU * this.byteStride : void 0), this._data = 0 === oU && void 0 === yU ? UU : null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L121-L127` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L66-L67) · [Before (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L121-L127)

```diff
-       static IsCompletelyInFrustum(VV, XV) {
-         for (let PV = 0; PV < 6; ++PV) {
-           const tV = XV[PV];
-           for (let XV = 0; XV < 8; ++XV)
-             if (tV.dotCoordinate(VV[XV]) < 0) return !1
-         }
-         return !0
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L129-L139` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L69-L70) · [Before (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L129-L139)

```diff
-       static IsInFrustum(VV, XV) {
-         for (let PV = 0; PV < 6; ++PV) {
-           let tV = !0;
-           const pV = XV[PV];
-           for (let XV = 0; XV < 8; ++XV)
-             if (pV.dotCoordinate(VV[XV]) >= 0) {
-               tV = !1;
-               break
-             } if (tV) return !1
-         }
-         return !0
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L152-L179` → after: `L74-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L74-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L74-L119) · [Before (L152-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L152-L179)

```diff
-       constructor(VV, XV, PV) {
-         this.center = pV.o.Zero(), this.centerWorld = pV.o.Zero(), this.minimum = pV.o.Zero(), this.maximum = pV.o.Zero(), this.reConstruct(VV, XV, PV)
-       }
-       reConstruct(VV, XV, PV) {
-         this.minimum.oB(VV), this.maximum.oB(XV);
-         const tV = pV.o.Distance(VV, XV);
-         XV.addToRef(VV, this.center).scaleInPlace(.5), this.radius = .5 * tV, this._update(PV || pV.b.IdentityReadOnly)
-       }
-       scale(VV) {
-         const XV = IV._TmpVector3,
-           PV = this.maximum.subtractToRef(this.minimum, XV[0]),
-           tV = PV.length();
-         PV.normalizeFromLength(tV);
-         const pV = tV * VV,
-           fV = PV.scaleInPlace(.5 * pV),
-           SV = this.center.subtractToRef(fV, XV[1]),
- ... (12 more removed lines; see GitHub link above)
+       get FQ() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(UU) {
+         const oU = 0 != UU;
+         this._instanceDivisor = UU, oU !== this._instanced && (this._instanced = oU, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const UU = this.getData();
+         return UU ? Array.isArray(UU) ? UU.length / (this.byteStride / 4) - this.byteOffset / 4 : (UU.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(UU, oU, yU, qU, RU, VU, TU, hU, PU, pU) {
+         let mU, CU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L182-L197` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L122-L123) · [Before (L182-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L182-L197)

```diff
-       isInFrustum(VV) {
-         const XV = this.centerWorld,
-           PV = this.radiusWorld;
-         for (let tV = 0; tV < 6; tV++)
-           if (VV[tV].dotCoordinate(XV) <= -PV) return !1;
-         return !0
-       }
-       isCenterInFrustum(VV) {
-         const XV = this.centerWorld;
-         for (let PV = 0; PV < 6; PV++)
-           if (VV[PV].dotCoordinate(XV) < 0) return !1;
-         return !0
-       }
-       intersectsPoint(VV) {
-         const XV = pV.o.DistanceSquared(this.centerWorld, VV);
-         return !(this.radiusWorld * this.radiusWorld < XV)
+       _computeHashCode() {
+         this.hashCode = (MU._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L199-L207` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L125-L126) · [Before (L199-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L199-L207)

```diff
-       static Intersects(VV, XV) {
-         const PV = pV.o.DistanceSquared(VV.centerWorld, XV.centerWorld),
-           tV = VV.radiusWorld + XV.radiusWorld;
-         return !(tV * tV < PV)
-       }
-       static CreateFromCenterAndRadius(VV, XV, PV) {
-         this._TmpVector3[0].oB(VV), this._TmpVector3[1].IPV(0, 0, XV), this._TmpVector3[2].oB(VV), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].UgV(this._TmpVector3[1]);
-         const tV = new IV(this._TmpVector3[0], this._TmpVector3[2]);
-         return tV._worldMatrix = PV || pV.b.Identity(), tV
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L209-L227` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L128-L129) · [Before (L209-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L209-L227)

```diff
-     }
-     IV._TmpVector3 = (0, tV.b)(3, pV.o.Zero);
-     const SV = {
-         min: 0,
-         max: 0
-       },
-       gV = {
-         min: 0,
-         max: 0
-       },
-       jV = (VV, XV, PV) => {
-         const tV = pV.o.Dot(XV.centerWorld, VV),
-           fV = Math.abs(pV.o.Dot(XV.directions[0], VV)) * XV.extendSize.x + Math.abs(pV.o.Dot(XV.directions[1], VV)) * XV.extendSize.y + Math.abs(pV.o.Dot(XV.directions[2], VV)) * XV.extendSize.z;
-         PV.min = tV - fV, PV.max = tV + fV
-       },
-       ZV = (VV, XV, PV) => (jV(VV, XV, SV), jV(VV, PV, gV), !(SV.min > gV.max || gV.min > SV.max));
- ... (3 more removed lines; see GitHub link above)
+       getKind() {
+         return this._kind
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L229-L230` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L131-L132) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L229-L230)

```diff
-       reConstruct(VV, XV, PV) {
-         this.boundingBox.reConstruct(VV, XV, PV), this.OgV.reConstruct(VV, XV, PV)
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L232-L233` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L134-L135) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L232-L233)

```diff
-       get minimum() {
-         return this.boundingBox.minimum
+       getData() {
+         return this._buffer.getData()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L235-L236` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L137-L139) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L235-L236)

```diff
-       get maximum() {
-         return this.boundingBox.maximum
+       getFloatData(UU, oU) {
+         const yU = this.getData();
+         return yU ? (0, DU.k)(yU, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, UU, oU) : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L238-L239` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L141-L142) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L238-L239)

```diff
-       get isLocked() {
-         return this._isLocked
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L241-L242` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L144-L145) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L241-L242)

```diff
-       set isLocked(VV) {
-         this._isLocked = VV
+       getWrapperBuffer() {
+         return this._buffer
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L244-L245` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L147-L148) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L244-L245)

```diff
-       update(VV) {
-         this._isLocked || (this.boundingBox._update(VV), this.OgV._update(VV))
+       getStrideSize() {
+         return this.byteStride / (0, DU.l)(this.type)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L247-L250` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L150-L151) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L247-L250)

```diff
-       centerOn(VV, XV) {
-         const PV = cV._TmpVector3[0].oB(VV).UgV(XV),
-           tV = cV._TmpVector3[1].oB(VV).addInPlace(XV);
-         return this.boundingBox.reConstruct(PV, tV, this.boundingBox.getWorldMatrix()), this.OgV.reConstruct(PV, tV, this.boundingBox.getWorldMatrix()), this
+       xDU() {
+         return this.byteOffset / (0, DU.l)(this.type)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L252-L255` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L153-L154) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L252-L255)

```diff
-       encapsulate(VV) {
-         const XV = pV.o.Minimize(this.minimum, VV),
-           PV = pV.o.Maximize(this.maximum, VV);
-         return this.reConstruct(XV, PV, this.boundingBox.getWorldMatrix()), this
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, DU.l)(this.type) : this._size
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L257-L261` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L156-L157) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L257-L261)

```diff
-       encapsulateBoundingInfo(VV) {
-         const XV = pV.l.Matrix[0];
-         this.boundingBox.getWorldMatrix().invertToRef(XV);
-         const PV = pV.l.hL[0];
-         return pV.o.TransformCoordinatesToRef(VV.boundingBox.minimumWorld, XV, PV), this.encapsulate(PV), pV.o.TransformCoordinatesToRef(VV.boundingBox.maximumWorld, XV, PV), this.encapsulate(PV), this
+       getIsInstanced() {
+         return this._instanced
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L263-L264` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L159-L160) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L263-L264)

```diff
-       scale(VV) {
-         return this.boundingBox.scale(VV), this.OgV.scale(VV), this
+       getInstanceDivisor() {
+         return this._instanceDivisor
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L266-L270` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L162-L163) · [Before (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L266-L270)

```diff
-       isInFrustum(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if ((2 === XV || 3 === XV) && this.OgV.isCenterInFrustum(VV)) return !0;
-         if (!this.OgV.isInFrustum(VV)) return !1;
-         return !(1 !== XV && 3 !== XV) || this.boundingBox.isInFrustum(VV)
+       create(UU) {
+         this._buffer.create(UU), this._alignBuffer()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L272-L274` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L165-L166) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L272-L274)

```diff
-       get diagonalLength() {
-         const VV = this.boundingBox;
-         return VV.maximumWorld.subtractToRef(VV.minimumWorld, cV._TmpVector3[0]).length()
+       update(UU) {
+         this._buffer.update(UU), this._alignBuffer()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L276-L277` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L168-L170) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L276-L277)

```diff
-       isCompletelyInFrustum(VV) {
-         return this.boundingBox.isCompletelyInFrustum(VV)
+       updateDirectly(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._buffer.updateDirectly(UU, oU, void 0, yU), this._alignBuffer()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L279-L280` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L172-L173) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L279-L280)

```diff
-       _checkCollision(VV) {
-         return VV._canDoCollision(this.OgV.centerWorld, this.OgV.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+       dispose() {
+         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L282-L283` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L175-L178) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L282-L283)

```diff
-       intersectsPoint(VV) {
-         return !!this.OgV.centerWorld && (!!this.OgV.intersectsPoint(VV) && !!this.boundingBox.intersectsPoint(VV))
+       forEach(UU, oU) {
+         (0, DU.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, UU, this.normalized, ((UU, yU) => {
+           for (let qU = 0; qU < this._size; qU++) oU(UU[qU], yU + qU)
+         }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L285-L291` → after: `L180-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L180-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L180-L204) · [Before (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L285-L291)

```diff
-       intersects(VV, XV) {
-         if (!IV.Intersects(this.OgV, VV.OgV)) return !1;
-         if (!fV.c.Intersects(this.boundingBox, VV.boundingBox)) return !1;
-         if (!XV) return !0;
-         const PV = this.boundingBox,
-           tV = VV.boundingBox;
-         return !!ZV(PV.directions[0], PV, tV) && (!!ZV(PV.directions[1], PV, tV) && (!!ZV(PV.directions[2], PV, tV) && (!!ZV(tV.directions[0], PV, tV) && (!!ZV(tV.directions[1], PV, tV) && (!!ZV(tV.directions[2], PV, tV) && (!!ZV(pV.o.Cross(PV.directions[0], tV.directions[0]), PV … [truncated]
+       _alignBuffer() {}
+     }
+ 
+     function ZU(UU) {
+       switch (UU) {
+         case MU.UVKind:
+         case MU.UV2Kind:
+         case MU.UV3Kind:
+         case MU.UV4Kind:
+         case MU.UV5Kind:
+         case MU.UV6Kind:
+           return 2;
+         case MU.NormalKind:
+         case MU.PositionKind:
+           return 3;
+         case MU.ColorKind:
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L307` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L209) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L307)

```diff
-       -1 === VV.indexOf("vClipPlane") && VV.push("vClipPlane"), -1 === VV.indexOf("vClipPlane2") && VV.push("vClipPlane2"), -1 === VV.indexOf("vClipPlane3") && VV.push("vClipPlane3"), -1 === VV.indexOf("vClipPlane4") && VV.push("vClipPlane4"), -1 === VV.indexOf("vClipPlane5") &&  … [truncated]
+       return UU instanceof Int8Array ? MU.BYTE : UU instanceof Uint8Array ? MU.UNSIGNED_BYTE : UU instanceof Int16Array ? MU.SHORT : UU instanceof Uint16Array ? MU.UNSIGNED_SHORT : UU instanceof Int32Array ? MU.INT : UU instanceof Uint32Array ? MU.UNSIGNED_INT : MU.FLOAT
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L310-L317` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L212-L213) · [Before (L310-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L310-L317)

```diff
-     function IV(VV, XV, PV) {
-       const tV = !!(VV.clipPlane ?? XV.clipPlane),
-         pV = !!(VV.clipPlane2 ?? XV.clipPlane2),
-         fV = !!(VV.clipPlane3 ?? XV.clipPlane3),
-         IV = !!(VV.clipPlane4 ?? XV.clipPlane4),
-         SV = !!(VV.clipPlane5 ?? XV.clipPlane5),
-         gV = !!(VV.clipPlane6 ?? XV.clipPlane6);
-       tV && PV.push("#define CLIPPLANE"), pV && PV.push("#define CLIPPLANE2"), fV && PV.push("#define CLIPPLANE3"), IV && PV.push("#define CLIPPLANE4"), SV && PV.push("#define CLIPPLANE5"), gV && PV.push("#define CLIPPLANE6")
+     function TU(UU) {
+       return (0, DU.l)(UU)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L320-L328` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L216-L219) · [Before (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L320-L328)

```diff
-     function SV(VV, XV, PV) {
-       let tV = !1;
-       const pV = !!(VV.clipPlane ?? XV.clipPlane),
-         fV = !!(VV.clipPlane2 ?? XV.clipPlane2),
-         IV = !!(VV.clipPlane3 ?? XV.clipPlane3),
-         SV = !!(VV.clipPlane4 ?? XV.clipPlane4),
-         gV = !!(VV.clipPlane5 ?? XV.clipPlane5),
-         jV = !!(VV.clipPlane6 ?? XV.clipPlane6);
-       return PV.CLIPPLANE !== pV && (PV.CLIPPLANE = pV, tV = !0), PV.CLIPPLANE2 !== fV && (PV.CLIPPLANE2 = fV, tV = !0), PV.CLIPPLANE3 !== IV && (PV.CLIPPLANE3 = IV, tV = !0), PV.CLIPPLANE4 !== SV && (PV.CLIPPLANE4 = SV, tV = !0), PV.CLIPPLANE5 !== gV && (PV.CLIPPLANE5 = gV, tV = … [truncated]
+     function hU(UU, oU, yU, qU, RU, VU, kU, MU) {
+       (0, DU.f)(UU, oU, yU, qU, RU, VU, kU, ((UU, oU) => {
+         for (let yU = 0; yU < qU; yU++) MU(UU[yU], oU + yU)
+       }))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L331-L333` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L222-L223) · [Before (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L331-L333)

```diff
-     function gV(VV, XV, PV) {
-       let tV = XV.clipPlane ?? PV.clipPlane;
-       jV(VV, "vClipPlane", tV), tV = XV.clipPlane2 ?? PV.clipPlane2, jV(VV, "vClipPlane2", tV), tV = XV.clipPlane3 ?? PV.clipPlane3, jV(VV, "vClipPlane3", tV), tV = XV.clipPlane4 ?? PV.clipPlane4, jV(VV, "vClipPlane4", tV), tV = XV.clipPlane5 ?? PV.clipPlane5, jV(VV, "vClipPlane5 … [truncated]
+     function PU(UU, oU, yU, qU, RU, VU, kU, MU) {
+       return (0, DU.k)(UU, oU, yU, qU, RU, VU, kU, MU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L336-L340` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L228-L229) · [Before (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L336-L340)

```diff
-     function jV(VV, XV, PV) {
-       if (PV) {
-         const fV = tV.b.xJ()?.floatingOriginOffset || pV.o.ZeroReadOnly;
-         VV.setFloat4(XV, PV.normal.x, PV.normal.y, PV.normal.z, PV.d + pV.o.Dot(PV.normal, fV))
-       }
+     function mU() {
+       pU || (pU = !0, MU.DeduceStride = ZU, MU.GetDataType = nU, MU.GetTypeByteLength = TU, MU.ForEach = hU, MU.GetFloatData = PU)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L343` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L232) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L343)

```diff
-   43669: (VV, XV, PV) => {
+   43312: (UU, oU, yU) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L349-L380` → after: `L241-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L241-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L241-L270) · [Before (L349-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L349-L380)

```diff
-         this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
-       }
-       unBindMesh() {
-         this._mesh = null
-       }
-       addFallback(VV, XV) {
-         this._defines[VV] || (VV < this._currentRank && (this._currentRank = VV), VV > this._maxRank && (this._maxRank = VV), this._defines[VV] = new Array), this._defines[VV].push(XV)
-       }
-       addCPUSkinningFallback(VV, XV) {
-         this._mesh = XV, VV < this._currentRank && (this._currentRank = VV), VV > this._maxRank && (this._maxRank = VV)
-       }
-       get hasMoreFallbacks() {
-         return this._currentRank <= this._maxRank
-       }
-       reduce(VV, XV) {
-         if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
- ... (16 more removed lines; see GitHub link above)
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = qU._Counter++
+       }
+     }
+     qU._Counter = 0
+   },
+   43518: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU
+     });
+     var qU = yU(39975),
+       RU = yU(43520);
+     class DU {
+       constructor() {
+         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
+       }
+       getNormal() {
+ ... (14 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L382-L387` → after: `L272-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L272-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L272-L308) · [Before (L382-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L382-L387)

```diff
-           const XV = this._defines[this._currentRank];
-           if (XV)
-             for (let PV = 0; PV < XV.length; PV++) VV = VV.replace("#define " + XV[PV], "");
-           this._currentRank++
-         }
-         return VV
+           const UU = this.pickedMesh.getVerticesData(RU.n.PositionKind),
+             oU = DU ? qU.q.FromArrayToRef(UU, 3 * DU[3 * this.faceId], VU) : VU.KqU(UU[3 * this.faceId * 3], UU[3 * this.faceId * 3 + 1], UU[3 * this.faceId * 3 + 2]),
+             ZU = DU ? qU.q.FromArrayToRef(UU, 3 * DU[3 * this.faceId + 1], kU) : kU.KqU(UU[3 * (3 * this.faceId + 1)], UU[3 * (3 * this.faceId + 1) + 1], UU[3 * (3 * this.faceId + 1) + 2]),
+             nU = DU ? qU.q.FromArrayToRef(UU, 3 * DU[3 * this.faceId + 2], MU) : MU.KqU(UU[3 * (3 * this.faceId + 2)], UU[3 * (3 * this.faceId + 2) + 1], UU[3 * (3 * this.faceId + 2) + 2]),
+             TU = oU.subtract(ZU),
+             hU = nU.subtract(ZU);
+           yU = qU.q.Cross(TU, hU)
+         }
+         const ZU = (UU, oU) => {
+           if (-1 !== this.thinInstanceIndex) {
+             const yU = UU._thinInstanceDataStorage.matrixData,
+               RU = this.thinInstanceIndex << 4;
+             if (yU && yU.length > RU) {
+               const UU = qU.l.Matrix[0];
+               qU.e.FromArrayToRef(yU, RU, UU), qU.q.TransformNormalToRef(oU, UU, oU)
+             }
+ ... (21 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L391` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L312) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L391)

```diff
-   43615: (VV, XV, PV) => {
+   43359: (UU, oU, yU) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L393` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L314) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L393)

```diff
-       e: () => eV
+       b: () => DU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L395-L435` → after: `L316-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L316-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L316-L357) · [Before (L395-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L395-L435)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(43439),
-       IV = PV(39997),
-       SV = PV(39991),
-       gV = PV(43622),
-       jV = PV(43472),
-       ZV = PV(41666),
-       cV = PV(40651),
-       bV = PV(43645),
-       kV = PV(43358);
-     let LV = (() => {
-       var VV;
-       let XV, PV, fV, IV, SV, gV, jV, ZV, cV, bV, LV, TV, wV = [];
-       return VV = class {
-         constructor() {
- ... (25 more removed lines; see GitHub link above)
+     var qU = yU(43237);
+     let RU = !1;
+ 
+     function DU() {
+       RU || (RU = !0, qU.ThinEngine.prototype.updateDynamicIndexBuffer = function(UU, oU) {
+         let yU;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(UU), yU = UU.is32Bits ? oU instanceof Uint32Array ? oU : new Uint32Array(oU) : oU instanceof Uint16Array ? oU : new Uint16Array(oU), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, yU, … [truncated]
+       }, qU.ThinEngine.prototype.updateDynamicVertexBuffer = function(UU, oU, yU, qU) {
+         this.bindArrayBuffer(UU), void 0 === yU && (yU = 0);
+         const RU = oU.byteLength || oU.length;
+         void 0 === qU || qU >= RU && 0 === yU ? oU instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, yU, new Float32Array(oU)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, yU, oU) : oU instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, yU, new Floa … [truncated]
+       })
+     }
+   },
+   43322: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (26 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L437-L438` → after: `L359-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L359-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L359-L680) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L437-L438)

```diff
-         set funcMask(VV) {
-           this._funcMask = VV
+       }
+       getMSAARenderBuffer() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[UU] ?? null
+       }
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       }
+     }
+   },
+   43281: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => KU
+     });
+     var qU = yU(40003),
+       RU = yU(43240),
+ ... (306 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L440-L441` → after: `L682-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L682-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L682-L694) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L440-L441)

```diff
-         get opStencilFail() {
-           return this._opStencilFail
+       }
+       _rebuildInternalTextures() {
+         const UU = this._internalTexturesCache.slice();
+         for (const oU of UU) oU._rebuild()
+       }
+       _rebuildRenderTargetWrappers() {
+         const UU = this._renderTargetWrapperCache.slice();
+         for (const oU of UU) oU.textures?.some((UU => 15 === UU.source)) || oU._rebuild()
+       }
+       _rebuildEffects() {
+         for (const UU in this._compiledEffects) {
+           const oU = this._compiledEffects[UU];
+           oU._pipelineContext = null, oU._prepareEffect()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L443-L444` → after: `L696-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L696-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L696-L741) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L443-L444)

```diff
-         set opStencilFail(VV) {
-           this._opStencilFail = VV
+         RU.e.ResetCache()
+       }
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
+       }
+       _flagContextRestored() {
+         VU.d.Warn(this.name + " context successfully restored."), this.Xp.notifyObservers(this), this._contextWasLost = !1
+       }
+       _restoreEngineAfterContextLost(UU) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const oU = this._depthCullingState.depthTest,
+             yU = this._depthCullingState.depthFunc,
+             qU = this._depthCullingState.depthMask,
+             RU = this._stencilState.stencilTest;
+           UU(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = oU, this._depthCullingState.depthFunc = yU, this._depthCullingState.depthMask = qU, this._stencilState.stencilTest = RU, this._flagContextRestored()
+ ... (30 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L446-L447` → after: `L743-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L743-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L743-L773) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L446-L447)

```diff
-         get opDepthFail() {
-           return this._opDepthFail
+         return this._emptyCubeTexture
+       }
+       set framebufferDimensionsObject(UU) {
+         this._framebufferDimensionsObject = UU
+       }
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(UU) {
+         if (!UU) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const oU = this._activeRenderLoops.indexOf(UU);
+         oU >= 0 && (this._activeRenderLoops.splice(oU, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+ ... (15 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L449-L450` → after: `L775-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L775-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L775-L796) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L449-L450)

```diff
-         set opDepthFail(VV) {
-           this._opDepthFail = VV
+       }
+       WG() {
+         this.onBeginFrameObservable.notifyObservers(this)
+       }
+       QT() {
+         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       }
+       get maxFPS() {
+         return this._maxFPS
+       }
+       set maxFPS(UU) {
+         this._maxFPS = UU, void 0 !== UU && (this._minFrameTime = UU <= 0 ? Number.MAX_VALUE : 1e3 / UU)
+       }
+       _isOverFrameTime(UU) {
+         if (!UU || void 0 === this._maxFPS) return !1;
+         const oU = UU - this._lastFrameTime;
+ ... (6 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L452-L453` → after: `L798-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L798-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L798-L804) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L452-L453)

```diff
-         get opStencilDepthPass() {
-           return this._opStencilDepthPass
+       }
+       _renderLoop(UU) {
+         this._processFrame(UU), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let UU = 0; UU < this._activeRenderLoops.length; UU++) {
+           (0, this._activeRenderLoops[UU])()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L455-L456` → after: `L806-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L806-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L806-L943) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L455-L456)

```diff
-         set opStencilDepthPass(VV) {
-           this._opStencilDepthPass = VV
+       }
+       _renderViews() {
+         return !1
+       }
+       _queueNewFrame(UU, oU) {
+         return wU(UU, oU)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.ip = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.i … [truncated]
+       }
+       runRenderLoop(UU) {
+         -1 === this._activeRenderLoops.indexOf(UU) && (this._activeRenderLoops.push(UU), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
+       }
+ ... (122 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L458-L459` → after: `L945-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L945-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L945-L1047) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L458-L459)

```diff
-         get backOpStencilFail() {
-           return this._backOpStencilFail
+         return rU
+       }
+       _rebuildBuffers() {
+         for (const UU of this._uniformBuffers) UU._rebuildAfterContextLost()
+       }
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
+       }
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, mU.c)() ? document : null
+       }
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
+       }
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
+ ... (87 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L461-L462` → after: `L1049-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1049-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1049-L1144) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L461-L462)

```diff
-         set backOpStencilFail(VV) {
-           this._backOpStencilFail = VV
+         return !0
+       }
+       createRawTexture(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU) {
+         throw (0, PU.k)("engine.rawTexture")
+       }
+       createRawCubeTexture(UU, oU, yU, qU, RU, DU, VU, kU) {
+         throw (0, PU.k)("engine.rawTexture")
+       }
+       createRawTexture3D(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU) {
+         throw (0, PU.k)("engine.rawTexture")
+       }
+       createRawTexture2DArray(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU) {
+         throw (0, PU.k)("engine.rawTexture")
+       }
+       _sharedInit(UU) {
+         this._renderingCanvas = UU
+ ... (80 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L464-L465` → after: `L1146-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1146-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1146-L1208) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L464-L465)

```diff
-         get backOpDepthFail() {
-           return this._backOpDepthFail
+       }
+       static GetCompatibleTextureLoader(UU, oU) {
+         return null
+       }
+     }
+     KU._RenderPassIdCounter = 0, KU._RescalePostProcessFactory = null, KU.CollisionsEpsilon = .001, KU.QueueNewFrame = wU
+   },
+   43243: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
+     });
+     class qU {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersRepository : qU.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+ ... (47 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L467-L468` → after: `L1210-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1210-L1230) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L467-L468)

```diff
-         set backOpDepthFail(VV) {
-           this._backOpDepthFail = VV
+         RU.forEach(((UU, oU) => {
+           DU[UU] = oU
+         }));
+         for (const nU of MU.getAttributes(this, VU)) kU.push(nU)
+       }
+       dispose() {
+         this._uniforms = {}, this._isDisposed = !0
+       }
+       _cacheMatrix(UU, oU) {
+         const yU = this._valueCache[UU],
+           qU = oU.updateFlag;
+         if (void 0 !== yU && yU === qU) return !1;
+         const RU = oU.LVU();
+         let DU = this._matrixValueCache[UU];
+         if (void 0 !== yU && null !== yU && void 0 !== DU) {
+           let oU = !0;
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L470-L471` → after: `L1232-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1232-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1232-L1448) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L470-L471)

```diff
-         get backOpStencilDepthPass() {
-           return this._backOpStencilDepthPass
+         return void 0 === DU && (DU = this._matrixValueCache[UU] = new Float32Array(16)), DU.set(RU), this._valueCache[UU] = qU, !0
+       }
+       _cacheFloat2(UU, oU, yU) {
+         let qU = this._valueCache[UU];
+         if (!qU || 2 !== qU.length) return qU = [oU, yU], this._valueCache[UU] = qU, !0;
+         let RU = !1;
+         return qU[0] !== oU && (qU[0] = oU, RU = !0), qU[1] !== yU && (qU[1] = yU, RU = !0), RU
+       }
+       _cacheFloat3(UU, oU, yU, qU) {
+         let RU = this._valueCache[UU];
+         if (!RU || 3 !== RU.length) return RU = [oU, yU, qU], this._valueCache[UU] = RU, !0;
+         let DU = !1;
+         return RU[0] !== oU && (RU[0] = oU, DU = !0), RU[1] !== yU && (RU[1] = yU, DU = !0), RU[2] !== qU && (RU[2] = qU, DU = !0), DU
+       }
+       _cacheFloat4(UU, oU, yU, qU, RU) {
+         let DU = this._valueCache[UU];
+ ... (201 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L473-L474` → after: `L1450-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1450-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1450-L1509) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L473-L474)

```diff
-         set backOpStencilDepthPass(VV) {
-           this._backOpStencilDepthPass = VV
+       }
+       qU.deleteShader(RU), qU.deleteShader(DU), UU.vertexShader = void 0, UU.fragmentShader = void 0, UU.onCompiled && (UU.onCompiled(), UU.onCompiled = void 0)
+     }
+ 
+     function mU(UU, oU, yU, qU, RU, DU, VU, MU, TU) {
+       let hU = arguments.length > 10 ? arguments[10] : void 0,
+         PU = arguments.length > 11 ? arguments[11] : void 0,
+         pU = arguments.length > 12 ? arguments[12] : void 0;
+       const mU = kU(UU.context);
+       PU || (PU = mU.createRawShaderProgramInjection ?? ZU), pU || (pU = mU.createShaderProgramInjection ?? nU);
+       const CU = UU;
+       CU.program = qU ? PU(CU, oU, yU, CU.context, TU) : pU(CU, oU, yU, MU, CU.context, TU), CU.program.__SPECTOR_rebuildProgram = VU, hU()
+     }
+ 
+     function CU(UU, oU, yU, qU, DU, VU) {
+       return wU((0, RU.c)(UU, yU, qU), oU, DU, VU)
+ ... (44 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L476-L477` → after: `L1511-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1511-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1511-L1537) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L476-L477)

```diff
-         get mask() {
-           return this._mask
+         return UU
+       }
+     }
+     const nU = /(flat\s)?\s*varying\s*.*/;
+     class TU {
+       constructor() {
+         this.shaderLanguage = 0
+       }
+       attributeProcessor(UU) {
+         return UU.replace("attribute", "in")
+       }
+       varyingCheck(UU, oU) {
+         return nU.test(UU)
+       }
+       varyingProcessor(UU, oU) {
+         return UU.replace("varying", oU ? "in" : "out")
+ ... (11 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L479-L480` → after: `L1539-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1539-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1539-L1637) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L479-L480)

```diff
-         set mask(VV) {
-           this._mask = VV
+         return UU
+       }
+     }
+     var hU = yU(43304),
+       PU = yU(43315),
+       pU = yU(43322),
+       mU = yU(43224),
+       CU = yU(43259),
+       wU = yU(43247),
+       KU = yU(43331),
+       FU = yU(43293);
+     class eU {}
+     class lU extends DU.d {
+       get name() {
+         return this._name
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L482-L483` → after: `L1639-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1639-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1639-L1655) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L482-L483)

```diff
-         get enabled() {
-           return this._enabled
+         this._sharedInit(DU), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== yU.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = yU.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
+         for (let RU = 0; RU < this._caps.maxVertexAttribs; RU++) this._currentBufferPointers[RU] = new eU;
+         this._shaderProcessor = this.Om > 1 ? new TU : new ZU;
+         const VU = `Babylon.js v${lU.Version}`;
+         kU.d.Log(VU + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", VU);
+         const MU = (0, RU.A)(this._gl);
+         MU.validateShaderPrograms = this.validateShaderPrograms, MU.parallelShaderCompile = this._caps.parallelShaderCompile
+       }
+       _clearEmptyResources() {
+         this._dummyFramebuffer = null, super._clearEmptyResources()
+       }
+       _getShaderProcessingContext(UU) {
+         return null
+       }
+       areAllEffectsReady() {
+         for (const UU in this._compiledEffects) {
+ ... (1 more added lines; see GitHub link above)
```
