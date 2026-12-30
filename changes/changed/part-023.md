# Changed — Bundle Modifications Report (Part 023 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `23 / 85` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (529 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 372. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8731-L8740` → after: `L7385-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7385-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7385-L7388) · [Before (L8731-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8731-L8740)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const mm = this._scene.textures.indexOf(this);
-             if (mm >= 0 && this._scene.textures.splice(mm, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const mm = this._parentContainer.textures.indexOf(this);
-               mm > -1 && this._parentContainer.textures.splice(mm, 1), this._parentContainer = null
-             }
-           }
-           this.AUm.notifyObservers(this), this.AUm.clear(), this.metadata = null, super.dispose()
+         setGroupPropertiesForFlags(mm) {
+           let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Qm;
+           this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Qm = this.featureFlags) || void 0 === Qm || Qm.setGroupPropertiesForFlags(mm, xm))
```

#### 373. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8742-L8746` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7390-L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7390-L7392) · [Before (L8742-L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8742-L8746)

```diff
-         serialize() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !mm) return null;
-           const Hm = bm.b.Serialize(this);
-           return bm.b.AppendSerializedAnimations(this, Hm), Hm
+         resetGroupPropertiesForFlags(mm) {
+           var xm;
+           null === (xm = this.featureFlags) || void 0 === xm || xm.resetGroupPropertiesForFlags(mm)
```

#### 374. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8748-L9019` → after: `L7394-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7394-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7394-L7431) · [Before (L8748-L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8748-L9019)

```diff
-         static WhenAllReady(mm, Hm) {
-           let Um = mm.length;
-           if (0 !== Um)
-             for (let dm = 0; dm < mm.length; dm++) {
-               const xm = mm[dm];
-               if (xm.isReady()) 0 === --Um && Hm();
-               else {
-                 const mm = xm.onLoadObservable;
-                 mm ? mm.addOnce((() => {
-                   0 === --Um && Hm()
-                 })) : 0 === --Um && Hm()
-               }
-             } else Hm()
-         }
-         static _IsScene(mm) {
-           return "Scene" === mm.getClassName()
- ... (256 more removed lines; see GitHub link above)
+         reset(mm) {
+           const xm = GQ(mm) ? mm : null == mm ? void 0 : mm.resetDeviceID,
+             Qm = GQ(mm) || null == mm ? void 0 : mm.bootstrap;
+           this._reset(xm, !1, Qm)
+         }
+         _reset(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Qm = arguments.length > 2 ? arguments[2] : void 0;
+           var am, Xm, Om, nm, gm, Ym;
+           if (In.info("reset"), !this.__loaded) return In.uninitializedWarning("posthog.reset");
+           const cm = null == Qm ? void 0 : Qm.sessionID;
+           this.config.bootstrap = Qm || (null === (am = this._originalUserConfig) || void 0 === am ? void 0 : am.bootstrap) || {}, null === (Xm = this.featureFlags) || void 0 === Xm || null === (Om = Xm.updateConfig) || void 0 === Om || Om.call(Xm, this.config, this._shouldDisabl … [truncated]
+           const Km = this.get_property(om),
+             ym = this.get_property(Sm),
+             em = this.get_property(Wm);
+           null === (nm = this.sessionRecording) || void 0 === nm || nm.flushBeforeIdentityReset();
+ ... (22 more added lines; see GitHub link above)
```

#### 375. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9021-L9032` → after: `L7433-L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7433-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7433-L7439) · [Before (L9021-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9021-L9032)

```diff
-           },
-           metadata: Am
-         }, BH, PH), (0, dm.h)(null, null, tm, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "invertZ" in mm,
-             get: mm => mm.invertZ,
-             set: (mm, Hm) => {
-               mm.invertZ = Hm
+             if (this.register({
+                 $last_posthog_reset: (new Date).toISOString()
+               }, 1), Qm && (Qm.distinctID && !this._inCookielessMode() && (null === (fm = this.persistence) || void 0 === fm || fm.set_property("$user_state", Qm.isIdentifiedID ? "identified" : "anonymous"), this.register({
+                 distinct_id: Qm.distinctID
+               })), null === (sm = this.featureFlags) || void 0 === sm || sm.initialize(), !rQ(cm) && !(null === (Gm = this.sessionManager) || void 0 === Gm ? void 0 : Gm.setBootstrapSessionId(cm, !0)))) {
+               const mm = PX({}, Qm);
+               delete mm.sessionID, this.config.bootstrap = mm
```

#### 376. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9034-L9045` → after: `L7441-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7441-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7441-L7497) · [Before (L9034-L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9034-L9045)

```diff
-           },
-           metadata: Am
-         }, LH, FH), (0, dm.h)(null, null, jm, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "lodLevelInAlpha" in mm,
-             get: mm => mm.lodLevelInAlpha,
-             set: (mm, Hm) => {
-               mm.lodLevelInAlpha = Hm
+             delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Dm = !0
+           } finally {
+             var hm, Um;
+             this._isConsentTransition = Vm, bm && (null === (hm = this.persistence) || void 0 === hm || null === (Um = hm._endCookieSyncSuppression) || void 0 === Um || Um.call(hm, Dm))
+           }
+           this.reloadFeatureFlags()
+         }
+         shutdown(mm) {
+           var xm = this;
+           return iQ((function*() {
+             if (!xm.__loaded) return void In.uninitializedWarning("posthog.shutdown");
+             xm._isShutdown = !0, clearTimeout(xm._extensionInitTimeout), xm._extensionInitTimeout = void 0;
+             const mm = xm._featureFlagsReloadingUnsubscribe;
+             xm._featureFlagsReloadingUnsubscribe = void 0;
+             for (const Qm of [() => {
+                 var mm;
+ ... (41 more added lines; see GitHub link above)
```

#### 377. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9047-L9058` → after: `L7499-L7560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7499-L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7499-L7560) · [Before (L9047-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9047-L9058)

```diff
-           },
-           metadata: Am
-         }, hH, bH), (0, dm.h)(null, null, zm, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "isRenderTarget" in mm,
-             get: mm => mm.isRenderTarget,
-             set: (mm, Hm) => {
-               mm.isRenderTarget = Hm
+           }))()
+         }
+         setIdentity(mm, xm) {
+           var Qm;
+           delete this.config.identity_claims, this.config.identity_distinct_id = mm, this.config.identity_hash = xm, this.alias(mm), null === (Qm = this.conversations) || void 0 === Qm || Qm._onIdentityChanged()
+         }
+         clearIdentity() {
+           var mm;
+           delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (mm = this.conversations) || void 0 === mm || mm._onIdentityCleared()
+         }
+         get_distinct_id() {
+           return this.get_property("distinct_id")
+         }
+         getGroups() {
+           return this.get_property("$groups") || {}
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 378. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9060-L9082` → after: `L7562-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7562-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7562-L7828) · [Before (L9060-L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9060-L9082)

```diff
-           },
-           metadata: Am
-         }, aH, kH), Am && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Am
-         })
-       })(), mm.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, mm
-     })();
-     (hm = km.prototype).forceSphericalPolynomialsRecompute ?? (hm.forceSphericalPolynomialsRecompute = (0, am.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(km.prototype, "sphericalPolynomial") || Object.defineProperty(km.prototype, "sph … [truncated]
-   },
-   44079: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
-     });
- ... (7 more removed lines; see GitHub link above)
+             const Zm = this._checkLocalStorageForDebug(this.config.debug);
+             var Jm;
+             GQ(Zm) && (this.config.debug = Zm), GQ(this.config.debug) && (this.config.debug ? (Om.DEBUG = !0, eg._is_supported() && eg._set("ph_debug", !0), In.info("set_config", {
+               config: mm,
+               oldConfig: xm,
+               newConfig: PX({}, this.config)
+             })) : (Om.DEBUG = !1, eg._is_supported() && eg._remove("ph_debug"))), null === (Qm = this.featureFlags) || void 0 === Qm || null === (am = Qm.updateConfig) || void 0 === am || am.call(Qm, this.config, this._shouldDisableFlags()), null === (Xm = this.exceptionObserver) … [truncated]
+           }
+         }
+         _overrideSDKInfo(mm, xm) {
+           Om.LIB_NAME = mm, Om.LIB_VERSION = xm
+         }
+         startSessionRecording(mm) {
+           const xm = !0 === mm,
+             Qm = {
+               sampling: xm || !!(null == mm ? void 0 : mm.sampling),
+ ... (251 more added lines; see GitHub link above)
```

#### 379. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9084-L9085` → after: `L7830-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7830-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7830-L8307) · [Before (L9084-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9084-L9085)

```diff
-       get wrapV() {
-         return this._cachedWrapV
+     };
+     const LK = "$copy_autocapture",
+       CK = En("[AutoCapture]");
+ 
+     function RK(mm, xm) {
+       return xm.length > mm ? xm.slice(0, mm) + "..." : xm
+     }
+ 
+     function HK(mm) {
+       if (mm.previousElementSibling) return mm.previousElementSibling;
+       let xm = mm;
+       do {
+         xm = xm.previousSibling
+       } while (xm && !Gg(xm));
+       return xm
+     }
+ ... (462 more added lines; see GitHub link above)
```

#### 380. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9087-L9088` → after: `L8309-L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8309-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8309-L8358) · [Before (L9087-L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9087-L9088)

```diff
-       set wrapV(mm) {
-         this._cachedWrapV = mm
+     }
+     const ny = En("[TracingHeaders]"),
+       gy = En("[Web Vitals]"),
+       Yy = 9e5,
+       vy = ["CLS", "FCP", "INP", "LCP"],
+       cy = ["INP", "LCP"],
+       Ky = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       yy = "disabled",
+       ey = "lazy_loading",
+       Fy = En("[SessionRecording]"),
+       by = [sx, Gx, fx, hx, Ux, Nx, wx, Ix, Ex],
+       Vy = En("[Heatmaps]");
+ 
+     function Dy(mm) {
+       return AQ(mm) && "clientX" in mm && "clientY" in mm && dQ(mm.clientX) && dQ(mm.clientY)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9090-L9091` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8360-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8360-L8364) · [Before (L9090-L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9090-L9091)

```diff
-       get wrapR() {
-         return this._cachedWrapR
+       dispose() {
+         var mm, xm, Qm, am, Xm;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, null === (xm = this._surveyEventReceiver) || void 0  … [truncated]
+           mm.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (Xm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Xm || Xm.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 382. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9093-L9094` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8366-L8367) · [Before (L9093-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9093-L9094)

```diff
-       set wrapR(mm) {
-         this._cachedWrapR = mm
+       get _config() {
+         return this._configSource.get()
```

#### 383. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9096-L9097` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8369-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8369-L8370) · [Before (L9096-L9097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9096-L9097)

```diff
-       get anisotropicFilteringLevel() {
-         return this._cachedAnisotropicFilteringLevel
+       initialize() {
+         this.loadIfEnabled()
```

#### 384. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9099-L9100` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8372-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8372-L8415) · [Before (L9099-L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9099-L9100)

```diff
-       set anisotropicFilteringLevel(mm) {
-         this._cachedAnisotropicFilteringLevel = mm
+       reset() {
+         var mm, xm;
+         null === (mm = this._surveyManager) || void 0 === mm || null === (xm = mm.clearInMemoryInProgressSurveyState) || void 0 === xm || xm.call(mm);
+         try {
+           var Qm;
+           null === (Qm = this._surveyEventReceiver) || void 0 === Qm || Qm.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const mm = [];
+           for (let xm = 0; xm < localStorage.length; xm++) {
+             const Qm = localStorage.key(xm);
+             ((null == Qm ? void 0 : Qm.startsWith("seenSurvey_")) || (null == Qm ? void 0 : Qm.startsWith("inProgressSurvey_"))) && mm.push(Qm)
+           }
+           mm.forEach((mm => localStorage.removeItem(mm)))
+         } catch (mm) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9102-L9103` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8417-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8417-L8424) · [Before (L9102-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9102-L9103)

```diff
-       get comparisonFunction() {
-         return this._comparisonFunction
+       _completeSurveyInitialization(mm, xm) {
+         var Qm, am;
+         if (this._disposed) return;
+         this._surveyManager = mm(xm), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const Xm = null === (Qm = null !== (am = this._client) && void 0 !== am ? am : this._initialClientState) || void 0 === Qm ? void 0 : Qm.kv.get(gx);
+         Xm && this._registerEventOrActionBasedSurveys(Xm), eK.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 386. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9105-L9106` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8426-L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8426-L8433) · [Before (L9105-L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9105-L9106)

```diff
-       set comparisonFunction(mm) {
-         this._comparisonFunction = mm
+       _handleSurveyLoadError(mm, xm) {
+         this._surveyInitializationFailed = !0, eK.error(mm, xm), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: mm
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: mm
+         })
```

#### 387. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9108-L9109` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8435-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8435-L8440) · [Before (L9108-L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9108-L9109)

```diff
-       get useMipMaps() {
-         return this._useMipMaps
+       onSurveysLoaded(mm) {
+         return this._surveyCallbacks.push(mm), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((xm => xm !== mm))
+         }
```

#### 388. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9111-L9112` → after: `L8442-L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8442-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8442-L8492) · [Before (L9111-L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9111-L9112)

```diff
-       set useMipMaps(mm) {
-         this._useMipMaps = mm
+       getSurveys(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var Qm;
+         const am = null !== (Qm = this._client) && void 0 !== Qm ? Qm : this._initialClientState;
+         if (!am || this._disposed) return;
+         if (this._config.disableSurveys) return eK.info(oy), mm([]);
+         const Xm = am.kv.get(gx);
+         if (Xm && !xm) return mm(Xm, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((xm => {
+           let {
+             surveys: Qm,
+             context: am
+           } = xm;
+           this._disposed || mm(Qm, am)
+ ... (35 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9114-L9115` → after: `L8494-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8494-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8494-L8523) · [Before (L9114-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9114-L9115)

```diff
-       constructor() {
-         this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
+       _handleSurveyResponse(mm, xm) {
+         if (this._disposed) return {
+           surveys: [],
+           context: {
+             isLoaded: !1,
+             error: ky
+           }
+         };
+         const Qm = xm.statusCode;
+         if (200 !== Qm || !xm.json) {
+           const mm = `Surveys API could not be loaded, status: ${Qm}`;
+           return 0 !== Qm ? eK.error(mm) : xm.error || eK.warn(mm), this._lastSurveyRefreshFailedAt = Date.now(), {
+             surveys: [],
+             context: {
+               isLoaded: !1,
+               error: mm
+ ... (14 more added lines; see GitHub link above)
```

#### 390. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9117-L9124` → after: `L8525-L8533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8525-L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8525-L8533) · [Before (L9117-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9117-L9124)

```diff
-       setParameters() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
-           Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return this._cachedWrapU = mm, this._cachedWrapV = Hm, this._cachedWrapR = Um, this._cachedAnisotropicFilteringLevel = dm, this.samplingMode = xm, this._comparisonFunction = Am, this
+       _registerEventOrActionBasedSurveys(mm) {
+         var xm;
+         const Qm = mm.filter((mm => function(mm) {
+           return !(!mm.start_date || mm.end_date)
+         }(mm) && (QK(mm) || function(mm) {
+           var xm;
+           return !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.actions) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length)
+         }(mm))));
+         null === (xm = this._surveyEventReceiver) || void 0 === xm || xm.replace(Qm)
```

#### 391. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9126-L9127` → after: `L8535-L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8535-L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8535-L8536) · [Before (L9126-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9126-L9127)

```diff
-       compareSampler(mm) {
-         return this._cachedWrapU === mm._cachedWrapU && this._cachedWrapV === mm._cachedWrapV && this._cachedWrapR === mm._cachedWrapR && this._cachedAnisotropicFilteringLevel === mm._cachedAnisotropicFilteringLevel && this.samplingMode === mm.samplingMode && this._comparisonFunc … [truncated]
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
```

#### 392. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9129-L9134` → after: `L8538-L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8538-L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8538-L8541) · [Before (L9129-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9129-L9134)

```diff
-     }! function(mm) {
-       mm[mm.Unknown = 0] = "Unknown", mm[mm.Url = 1] = "Url", mm[mm.Temp = 2] = "Temp", mm[mm.Raw = 3] = "Raw", mm[mm.Dynamic = 4] = "Dynamic", mm[mm.RenderTarget = 5] = "RenderTarget", mm[mm.MultiRenderTarget = 6] = "MultiRenderTarget", mm[mm.Cube = 7] = "Cube", mm[mm.CubeRaw =  … [truncated]
-     }(dm || (dm = {}));
-     class Dm extends Am {
-       get useMipMaps() {
-         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       _isSurveyCacheStale() {
+         var mm, xm;
+         const Qm = null === (mm = null !== (xm = this._client) && void 0 !== xm ? xm : this._initialClientState) || void 0 === mm ? void 0 : mm.kv.get(Yx);
+         return dQ(Qm) && Date.now() - Qm > 3e5
```

#### 393. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9136-L9137` → after: `L8543-L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8543-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8543-L8544) · [Before (L9136-L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9136-L9137)

```diff
-       set useMipMaps(mm) {
-         this._useMipMaps = mm
+       _isSurveyRefreshBackingOff() {
+         return dQ(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
```

#### 394. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9139-L9140` → after: `L8546-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8546-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8546-L8556) · [Before (L9139-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9139-L9140)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       markSurveyAsSeen(mm, xm) {
+         var Qm;
+         const am = {
+           id: mm,
+           current_iteration: null !== (Qm = null == xm ? void 0 : xm.iteration) && void 0 !== Qm ? Qm : null
+         };
+         FK(am);
+         try {
+           localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
+         } catch (mm) {}
+         this._notifyActiveMatchingSurveyCallbacks()
```

#### 395. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9142-L9143` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8558-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8558-L8564) · [Before (L9142-L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9142-L9143)

```diff
-       _setUniqueId(mm) {
-         this._uniqueId = mm
+       _notifySurveyCallbacks(mm) {
+         for (const xm of this._surveyCallbacks) try {
+           if (!mm.isLoaded) return xm([], mm);
+           this.getSurveys(xm)
+         } catch (mm) {
+           eK.error("Error in survey callback", mm)
+         }
```

#### 396. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9145-L9146` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8566-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8566-L8569) · [Before (L9145-L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9145-L9146)

```diff
-       JR() {
-         return this._engine
+       getActiveMatchingSurveys(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!rQ(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(mm, xm);
+         eK.warn("init was not called")
```

#### 397. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9148-L9149` → after: `L8571-L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8571-L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8571-L8586) · [Before (L9148-L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9148-L9149)

```diff
-       get source() {
-         return this._source
+       onActiveMatchingSurveysChanged(mm) {
+         var xm, Qm;
+         if (this._disposed) return () => {};
+         const am = {
+           callback: mm,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(am), this._startActiveMatchingSurveyConditions();
+         const Xm = null === (xm = null !== (Qm = this._client) && void 0 !== Qm ? Qm : this._initialClientState) || void 0 === xm ? void 0 : xm.kv.get(gx);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Xm && !rQ(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(am, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(am), () => {
+           var mm;
+           am.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((mm => mm !== am)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (mm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === mm || mm.call(this), t … [truncated]
+         }
```

#### 398. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9151-L9153` → after: `L8588-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8588-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8588-L8590) · [Before (L9151-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9151-L9153)

```diff
-       constructor(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+       _startActiveMatchingSurveyConditions() {
+         var mm, xm, Qm;
+         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (mm = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== mm || (this._activeMatchingSurveyConditionsUnsubscribe = null === (xm = (Qm = this._configSource).onMatchingConditionsCh … [truncated]
```

#### 399. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9155-L9156` → after: `L8592-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8592-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8592-L8611) · [Before (L9155-L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9155-L9156)

```diff
-       incrementReferences() {
-         this._references++
+       _notifyActiveMatchingSurveyCallback(mm, xm) {
+         if (this._disposed || !mm.active) return;
+         const Qm = ++mm.revision,
+           am = am => {
+             if (!this._disposed && mm.active && Qm === mm.revision) try {
+               const Qm = null != xm ? xm : {
+                   isLoaded: !0
+                 },
+                 Xm = JSON.stringify([am, Qm]);
+               if (Xm === mm.lastResult) return;
+               mm.lastResult = Xm, mm.callback(am, Qm)
+             } catch (mm) {
+               eK.error("Error in active matching surveys callback", mm)
+             }
+           };
+         try {
+ ... (4 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9158-L9160` → after: `L8613-L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8613-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8613-L8618) · [Before (L9158-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9158-L9160)

```diff
-       updateSize(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._engine.updateTextureDimensions(this, mm, Hm, Um), this.width = mm, this.height = Hm, this.depth = Um, this.baseWidth = mm, this.baseHeight = Hm, this.baseDepth = Um, this._size = mm * Hm * Um
+       _getSurveyById(mm) {
+         let xm = null;
+         return this.getSurveys((Qm => {
+           var am;
+           xm = null !== (am = Qm.find((xm => xm.id === mm))) && void 0 !== am ? am : null
+         })), xm
```

#### 401. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9162-L9215` → after: `L8620-L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8620-L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8620-L8628) · [Before (L9162-L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9162-L9215)

```diff
-       _rebuild() {
-         if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
-           const mm = this.onRebuildCallback(this),
-             Hm = Hm => {
-               Hm._swapAndDie(this, !1), this.isReady = mm.isReady
-             };
-           return void(mm.isAsync ? mm.proxy.then(Hm) : Hm(mm.proxy))
-         }
-         let mm;
-         switch (this.source) {
-           case 2:
-           case 12:
-           case 14:
-           case 15:
-             break;
-           case 1:
- ... (38 more removed lines; see GitHub link above)
+       _checkSurveyEligibility(mm) {
+         if (rQ(this._surveyManager)) return {
+           eligible: !1,
+           reason: ky
+         };
+         const xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
+         return xm ? this._surveyManager.checkSurveyEligibility(xm) : {
+           eligible: !1,
+           reason: "Survey not found"
```

#### 402. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9218-L9222` → after: `L8631-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8631-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8631-L8644) · [Before (L9218-L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9218-L9222)

```diff
-       _swapAndDie(mm) {
-         let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._hardwareTexture?.setUsage(mm._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), mm._hardwareTexture = this._hardwareTexture, mm._setUniqueId(Dm._Counter++), Hm && (mm._isRGBD = this._isRGBD), this._lodTexture … [truncated]
-         const Um = this._engine.getLoadedTexturesCache();
-         let dm = Um.indexOf(this); - 1 !== dm && Um.splice(dm, 1), dm = Um.indexOf(mm), -1 === dm && Um.push(mm)
+       _checkSurveyRenderability(mm) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
+         };
+         if (rQ(this._surveyManager)) return {
+           eligible: !1,
+           reason: ky
+         };
+         const xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
+         return xm ? this._surveyManager.checkSurveyRenderability(xm) : {
+           eligible: !1,
+           reason: "Survey not found"
+         }
```

#### 403. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9224-L9225` → after: `L8646-L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8646-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8646-L8655) · [Before (L9224-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9224-L9225)

```diff
-       dispose() {
-         this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
+       canRenderSurvey(mm) {
+         if (rQ(this._surveyManager)) return eK.warn("init was not called"), {
+           visible: !1,
+           disabledReason: ky
+         };
+         const xm = this._checkSurveyRenderability(mm);
+         return {
+           visible: xm.eligible,
+           disabledReason: xm.reason
+         }
```

#### 404. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9227-L9323` → after: `L8657-L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8657-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8657-L8676) · [Before (L9227-L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9227-L9323)

```diff
-     }
-     Dm._Counter = 0
-   },
-   44206: (mm, Hm, Um) => {
-     function dm(mm) {
-       return 13 === mm || 14 === mm || 15 === mm || 16 === mm || 17 === mm || 18 === mm || 19 === mm
-     }
- 
-     function xm(mm) {
-       return 8 === mm || 9 === mm || 10 === mm || 11 === mm
-     }
- 
-     function Am(mm) {
-       return 0 === mm || 5 === mm || 7 === mm || 11 === mm
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+       canRenderSurveyAsync(mm, xm) {
+         return rQ(this._surveyManager) ? (eK.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: ky
+         })) : new Promise((Qm => {
+           this.getSurveys((xm => {
+             var am;
+             const Xm = null !== (am = xm.find((xm => xm.id === mm))) && void 0 !== am ? am : null;
+             if (Xm) {
+               const mm = this._checkSurveyRenderability(Xm);
+               Qm({
+                 visible: mm.eligible,
+                 disabledReason: mm.reason
+               })
+             } else Qm({
+               visible: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 405. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9325-L9333` → after: `L8678-L8711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8678-L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8678-L8711) · [Before (L9325-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9325-L9333)

```diff
-       dispose() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.effect) {
-           const Hm = this.effect;
-           mm ? Hm.dispose() : dm.b.SetImmediate((() => {
-             Hm.JR().onEndFrameObservable.addOnce((() => {
-               Hm.dispose()
-             }))
-           })), this.effect = null
+       renderSurvey(mm, xm, Qm) {
+         var am;
+         if (!this._configSource.isCapturing()) return;
+         if (rQ(this._surveyManager)) return void eK.warn("init was not called");
+         const Xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
+         if (!(null == Xm ? void 0 : Xm.id)) return void eK.warn("Survey not found");
+         if (!bK.includes(Xm.type)) return void eK.warn(`Surveys of type ${Xm.type} cannot be rendered in the app`);
+         const Om = null == mQ ? void 0 : mQ.querySelector(xm);
+         if (Om) {
+           if (null === (am = Xm.appearance) || void 0 === am ? void 0 : am.surveyPopupDelaySeconds) {
+             eK.info(`Rendering survey ${Xm.id} with delay of ${Xm.appearance.surveyPopupDelaySeconds} seconds`);
+             const mm = setTimeout((() => {
+               var xm, am;
+               this._renderTimeouts.delete(mm), !this._disposed && this._configSource.isCapturing() && (eK.info(`Rendering survey ${Xm.id} with delay of ${null===(xm=Xm.appearance)||void 0===xm?void 0:xm.surveyPopupDelaySeconds} seconds`), null === (am = this._surveyManager) || vo … [truncated]
+             }), 1e3 * Xm.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(mm)
+ ... (18 more added lines; see GitHub link above)
```

#### 406. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9335` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8713) · [Before (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9335)

```diff
-         this.drawContext?.dispose()
+         xm.displayType !== fv ? this._surveyManager.handlePopoverSurvey(Xm, xm) : this.renderSurvey(Xm, xm.selector, xm.properties)
```

#### 407. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9337-L9363` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8715-L8716) · [Before (L9337-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9337-L9363)

```diff
-     }
-   },
-   44122: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => hm,
-       g: () => am,
-       i: () => Lm,
-       m: () => Fm
-     });
-     var dm = Um(44124),
-       xm = Um(44129),
-       Am = Um(44116),
-       Dm = Um(44114),
-       Bm = Um(44139),
-       Pm = Um(44131);
- 
- ... (11 more removed lines; see GitHub link above)
+       cancelPendingSurvey(mm) {
+         rQ(this._surveyManager) ? eK.warn("init was not called") : this._surveyManager.cancelSurvey(mm)
```

#### 408. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9365` → after: `L8718-L8722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8718-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8718-L8722) · [Before (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9365)

```diff
-     }
+       handlePageUnload() {
+         var mm, xm;
+         null === (mm = this._surveyManager) || void 0 === mm || null === (xm = mm.handlePageUnload) || void 0 === xm || xm.call(mm)
+       }
+     };
```

#### 409. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9367-L9394` → after: `L8724-L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8724-L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8724-L8737) · [Before (L9367-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9367-L9394)

```diff
-     function hm(mm, Hm, Um, xm, Am, Dm, Pm) {
-       let Lm, Fm;
-       const hm = (0, dm.k)() ? Dm?.getHostDocument() : null;
-       Lm = "string" === typeof Hm ? Hm : "string" === typeof Hm.vertexSource ? "source:" + Hm.vertexSource : "string" === typeof Hm.vertexElement ? hm?.getElementById(Hm.vertexElement) || Hm.vertexElement : Hm.vertex || Hm, Fm = "string" === typeof Hm ? Hm : "string" === typeof H … [truncated]
-       const am = [void 0, void 0],
-         km = () => {
-           if (am[0] && am[1]) {
-             const [dm, Lm] = am;
-             (0, Bm.e)(mm), (0, Bm.k)(dm, mm, ((dm, Fm) => {
-               Pm && (Pm._vertexSourceCodeBeforeMigration = Fm), Um && (dm = Um("vertex", dm)), mm.isFragment = !0, (0, Bm.k)(Lm, mm, ((Dm, Lm) => {
-                 Pm && (Pm._fragmentSourceCodeBeforeMigration = Lm), Um && (Dm = Um("fragment", Dm));
-                 const Fm = (0, Bm.d)(dm, Dm, mm);
-                 mm = null;
-                 const hm = function(mm, Hm, Um, dm) {
-                   if (Um) {
-                     return {
- ... (12 more removed lines; see GitHub link above)
+     function Ty(mm, xm, Qm) {
+       if (rQ(mm)) return !1;
+       switch (Qm) {
+         case "exact":
+           return mm === xm;
+         case "contains": {
+           const Qm = xm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(Qm, "i").test(mm)
+         }
+         case "regex":
+           try {
+             return new RegExp(xm).test(mm)
+           } catch (mm) {
+             return !1
```

#### 410. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9396-L9410` → after: `L8739-L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8739-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8739-L8740) · [Before (L9396-L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9396-L9410)

```diff
-         };
-       bm(Lm, "Vertex", "", (mm => {
-         Pm && (Pm._rawVertexSourceCode = mm), am[0] = mm, km()
-       }), Am), bm(Fm, "Fragment", "Pixel", (mm => {
-         Pm && (Pm._rawFragmentSourceCode = mm), am[1] = mm, km()
-       }), Am)
-     }
- 
-     function bm(mm, Hm, Um, xm, Dm, Bm) {
-       if ("undefined" !== typeof HTMLElement && mm instanceof HTMLElement) {
-         return void xm((0, dm.b)(mm))
-       }
-       if ("source:" === mm.substring(0, 7)) return void xm(mm.substring(7));
-       if ("base64:" === mm.substring(0, 7)) {
-         return void xm(window.atob(mm.substring(7)))
+         default:
+           return !1
```

#### 411. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9419-L9426` → after: `L8743-L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8743-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8743-L8779) · [Before (L9419-L9426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9419-L9426)

```diff
-     const am = (mm, Hm, Um, dm) => {
-       try {
-         const Am = mm.context ? (0, xm.E)(mm.context) : null;
-         Am && (Am.disableParallelShaderCompile = mm.disableParallelCompilation);
-         const Dm = mm.existingPipelineContext || Hm(mm.shaderProcessingContext);
-         return Dm._name = mm.name, mm.name && Am && (Am.cachedPipelines[mm.name] = Dm), Um(Dm, mm.vertex, mm.fragment, !!mm.createAsRaw, "", "", mm.rebuildRebind, mm.defines, mm.transformFeedbackVaryings, "", (() => {
-           dm(Dm, (() => {
-             mm.onRenderingStateCompiled?.(Dm)
+     var ry = class {
+         constructor(mm) {
+           this._instance = mm, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new zc, this._checkStep = (mm, xm) => this._checkStepEvent(mm, xm) && this._checkStepUrl(mm, xm) && this._checkStepElement(mm, xm) && this._checkStepProperties(m … [truncated]
+         }
+         init() {
+           var mm, xm;
+           kQ(null === (mm = this._instance) || void 0 === mm ? void 0 : mm._addCaptureHook) || (this._captureHookUnsubscribe = null === (xm = this._instance) || void 0 === xm ? void 0 : xm._addCaptureHook(((mm, xm) => {
+             this.on(mm, xm)
+           })))
+         }
+         dispose() {
+           var mm, xm;
+           null === (mm = this._captureHookUnsubscribe) || void 0 === mm || mm.call(this), this._captureHookUnsubscribe = void 0, null === (xm = this._instance) || void 0 === xm || null === (xm = xm.autocapture) || void 0 === xm || xm.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(mm) {
+           var xm, Qm;
+ ... (21 more added lines; see GitHub link above)
```

#### 412. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9428-L9521` → after: `L8781-L8788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8781-L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8781-L8788) · [Before (L9428-L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9428-L9521)

```diff
-         })), Dm
-       } catch (Am) {
-         throw Dm.c.Error("Error compiling effect"), Am
-       }
-     }
-   },
-   44105: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Pm
-     });
-     var dm = Um(44085),
-       xm = Um(44114),
-       Am = Um(44116),
-       Dm = Um(44122),
-       Bm = Um(44148);
-     class Pm {
- ... (78 more removed lines; see GitHub link above)
+         }
+         _addActionHook(mm) {
+           this.onAction("actionCaptured", (xm => mm(xm)))
+         }
+         _checkAction(mm, xm) {
+           if (null == (null == xm ? void 0 : xm.steps)) return !1;
+           for (const Qm of xm.steps)
+             if (this._checkStep(mm, Qm)) return !0;
```

#### 413. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9524-L9620` → after: `L8791-L8792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8791-L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8791-L8792) · [Before (L9524-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9524-L9620)

```diff
-       }
-       _isReadyInternal() {
-         return !!this._engine.BUm || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
-       }
-       JR() {
-         return this._engine
-       }
-       getPipelineContext() {
-         return this._pipelineContext
-       }
-       getAttributesNames() {
-         return this._attributesNames
-       }
-       getAttributeLocation(mm) {
-         return this._attributes[mm]
-       }
- ... (81 more removed lines; see GitHub link above)
+         onAction(mm, xm) {
+           return this._debugEventEmitter.on(mm, xm)
```

#### 414. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9622-L9637` → after: `L8794-L8799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8794-L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8794-L8799) · [Before (L9622-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9622-L9637)

```diff
-       }
-       _rebuildProgram(mm, Hm, Um, dm) {
-         this._isReady = !1, this._vertexSourceCodeOverride = mm, this._fragmentSourceCodeOverride = Hm, this.onError = (mm, Hm) => {
-           dm && dm(Hm)
-         }, this.onCompiled = () => {
-           const mm = this.JR().scenes;
-           if (mm)
-             for (let Hm = 0; Hm < mm.length; Hm++) mm[Hm].markAllMaterialsAsDirty(127);
-           this._pipelineContext._handlesSpectorRebuildCallback?.(Um)
-         }, this._fallbacks = null, this._prepareEffect()
-       }
-       _onRenderingStateCompiled(mm) {
-         if (this._pipelineContext = mm, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesName … [truncated]
-           for (let Hm = 0; Hm < this._attributesNames.length; Hm++) {
-             const mm = this._attributesNames[Hm];
-             this._attributeLocationByName[mm] = this._attributes[Hm]
+         _checkStepUrl(mm, xm) {
+           if (null == xm ? void 0 : xm.url) {
+             var Qm;
+             const am = null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$current_url;
+             if (!am || "string" != typeof am) return !1;
+             if (!Ty(am, xm.url, xm.url_matching || "contains")) return !1
```

#### 415. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9639-L9668` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8801) · [Before (L9639-L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9639-L9668)

```diff
-         this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Pm.AutomaticallyC … [truncated]
-       }
-       _prepareEffect() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Hm = this._pipelineContext;
-         this._isReady = !1;
-         try {
-           const Um = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
-             dm = Um ? null : this.defines,
-             xm = Um ? this._vertexSourceCodeOverride : this._vertexSourceCode,
-             Am = Um ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
-             Bm = this._engine;
-           this._pipelineContext = (0, Dm.g)({
-             existingPipelineContext: mm ? Hm : null,
-             vertex: xm,
-             fragment: Am,
- ... (14 more removed lines; see GitHub link above)
+           return !0
```

#### 416. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9670-L9680` → after: `L8803-L8804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8803-L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8803-L8804) · [Before (L9670-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9670-L9680)

```diff
-       }
-       _getShaderCodeAndErrorLine(mm, Hm, Um) {
-         const dm = Um ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
-         let xm = null;
-         if (Hm && mm) {
-           const Am = Hm.match(dm);
-           if (Am && 2 === Am.length) {
-             const Hm = parseInt(Am[1]),
-               dm = mm.split("\n", -1);
-             dm.length >= Hm && (xm = `Offending line [${Hm}] in ${Um?"fragment":"vertex"} code: ${dm[Hm-1]}`)
-           }
+         _checkStepElement(mm, xm) {
+           return !!this._checkStepHref(mm, xm) && !!this._checkStepText(mm, xm) && !!this._checkStepSelector(mm, xm)
```

#### 417. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9682-L9718` → after: `L8806-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8806-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8806-L8841) · [Before (L9682-L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9682-L9718)

```diff
-         return [mm, xm]
-       }
-       _processCompilationErrors(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this._compilationError = "string" === typeof mm?.stack ? mm.stack : mm?.message ?? String(mm);
-         const Um = this._attributesNames,
-           dm = this._fallbacks;
-         if (xm.c.Error("Unable to compile effect:"), xm.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), xm.c.Error(`Attributes: ${Um.join(" ")}`), xm.c.Error("Defines:\n" + this.defines), Pm.LogShaderCodeOnCompilationError) {
-           let mm, Hm = null,
-             Um = null;
-           this._pipelineContext?._getVertexShaderCode() && ([mm, Hm] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), mm && (xm.c.Error("Vertex code:"), xm.c.Error(mm))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
-         }
-         xm.c.Error("Error: " + this._compilationError);
-         const Am = () => {
-           this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
-             effect: this,
- ... (21 more removed lines; see GitHub link above)
+         _checkStepHref(mm, xm) {
+           var Qm;
+           if (!(null == xm ? void 0 : xm.href)) return !0;
+           const am = this._getElementsList(mm);
+           if (am.length > 0) return am.some((mm => Ty(mm.href, xm.href, xm.href_matching || "exact")));
+           const Xm = (null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$elements_chain) || "";
+           return !!Xm && Ty(function(mm) {
+             const xm = mm.match(/(?::|")href="(.*?)"/);
+             return xm ? xm[1] : ""
+           }(Xm), xm.href, xm.href_matching || "exact")
+         }
+         _checkStepText(mm, xm) {
+           var Qm;
+           if (!(null == xm ? void 0 : xm.text)) return !0;
+           const am = this._getElementsList(mm);
+           if (am.length > 0) return am.some((mm => Ty(mm.text, xm.text, xm.text_matching || "exact") || Ty(mm.$el_text, xm.text, xm.text_matching || "exact")));
+ ... (20 more added lines; see GitHub link above)
```

#### 418. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9720-L9721` → after: `L8843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8843) · [Before (L9720-L9721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9720-L9721)

```diff
-           let xm = 0;
-           for (const mm of this._samplerList) this._samplers[mm] = xm, xm += 1
+           return !1
```

#### 419. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9723-L9859` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8845-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8845-L8847) · [Before (L9723-L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9723-L9859)

```diff
-         this._engine.setTextureArray(this._samplers[mm], this._uniforms[mm], Hm, mm)
-       }
-       bindUniformBuffer(mm, Hm) {
-         const Um = this._uniformBuffersNames[Hm];
-         void 0 === Um || Pm._BaseCache[Um] === mm && this._engine._features.useUBOBindingCache || (Pm._BaseCache[Um] = mm, this._engine.bindUniformBufferBase(mm, Um, Hm))
-       }
-       bindUniformBlock(mm, Hm) {
-         this._engine.bindUniformBlock(this._pipelineContext, mm, Hm)
-       }
-       setInt(mm, Hm) {
-         return this._pipelineContext.setInt(mm, Hm), this
-       }
-       setInt2(mm, Hm, Um) {
-         return this._pipelineContext.setInt2(mm, Hm, Um), this
-       }
-       setInt3(mm, Hm, Um, dm) {
- ... (121 more removed lines; see GitHub link above)
+         _getElementsList(mm) {
+           var xm;
+           return null == (null == mm || null === (xm = mm.properties) || void 0 === xm ? void 0 : xm.$elements) ? [] : null == mm ? void 0 : mm.properties.$elements
```

#### 420. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9861-L9915` → after: `L8849-L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8849-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8849-L8856) · [Before (L9861-L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9861-L9915)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Dm.m)(this._pipelineContext), this._engine._r … [truncated]
-       }
-       static RegisterShader(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         Hm && (Am.e.GetShadersStore(dm)[`${mm}PixelShader`] = Hm), Um && (Am.e.GetShadersStore(dm)[`${mm}VertexShader`] = Um)
-       }
-       static ResetCache() {
-         Pm._BaseCache = {}
-       }
-     }
-     Pm.LogShaderCodeOnCompilationError = !0, Pm.PersistentMode = !1, Pm.AutomaticallyClearCodeCache = !1, Pm._UniqueIdSeed = 0, Pm._BaseCache = {}, Pm.ShadersStore = Am.e.ShadersStore, Pm.IncludesShadersStore = Am.e.IncludesShadersStore
-   },
-   44547: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => dm
-     });
- ... (39 more removed lines; see GitHub link above)
+         _checkStepProperties(mm, xm) {
+           return !(null == xm ? void 0 : xm.properties) || 0 === xm.properties.length || nK(xm.properties.reduce(((mm, xm) => {
+             const Qm = tQ(xm.value) ? xm.value.map(String) : null != xm.value ? [String(xm.value)] : [];
+             return mm[xm.key] = {
+               values: Qm,
+               operator: xm.operator || "exact"
+             }, mm
+           }), {}), null == mm ? void 0 : mm.properties)
```

#### 421. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9917-L9993` → after: `L8858-L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8858-L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8858-L8969) · [Before (L9917-L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9917-L9993)

```diff
-         return mm
-       }
-     }
-   },
-   44394: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Fm,
-       e: () => Qm,
-       f: () => Km
-     });
-     var dm = Um(44105),
-       xm = Um(44226),
-       Am = Um(44250),
-       Dm = Um(44362);
-     const Bm = new xm.c,
-       Pm = new xm.c,
- ... (61 more removed lines; see GitHub link above)
+       },
+       dy = class {
+         constructor(mm, xm) {
+           var Qm, am;
+           this._pendingActivatedItems = [], this._instance = mm, this._onActivationChanged = xm, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Qm = this._instance) || void 0 === Qm || null = … [truncated]
+         }
+         _shouldPersistArmedActivation(mm) {
+           return !1
+         }
+         _getActivationTimestampsKey() {
+           return null
+         }
+         _writeActivationTimestamps(mm) {}
+         _clearActivationTimestampsStore() {}
+         _doesEventMatchFilter(mm, xm) {
+           return !!mm && nK(mm.propertyFilters, null == xm ? void 0 : xm.properties)
+ ... (96 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9995-L10137` → after: `L8971-L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8971-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8971-L8985) · [Before (L9995-L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L9995-L10137)

```diff
-           return Hm
-       }
-     }
-     const Nm = Dm.d,
-       sm = dm.b,
-       pm = Nm.prototype._updateMatrixForUniform,
-       Mm = dm.b.prototype.setMatrix;
- 
-     function Km() {
-       dm.b.prototype.setMatrix = Mm, sm._setMatrixOverride = void 0, Nm.prototype._updateMatrixForUniform = pm, Nm.prototype._updateMatrixForUniformOverride = void 0
-     }
- 
-     function Qm() {
-       sm.prototype._setMatrixOverride = Mm, sm.prototype.setMatrix = function(mm, Hm) {
-         return this._setMatrixOverride(mm, Im(mm, Hm)), this
-       }, Nm.prototype._updateMatrixForUniformOverride = pm, Nm.prototype._updateMatrixForUniform = function(mm, Hm) {
- ... (127 more removed lines; see GitHub link above)
+           if (this._cancelEventToItems.has(mm)) {
+             const Qm = this._getMatchingItems(mm, xm, Jv);
+             Qm.length > 0 && (Xm.info("cancel event matched, cancelling items", {
+               event: mm,
+               itemsToCancel: Qm.map((mm => mm.id))
+             }), this._deactivateItems(Qm.map((mm => mm.id))), Qm.forEach((mm => this._cancelPendingItem(mm.id))))
+           }
+           if (!this._eventToItems.has(mm)) return;
+           Xm.info("event name matched", {
+             event: mm,
+             eventPayload: xm,
+             items: this._eventToItems.get(mm)
+           });
+           const nm = this._getMatchingItems(mm, xm, tv);
+           this._activateItems(nm.map((mm => mm.id)))
```

#### 423. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10139-L10140` → after: `L8987-L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8987-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8987-L8988) · [Before (L10139-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10139-L10140)

```diff
-         get globalHue() {
-           return this._globalHue
+         onAction(mm) {
+           this._actionToItems.has(mm) && this._activateItems(this._actionToItems.get(mm) || [])
```

#### 424. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10142-L10143` → after: `L8990-L9018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8990-L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8990-L9018) · [Before (L10142-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10142-L10143)

```diff
-         set globalHue(mm) {
-           this._globalHue = mm, this._dirty = !0
+         _activateItems(mm) {
+           var xm, Qm;
+           if (0 === mm.length) return;
+           const am = !!(null === (xm = this._instance) || void 0 === xm || null === (Qm = xm.get_session_id) || void 0 === Qm ? void 0 : Qm.call(xm)),
+             Xm = [];
+           for (const Om of mm) am && this._shouldPersistArmedActivation(Om) ? this._persistActivation(Om) && this._recordActivationTimestamp(Om) : Xm.push(Om);
+           Xm.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Xm])]), this._getLogger().info("updating activated items", {
+             activatedItems: this.getActivatedIds()
+           }), this._notifyActivationChanged()
+         }
+         _persistActivation(mm) {
+           this._pendingActivatedItems = this._pendingActivatedItems.filter((xm => xm !== mm));
+           const xm = this._getPersistedActivatedIds();
+           return !xm.includes(mm) && (this._setActivatedItems([...xm, mm]), this._stampActivationSession(), !0)
+         }
+         _deactivateItems(mm) {
+ ... (13 more added lines; see GitHub link above)
```

#### 425. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10145-L10146` → after: `L9020-L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9020-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9020-L9032) · [Before (L10145-L10146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10145-L10146)

```diff
-         get globalDensity() {
-           return this._globalDensity
+         _getRawActivationTimestamps() {
+           var mm;
+           const xm = this._getActivationTimestampsKey();
+           if (!xm) return {};
+           const Qm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[xm];
+           return Qm && "object" == typeof Qm ? Qm : {}
+         }
+         _recordActivationTimestamp(mm) {
+           if (!this._getActivationTimestampsKey()) return;
+           const xm = this._getRawActivationTimestamps();
+           this._writeActivationTimestamps(PX(PX({}, xm), {}, {
+             [mm]: Date.now()
+           }))
```

#### 426. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10148-L10149` → after: `L9034-L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9034-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9034-L9040) · [Before (L10148-L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10148-L10149)

```diff
-         set globalDensity(mm) {
-           this._globalDensity = mm, this._dirty = !0
+         _clearActivationTimestamps(mm) {
+           if (!this._getActivationTimestampsKey()) return;
+           const xm = this._getRawActivationTimestamps(),
+             Qm = {};
+           let am = !1;
+           for (const [Xm, Om] of Object.entries(xm)) mm.includes(Xm) ? am = !0 : Qm[Xm] = Om;
+           am && (ZQ(Qm) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Qm))
```

#### 427. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10151-L10152` → after: `L9042-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9042-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9042-L9043) · [Before (L10151-L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10151-L10152)

```diff
-         get globalSaturation() {
-           return this._globalSaturation
+         _clearAllActivationTimestamps() {
+           this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
```

#### 428. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10154-L10155` → after: `L9045-L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9045-L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9045-L9048) · [Before (L10154-L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10154-L10155)

```diff
-         set globalSaturation(mm) {
-           this._globalSaturation = mm, this._dirty = !0
+         getActivationTimestamp(mm) {
+           if (!this._getPersistedActivatedIds().includes(mm)) return;
+           const xm = this._getRawActivationTimestamps()[mm];
+           return dQ(xm) ? xm : void 0
```

#### 429. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10157-L10158` → after: `L9050-L9078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9050-L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9050-L9078) · [Before (L10157-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10157-L10158)

```diff
-         get globalExposure() {
-           return this._globalExposure
+         _getRawPersistedActivatedIds() {
+           var mm;
+           const xm = this._getActivatedKey();
+           return (null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[xm]) || []
+         }
+         _getPersistedActivatedIds() {
+           var mm, xm, Qm;
+           const am = this._getRawPersistedActivatedIds();
+           if (0 === am.length) return [];
+           const Xm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[this._getActivatedSessionKey()],
+             Om = null === (xm = this._instance) || void 0 === xm || null === (Qm = xm.get_session_id) || void 0 === Qm ? void 0 : Qm.call(xm);
+           return Om && Xm === Om ? am : []
+         }
+         _stampActivationSession() {
+           var mm, xm;
+           const Qm = null === (mm = this._instance) || void 0 === mm || null === (xm = mm.get_session_id) || void 0 === xm ? void 0 : xm.call(mm);
+ ... (13 more added lines; see GitHub link above)
```

#### 430. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10160-L10161` → after: `L9080-L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9080-L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9080-L9081) · [Before (L10160-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10160-L10161)

```diff
-         set globalExposure(mm) {
-           this._globalExposure = mm, this._dirty = !0
+         getActivatedIds() {
+           return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((mm => !this._isItemPermanentlyIneligible(mm)))
```

#### 431. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10163-L10164` → after: `L9083-L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9083-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9083-L9085) · [Before (L10163-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10163-L10164)

```diff
-         get highlightsHue() {
-           return this._highlightsHue
+         dispose() {
+           var mm, xm, Qm;
+           null === (mm = this._sessionIdUnsubscribe) || void 0 === mm || mm.call(this), this._sessionIdUnsubscribe = void 0, null === (xm = this._captureHookUnsubscribe) || void 0 === xm || xm.call(this), this._captureHookUnsubscribe = void 0, null === (Qm = this._actionMatcher)  … [truncated]
```

#### 432. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10166-L10167` → after: `L9087-L9088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9087-L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9087-L9088) · [Before (L10166-L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10166-L10167)

```diff
-         set highlightsHue(mm) {
-           this._highlightsHue = mm, this._dirty = !0
+         reset() {
+           this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
```

#### 433. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10169-L10170` → after: `L9090-L9091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9090-L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9090-L9091) · [Before (L10169-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10169-L10170)

```diff
-         get highlightsDensity() {
-           return this._highlightsDensity
+         getEventToItemsMap() {
+           return this._eventToItems
```

#### 434. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10172-L10173` → after: `L9093-L9094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9093-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9093-L9094) · [Before (L10172-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10172-L10173)

```diff
-         set highlightsDensity(mm) {
-           this._highlightsDensity = mm, this._dirty = !0
+         _getActionMatcher() {
+           return this._actionMatcher
```

#### 435. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10175-L10176` → after: `L9096-L9099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9096-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9096-L9099) · [Before (L10175-L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10175-L10176)

```diff
-         get highlightsSaturation() {
-           return this._highlightsSaturation
+       },
+       sy = class extends dy {
+         constructor(mm, xm) {
+           super(mm, xm)
```

#### 436. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10178-L10179` → after: `L9101-L9102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9101-L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9101-L9102) · [Before (L10178-L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10178-L10179)

```diff
-         set highlightsSaturation(mm) {
-           this._highlightsSaturation = mm, this._dirty = !0
+         _getActivatedKey() {
+           return vx
```

#### 437. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10181-L10182` → after: `L9104-L9105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9104-L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9104-L9105) · [Before (L10181-L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10181-L10182)

```diff
-         get highlightsExposure() {
-           return this._highlightsExposure
+         _getActivatedSessionKey() {
+           return cx
```

#### 438. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10184-L10185` → after: `L9107-L9108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9107-L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9107-L9108) · [Before (L10184-L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10184-L10185)

```diff
-         set highlightsExposure(mm) {
-           this._highlightsExposure = mm, this._dirty = !0
+         _getActivationTimestampsKey() {
+           return Kx
```

#### 439. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10187-L10188` → after: `L9110-L9114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9110-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9110-L9114) · [Before (L10187-L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10187-L10188)

```diff
-         get midtonesHue() {
-           return this._midtonesHue
+         _writeActivationTimestamps(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated_timestamps: mm
+           })
```

#### 440. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10190-L10191` → after: `L9116-L9118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9116-L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9116-L9118) · [Before (L10190-L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10190-L10191)

```diff
-         set midtonesHue(mm) {
-           this._midtonesHue = mm, this._dirty = !0
+         _clearActivationTimestampsStore() {
+           var mm;
+           null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_timestamps")
```

#### 441. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10193-L10194` → after: `L9120-L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9120-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9120-L9127) · [Before (L10193-L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10193-L10194)

```diff
-         get midtonesDensity() {
-           return this._midtonesDensity
+         _shouldPersistArmedActivation(mm) {
+           var xm;
+           let Qm;
+           this._getItems((xm => {
+             Qm = xm.find((xm => xm.id === mm))
+           }));
+           const am = null == Qm || null === (xm = Qm.appearance) || void 0 === xm ? void 0 : xm.surveyPopupDelaySeconds;
+           return dQ(am) && am > 0
```

#### 442. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10196-L10197` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9129-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9129-L9130) · [Before (L10196-L10197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10196-L10197)

```diff
-         set midtonesDensity(mm) {
-           this._midtonesDensity = mm, this._dirty = !0
+         _getShownEventName() {
+           return ov
```

#### 443. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10199-L10200` → after: `L9132-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9132-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9132-L9134) · [Before (L10199-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10199-L10200)

```diff
-         get midtonesSaturation() {
-           return this._midtonesSaturation
+         _getItems(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || xm.getSurveys(mm)
```

#### 444. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10202-L10203` → after: `L9136-L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9136-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9136-L9138) · [Before (L10202-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10202-L10203)

```diff
-         set midtonesSaturation(mm) {
-           this._midtonesSaturation = mm, this._dirty = !0
+         _cancelPendingItem(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || xm.cancelPendingSurvey(mm)
```

#### 445. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10205-L10206` → after: `L9140-L9141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9140-L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9140-L9141) · [Before (L10205-L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10205-L10206)

```diff
-         get midtonesExposure() {
-           return this._midtonesExposure
+         _getLogger() {
+           return eK
```

#### 446. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10208-L10209` → after: `L9143-L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9143-L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9143-L9147) · [Before (L10208-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10208-L10209)

```diff
-         set midtonesExposure(mm) {
-           this._midtonesExposure = mm, this._dirty = !0
+         _setActivatedItems(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated: mm
+           })
```

#### 447. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10211-L10212` → after: `L9149-L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9149-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9149-L9153) · [Before (L10211-L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10211-L10212)

```diff
-         get shadowsHue() {
-           return this._shadowsHue
+         _setActivatedSession(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated_session: mm
+           })
```

#### 448. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10214-L10215` → after: `L9155-L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9155-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9155-L9157) · [Before (L10214-L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10214-L10215)

```diff
-         set shadowsHue(mm) {
-           this._shadowsHue = mm, this._dirty = !0
+         _clearActivatedSession() {
+           var mm;
+           null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_session")
```

#### 449. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10217-L10218` → after: `L9159-L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9159-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9159-L9160) · [Before (L10217-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10217-L10218)

```diff
-         get shadowsDensity() {
-           return this._shadowsDensity
+         _isItemPermanentlyIneligible() {
+           return !1
```

#### 450. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10220-L10221` → after: `L9162-L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9162-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9162-L9171) · [Before (L10220-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10220-L10221)

```diff
-         set shadowsDensity(mm) {
-           this._shadowsDensity = mm, this._dirty = !0
+         _activationOutcome(mm, xm, Qm) {
+           var am;
+           if (mm === Tv && !1 === (null == Qm || null === (am = Qm.properties) || void 0 === am ? void 0 : am.$survey_completed)) return "ignore";
+           let Xm;
+           return this._getItems((mm => {
+             Xm = mm.find((mm => mm.id === xm))
+           })), !Xm || function(mm) {
+             var xm;
+             return QK(mm) && !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.events) || void 0 === xm ? void 0 : xm.repeatedActivation) || "always" === mm.schedule
+           }(Xm) ? mm === ov ? "consume" : "ignore" : mm === ov ? "persist" : mm === Sv || mm === Tv ? "consume" : "ignore"
```

#### 451. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10223-L10224` → after: `L9173-L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9173-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9173-L9174) · [Before (L10223-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10223-L10224)

```diff
-         get shadowsSaturation() {
-           return this._shadowsSaturation
+         getSurveys() {
+           return this.getActivatedIds()
```

#### 452. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10226-L10227` → after: `L9176-L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9176-L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9176-L9177) · [Before (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10226-L10227)

```diff
-         set shadowsSaturation(mm) {
-           this._shadowsSaturation = mm, this._dirty = !0
+         getEventToSurveys() {
+           return this.getEventToItemsMap()
```

#### 453. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10229-L10230` → after: `L9179-L9182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9179-L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9179-L9182) · [Before (L10229-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10229-L10230)

```diff
-         get shadowsExposure() {
-           return this._shadowsExposure
+       },
+       Gy = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 454. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10232-L10233` → after: `L9184-L9192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9184-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9184-L9192) · [Before (L10232-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10232-L10233)

```diff
-         set shadowsExposure(mm) {
-           this._shadowsExposure = mm, this._dirty = !0
+         initialize() {}
+         get(mm) {
+           if ("string" == typeof mm) return this._instance.get_property(mm);
+           const xm = {};
+           for (const Qm of mm) {
+             const mm = this._instance.get_property(Qm);
+             kQ(mm) || (xm[Qm] = mm)
+           }
+           return xm
```

#### 455. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10235-L10236` → after: `L9194-L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9194-L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9194-L9197) · [Before (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10235-L10236)

```diff
-         getClassName() {
-           return "ColorCurves"
+         set(mm, xm) {
+           this._instance.register("string" == typeof mm ? {
+             [mm]: xm
+           } : mm)
```

#### 456. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10238-L10239` → after: `L9199-L9200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9199-L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9199-L9200) · [Before (L10238-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10238-L10239)

```diff
-         _getColorGradingDataToRef(Hm, Um, dm, xm, Am) {
-           null != Hm && (Hm = mm._Clamp(Hm, 0, 360), Um = mm._Clamp(Um, -100, 100), dm = mm._Clamp(dm, -100, 100), xm = mm._Clamp(xm, -100, 100), Um = mm._ApplyColorGradingSliderNonlinear(Um), Um *= .5, xm = mm._ApplyColorGradingSliderNonlinear(xm), Um < 0 && (Um *= -1, Hm = (Hm  … [truncated]
+         remove(mm) {
+           "string" != typeof mm ? mm.forEach((mm => this._instance.unregister(mm))) : this._instance.unregister(mm)
```

#### 457. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10241-L10244` → after: `L9202-L9205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9202-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9202-L9205) · [Before (L10241-L10244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10241-L10244)

```diff
-         static _ApplyColorGradingSliderNonlinear(mm) {
-           mm /= 100;
-           let Hm = Math.abs(mm);
-           return Hm = Math.pow(Hm, 2), mm < 0 && (Hm *= -1), Hm *= 100, Hm
+       },
+       fy = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 458. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10246-L10276` → after: `L9207-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9207-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9207-L9213) · [Before (L10246-L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10246-L10276)

```diff
-         static _FromHSBToRef(Hm, Um, dm, xm) {
-           let Am = mm._Clamp(Hm, 0, 360);
-           const Dm = mm._Clamp(Um / 100, 0, 1),
-             Bm = mm._Clamp(dm / 100, 0, 1);
-           if (0 === Dm) xm.r = Bm, xm.g = Bm, xm.b = Bm;
-           else {
-             Am /= 60;
-             const mm = Math.floor(Am),
-               Hm = Am - mm,
-               Um = Bm * (1 - Dm),
-               dm = Bm * (1 - Dm * Hm),
-               Pm = Bm * (1 - Dm * (1 - Hm));
-             switch (mm) {
-               case 0:
-                 xm.r = Bm, xm.g = Pm, xm.b = Um;
-                 break;
- ... (15 more removed lines; see GitHub link above)
+         get() {
+           const mm = this._instance.config;
+           return {
+             disableSurveys: mm.disable_surveys,
+             cookielessMode: !!mm.cookieless_mode,
+             advancedEnableSurveys: mm.advanced_enable_surveys,
+             requestTimeoutMs: mm.surveys_request_timeout_ms
```

#### 459. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10280-L10281` → after: `L9216-L9217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9216-L9217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9216-L9217) · [Before (L10280-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10280-L10281)

```diff
-         static _Clamp(mm, Hm, Um) {
-           return Math.min(Math.max(mm, Hm), Um)
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
```

#### 460. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10283-L10346` → after: `L9219-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9219-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9219-L9629) · [Before (L10283-L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10283-L10346)

```diff
-         clone() {
-           return Mm.b.Clone((() => new mm), this)
-         }
-         serialize() {
-           return Mm.b.Serialize(this)
-         }
-         _bind(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
-             Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
-             dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
-           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
-         }
-       }, (() => {
-         const Dm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Am = [(0, xm.G)()], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)()], hm = [(0, xm.G)()], bm = [(0, xm.G)()], am = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
-           kind: "field",
- ... (48 more removed lines; see GitHub link above)
+         isCapturing() {
+           return this._instance.is_capturing()
+         }
+         getExtensions() {
+           const mm = null == YQ ? void 0 : YQ.__PosthogExtensions__;
+           if (!mm) return;
+           const {
+             generateSurveys: xm,
+             loadExternalDependency: Qm
+           } = mm;
+           return {
+             generateSurveys: xm ? mm => xm(this._instance, mm) : void 0,
+             loadExternalDependency: Qm ? mm => Qm(this._instance, "surveys", mm) : void 0
+           }
+         }
+         createEventReceiver(mm) {
+ ... (395 more added lines; see GitHub link above)
```

#### 461. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10348-L10359` → after: `L9631-L9645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9631-L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9631-L9645) · [Before (L10348-L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10348-L10359)

```diff
-           metadata: Dm
-         }, qm, cm), (0, dm.h)(null, null, Pm, {
-           kind: "field",
-           name: "_highlightsHue",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_highlightsHue" in mm,
-             get: mm => mm._highlightsHue,
-             set: (mm, Hm) => {
-               mm._highlightsHue = Hm
-             }
+           em = mm => {
+             var xm, Qm;
+             const Xm = null !== (xm = mm.json) && void 0 !== xm ? xm : {},
+               Om = 200 !== mm.statusCode;
+             if (this._requestInFlight = !1, Ym !== this._requestGeneration) return void ym();
+             if (this._trackStatusZeroReachability(mm.statusCode), Om || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), am.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Km, "skipped");
+             this._flagsLoadedFromRemote = !Om;
+             const gm = [];
+             mm.error ? gm.push(mm.error instanceof Error && "AbortError" === mm.error.name ? "timeout" : mm.error instanceof Error ? ly : "unknown_error") : 200 !== mm.statusCode && gm.push(`api_error_${mm.statusCode}`), Xm.errorsWhileComputingFlags && gm.push("errors_while_compu … [truncated]
+             const em = !!(null === (Qm = Xm.quotaLimited) || void 0 === Qm ? void 0 : Qm.includes("feature_flags"));
+             em && gm.push("quota_limited"), this._set({
+               [cm]: gm
+             }), em ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : am.disable_flags || this._receivedFeatureFlags … [truncated]
+               partialResponse: nm
+             }), this._settleReloads(Km, am.disable_flags ? "skipped" : gm.length || !Xm.flags && !Xm.featureFlags ? "error" : "loaded"), ym()
```

#### 462. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10361-L10371` → after: `L9647-L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9647-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9647-L9669) · [Before (L10361-L10371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10361-L10371)

```diff
-           metadata: Dm
-         }, Xm, tm), (0, dm.h)(null, null, Lm, {
-           kind: "field",
-           name: "_highlightsDensity",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_highlightsDensity" in mm,
-             get: mm => mm._highlightsDensity,
-             set: (mm, Hm) => {
-               mm._highlightsDensity = Hm
+           Fm = mm => {
+             this._requestInFlight = !1, Ym === this._requestGeneration ? (this._set({
+               [cm]: [ly]
+             }), this._logger.error("Feature flag request failed", mm), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Km, "error"), ym()) : ym()
+           };
+         let Vm = null !== (xm = this._config.requestMaxRetries) && void 0 !== xm ? xm : 1;
+         const Dm = () => Vm > 0 && Ym === this._requestGeneration,
+           um = () => {
+             if (Ym !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Km, "skipped"), void ym();
+             try {
+               Qm.sendRequest(gm, {
+                 target: "flags",
+                 method: "POST",
+                 body: am,
+                 compression: this._config.compression,
+                 sentAt: "body",
+ ... (7 more added lines; see GitHub link above)
```

#### 463. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10373-L10478` → after: `L9671-L9681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9671-L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9671-L9681) · [Before (L10373-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10373-L10478)

```diff
-           },
-           metadata: Dm
-         }, jm, Zm), (0, dm.h)(null, null, Fm, {
-           kind: "field",
-           name: "_highlightsSaturation",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_highlightsSaturation" in mm,
-             get: mm => mm._highlightsSaturation,
-             set: (mm, Hm) => {
-               mm._highlightsSaturation = Hm
-             }
-           },
-           metadata: Dm
-         }, Cm, nm), (0, dm.h)(null, null, hm, {
- ... (90 more removed lines; see GitHub link above)
+           };
+         um()
+       }
+       _hasStatusZeroCircuitBreakerTripped() {
+         return IY(this._consecutiveStatusZeroFailures, 3)
+       }
+       _trackStatusZeroReachability(mm) {
+         this._consecutiveStatusZeroFailures = EY(mm, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
+       }
+       getFeatureFlag(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
```

#### 464. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10480-L10610` → after: `L9683-L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9683-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9683-L9797) · [Before (L10480-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10480-L10610)

```diff
-         let Hm, Um, Lm, am, km, Rm, Im, Km, jm, Zm, Cm, nm, om, zm, Jm, um, Tm, em, Sm, rm, gm, ym, Em, Vm, Wm, Om, fm, Gm, wm = [],
-           Ym = [],
-           im = [],
-           mH = [],
-           HH = [],
-           UH = [],
-           dH = [],
-           xH = [],
-           AH = [],
-           DH = [],
-           BH = [],
-           PH = [],
-           LH = [],
-           FH = [],
-           hH = [],
-           bH = [],
- ... (115 more removed lines; see GitHub link above)
+         if (xm.fresh && !this._flagsLoadedFromRemote) return;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + mm + Ey);
+         if (this._checkAndTriggerStaleRefresh()) return;
+         const am = this.getFeatureFlagResult(mm, xm);
+         return null !== (Qm = null == am ? void 0 : am.variant) && void 0 !== Qm ? Qm : null == am ? void 0 : am.enabled
+       }
+       getFeatureFlagDetails(mm) {
+         return this.getFlagsWithDetails()[mm]
+       }
+       getFeatureFlagPayload(mm) {
+         const xm = this.getFeatureFlagResult(mm, {
+           send_event: !1
+         });
+         return null == xm ? void 0 : xm.payload
+       }
+       getFeatureFlagResult(mm) {
+ ... (99 more added lines; see GitHub link above)
```

#### 465. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10612-L10617` → after: `L9799-L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9799-L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9799-L9802) · [Before (L10612-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10612-L10617)

```diff
-           _getWhiteBalanceMatrix() {
-             return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBala … [truncated]
-               const Um = lm(bm(mm, Hm), pm),
-                 dm = Nm.multiply(Um).multiply(sm);
-               return Pm.c.GetAsMatrix3x3(dm)
-             }(this._temperature, this._tint)), this._whiteBalanceMatrix
+           try {
+             xm(gm)
+           } catch (mm) {
+             Qm._logger.error("Remote config feature flag callback failed", mm)
```

#### 466. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10619-L10620` → after: `L9804-L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9804-L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9804-L9867) · [Before (L10619-L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10619-L10620)

```diff
-           get vignetteCentreY() {
-             return this.vignetteCenterY
+         }))()
+       }
+       isFeatureEnabled(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (xm.fresh && !this._flagsLoadedFromRemote) return xm.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + mm + Ey), xm.defaultValue;
+         const Qm = this.getFeatureFlag(mm, xm);
+         return kQ(Qm) ? xm.defaultValue : !!Qm
+       }
+       addFeatureFlagsHandler(mm) {
+         this.featureFlagEventHandlers.push(mm)
+       }
+       removeFeatureFlagsHandler(mm) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((xm => xm !== mm))
+       }
+       receivedFeatureFlags(mm, xm, Qm) {
+ ... (48 more added lines; see GitHub link above)
```

#### 467. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10622-L10623` → after: `L9869-L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9869-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9869-L9948) · [Before (L10622-L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10622-L10623)

```diff
-           set vignetteCentreY(mm) {
-             this.vignetteCenterY = mm
+           let tm = bm,
+             Jm = Vm,
+             Am = cm;
+           if (null == Xm ? void 0 : Xm.partialResponse) {
+             const mm = Object.keys(tm),
+               Xm = Jm || {};
+             tm = PX(PX({}, xm), tm), Jm = PX(PX({}, Qm), Xm), mm.forEach((mm => {
+               mm in Xm || null == Jm || delete Jm[mm]
+             })), Am = PX(PX({}, am), Am)
+           } else if (mm.errorsWhileComputingFlags)
+             if (cm) {
+               const mm = new Set(Object.keys(cm).filter((mm => {
+                 var xm;
+                 return !(null === (xm = cm[mm]) || void 0 === xm ? void 0 : xm.failed)
+               })));
+               tm = PX(PX({}, xm), Object.fromEntries(Object.entries(tm).filter((xm => {
+ ... (64 more added lines; see GitHub link above)
```

#### 468. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10625-L10626` → after: `L9950-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9950-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9950-L9969) · [Before (L10625-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10625-L10626)

```diff
-           get vignetteCentreX() {
-             return this.vignetteCenterX
+           if (mm && "object" == typeof mm) return this._set({
+             [tm]: mm
+           }), this._fireFeatureFlagsCallbacks(), void Iy.info("Flag overrides set", {
+             flags: mm
+           });
+           this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
+             overrideOptions: mm
+           })
+         } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
+       }
+       onFeatureFlags(mm) {
+         if (this.addFeatureFlagsHandler(mm), this._hasLoadedFlags) {
+           const {
+             flags: xm,
+             flagVariants: Qm
+           } = this._prepareFeatureFlagsForCallbacks();
+ ... (4 more added lines; see GitHub link above)
```

#### 469. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10628-L10629` → after: `L9971-L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9971-L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9971-L10029) · [Before (L10628-L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10628-L10629)

```diff
-           set vignetteCentreX(mm) {
-             this.vignetteCenterX = mm
+         }
+         return () => this.removeFeatureFlagsHandler(mm)
+       }
+       updateEarlyAccessFeatureEnrollment(mm, xm, Qm) {
+         var am;
+         const Xm = (this._prop("$early_access_features") || []).find((xm => xm.flagKey === mm)),
+           Om = {
+             [`$feature_enrollment/${mm}`]: xm
+           },
+           nm = {
+             $feature_flag: mm,
+             $feature_enrollment: xm,
+             $set: Om
+           };
+         Xm && (nm.$early_access_feature_name = Xm.name), Qm && (nm.$feature_enrollment_stage = Qm);
+         const Ym = PX(PX({}, this.getFlagVariants()), {}, {
+ ... (43 more added lines; see GitHub link above)
```

#### 470. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10631-L10632` → after: `L10031-L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10031-L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10031-L10034) · [Before (L10631-L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10631-L10632)

```diff
-           get vignetteBlendMode() {
-             return this._vignetteBlendMode
+           try {
+             mm(Om)
+           } catch (mm) {
+             Qm._logger.error("Early access feature callback failed", mm)
```

#### 471. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10634-L10635` → after: `L10036-L10058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10036-L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10036-L10058) · [Before (L10634-L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10634-L10635)

```diff
-           set vignetteBlendMode(mm) {
-             this._vignetteBlendMode !== mm && (this._vignetteBlendMode = mm, this._updateParameters())
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const mm = this.getFlags(),
+           xm = this.getFlagVariants();
+         return {
+           flags: mm.filter((mm => xm[mm])),
+           flagVariants: Object.keys(xm).filter((mm => xm[mm])).reduce(((mm, Qm) => (mm[Qm] = xm[Qm], mm)), {})
+         }
+       }
+       _fireFeatureFlagsCallbacks(mm) {
+         this._rebuildEventProperties();
+         const {
+           flags: xm,
+           flagVariants: Qm
+         } = this._prepareFeatureFlagsForCallbacks();
+ ... (7 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10637-L10638` → after: `L10060-L10231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10060-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10060-L10231) · [Before (L10637-L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10637-L10638)

```diff
-           get vignetteEnabled() {
-             return this._vignetteEnabled
+         }))
+       }
+       setPersonPropertiesForFlags(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._setPersonPropertiesForFlags(mm, xm)
+       }
+       _setPersonPropertiesForFlags(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const Qm = this._prop("$stored_person_properties") || {},
+           am = (null == mm ? void 0 : mm.$set) || ((null == mm ? void 0 : mm.$set_once) ? {} : mm),
+           Xm = null == mm ? void 0 : mm.$set_once,
+           Om = {};
+         if (Xm)
+           for (const nm in Xm)({}).hasOwnProperty.call(Xm, nm) && (nm in Qm || (Om[nm] = Xm[nm]));
+         this._set({
+           [Vm]: PX(PX(PX({}, Qm), Om), am)
+ ... (156 more added lines; see GitHub link above)
```

#### 473. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10640-L10641` → after: `L10233-L10251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10233-L10251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10233-L10251) · [Before (L10640-L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10640-L10641)

```diff
-           set vignetteEnabled(mm) {
-             this._vignetteEnabled !== mm && (this._vignetteEnabled = mm, this._updateParameters())
+         })
+       }
+       constructor(mm, xm) {
+         var Qm;
+         this._configSource = mm, this._getSdkContext = xm, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = En("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var mm, xm;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (mm = this._core) || void 0 === mm || mm.onReconnect(), null === (xm = this._consoleCore) || void 0 === xm || xm.onReconnect())
+         }, this._isLogsEnabled = !!(null === (Qm = mm.get()) || void 0 === Qm ? void 0 : Qm.captureConsoleLogs)
+       }
+       get _isRequestReady() {
+         return !0
+       }
+       _getConsoleLoader() {}
+       _listenForReconnect() {
+         if (!this._listeningForReconnect) {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 474. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10643-L10644` → after: `L10253-L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10253-L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10253-L10751) · [Before (L10643-L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10643-L10644)

```diff
-           get ditheringEnabled() {
-             return this._ditheringEnabled
+           this._window && (Rn(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
+         }
+       }
+       _buildCore(mm, xm, Qm, am) {
+         this._listenForReconnect();
+         const Xm = Oe(this._configSource.get(), Qm);
+         return [new Gn(this._createHost(mm, xm), Xm, this._coreLogger, (() => this._getSdkContext()), (mm => mm()), void 0, am), Xm]
+       }
+       _getCore() {
+         const mm = this._configSource.get();
+         var xm;
+         return this._core && this._resolvedFrom === mm || (null === (xm = this._core) || void 0 === xm || xm.reset(), this._resolvedFrom = mm, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (mm => {
+           this._queue = mm
+         }))), this._core
+       }
+       _getConsoleCore() {
+ ... (483 more added lines; see GitHub link above)
```

#### 475. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10646-L10647` → after: `L10753-L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10753-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10753-L10754) · [Before (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10646-L10647)

```diff
-           set ditheringEnabled(mm) {
-             this._ditheringEnabled !== mm && (this._ditheringEnabled = mm, this._updateParameters())
+           get _crossTabPersistence() {
+             return this._instance.persistence
```

#### 476. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10649-L10650` → after: `L10756-L10757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10756-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10756-L10757) · [Before (L10649-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10649-L10650)

```diff
-           get ditheringIntensity() {
-             return this._ditheringIntensity
+           updateConfig(mm, xm) {
+             this._mutableConfigSource.update(mm, xm), this._onConfigUpdated()
```

#### 477. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10652-L10653` → after: `L10759-L10764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10759-L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10759-L10764) · [Before (L10652-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10652-L10653)

```diff
-           set ditheringIntensity(mm) {
-             this._ditheringIntensity !== mm && (this._ditheringIntensity = mm, this._updateParameters())
+         }
+       },
+       Ge = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
```

#### 478. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10655-L10656` → after: `L10766-L10767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10766-L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10766-L10767) · [Before (L10655-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10655-L10656)

```diff
-           get skipFinalColorClamp() {
-             return this._skipFinalColorClamp
+           get _persistence() {
+             return this._instance.persistence
```

#### 479. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10658-L10659` → after: `L10769-L10791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10769-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10769-L10791) · [Before (L10658-L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10658-L10659)

```diff
-           set skipFinalColorClamp(mm) {
-             this._skipFinalColorClamp !== mm && (this._skipFinalColorClamp = mm, this._updateParameters())
+           get started() {
+             var mm;
+             return !!(null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm ? void 0 : mm.isStarted)
+           }
+           get status() {
+             var mm, xm;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (mm = null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm ? void 0 : xm.status) && void 0 !== mm ? mm : this._recordingSta … [truncated]
+           }
+           constructor(mm) {
+             if (this._instance = mm, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = yy, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
+                 var mm, xm;
+                 if (!(null == mQ ? void 0 : mQ.visibilityState) || "visible" === mQ.visibilityState) return !0;
+                 const Qm = null == Cx || null === (mm = Cx.performance) || void 0 === mm || null === (xm = mm.getEntriesByType) || void 0 === xm ? void 0 : xm.call(mm, "visibility-state");
+                 return !(null == Qm ? void 0 : Qm.length) || Qm.some((mm => "visible" === mm.name))
+               })(), this._onVisibilityChange = () => {
+                 var mm, xm;
+ ... (7 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10661-L10662` → after: `L10793-L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10793-L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10793-L10798) · [Before (L10661-L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10661-L10662)

```diff
-           get applyByPostProcess() {
-             return this._applyByPostProcess
+           dispose() {
+             let {
+               discardBufferedEvents: mm = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             var xm;
+             this._sessionRecordingDisposed = !0, null == mQ || null === (xm = mQ.removeEventListener) || void 0 === xm || xm.call(mQ, "visibilitychange", this._onVisibilityChange), mm ? this._discardRecording(!0) : this.stopRecording()
```

#### 481. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10664-L10665` → after: `L10800-L10805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10800-L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10800-L10805) · [Before (L10664-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10664-L10665)

```diff
-           set applyByPostProcess(mm) {
-             this._applyByPostProcess !== mm && (this._applyByPostProcess = mm, this._updateParameters())
+           get _isRecordingEnabled() {
+             var mm;
+             const xm = !!(null === (mm = this._instance.get_property("$session_recording_remote_config")) || void 0 === mm ? void 0 : mm.enabled),
+               Qm = !this._config.disable_session_recording,
+               am = this._config.disable_session_recording || this._instance.consent.isOptedOut();
+             return Cx && xm && Qm && !am
```

#### 482. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10667-L10707` → after: `L10807-L10826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10807-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10807-L10826) · [Before (L10667-L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10667-L10707)

```diff
-           get isEnabled() {
-             return this._isEnabled
-           }
-           set isEnabled(mm) {
-             this._isEnabled !== mm && (this._isEnabled = mm, this._updateParameters())
-           }
-           _updateParameters() {
-             this.onUpdateParameters.notifyObservers(this)
-           }
-           getClassName() {
-             return "ImageProcessingConfiguration"
-           }
-           prepareDefines(Hm) {
-             if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Hm.WHITEBALANCE = !1, Hm.VIGNETTE = !1, Hm.TONEMAPPING = 0, Hm.CONTRAST = !1, Hm.EXPOSURE = !1, Hm.COLORCURVES = !1, Hm.COLORGRADING = !1, Hm. … [truncated]
-             if (Hm.WHITEBALANCE = this._whiteBalanceEnabled, Hm.VIGNETTE = this.vignetteEnabled, Hm.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === mm._VIGNETTEMODE_MULTIPLY, Hm.VIGNETTEBLENDMODEOPAQUE = !Hm.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this … [truncated]
-               case mm.TONEMAPPING_KHR_PBR_NEUTRAL:
- ... (25 more removed lines; see GitHub link above)
+           startIfEnabledOrStop(mm) {
+             var xm;
+             if (this._sessionRecordingDisposed) return;
+             if (this._isRecordingEnabled && (null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm ? void 0 : xm.isStarted)) return;
+             const Qm = !kQ(Object.assign) && !kQ(Array.from);
+             this._isRecordingEnabled && Qm ? (this._lazyLoadAndStart(mm), Fy.info("starting")) : (this._recordingStatus = yy, this.stopRecording())
+           }
+           _lazyLoadAndStart(mm) {
+             var xm, Qm;
+             if (this._isRecordingEnabled)
+               if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = ey), (null == YQ || null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.rrweb) || void 0 === xm ? void 0 : xm.record) … [truncated]
+               else {
+                 var am, Xm;
+                 const xm = this._instance.sessionManager;
+                 null === (am = YQ.__PosthogExtensions__) || void 0 === am || null === (Xm = am.loadExternalDependency) || void 0 === Xm || Xm.call(am, this._instance, this._scriptName, (Qm => {
+                   if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === xm) return Qm ? (this._instance.register_for_session({
+ ... (4 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10710-L10713` → after: `L10888-L10958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10888-L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10888-L10958) · [Before (L10710-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10710-L10713)

```diff
-             if (mm.setFloat("exposureLinear", this.exposure), mm.setFloat("contrast", this.contrast), this.colorGradingTexture) {
-               mm.setTexture("txColorTransform", this.colorGradingTexture);
-               const Hm = this.colorGradingTexture.getSize().height;
-               mm.setFloat4("colorTransformSettings", (Hm - 1) / Hm, .5 / Hm, Hm, this.colorGradingTexture.level)
+           }
+           onRemoteConfig(mm) {
+             const xm = mm.ok ? mm.config : void 0;
+             return xm && "sessionRecording" in xm ? !1 === xm.sessionRecording ? (this._persistRemoteConfig(xm), void this._discardRecording()) : (this._persistRemoteConfig(xm), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingSt … [truncated]
+               [Gx]: !0
+             }), Fy.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
+           }
+           log(mm) {
+             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
+             var Qm;
+             (null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm ? void 0 : Qm.log) ? this._lazyLoadedSessionRecording.log(mm, xm): Fy.warn("log called before recorder was ready")
+           }
+           get _scriptName() {
+             var mm, xm;
+             const Qm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.get_property(Wm);
+             return (null == Qm || null === (xm = Qm.scriptConfig) || void 0 === xm ? void 0 : xm.script) || "lazy-recorder"
+ ... (55 more added lines; see GitHub link above)
```

#### 484. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10716-L10947` → after: `L10964-L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10964-L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10964-L11044) · [Before (L10716-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10716-L10947)

```diff
-           clone() {
-             return Mm.b.Clone((() => new mm), this)
-           }
-           serialize() {
-             return Mm.b.Serialize(this)
-           }
-           static get VIGNETTEMODE_MULTIPLY() {
-             return this._VIGNETTEMODE_MULTIPLY
-           }
-           static get VIGNETTEMODE_OPAQUE() {
-             return this._VIGNETTEMODE_OPAQUE
-           }
-         }, (() => {
-           const Am = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           Hm = [(0, xm.i)()], Um = [(0, xm.G)()], Lm = [(0, xm.y)("colorGradingTexture")], am = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], Im = [(0, xm.G)()], Km = [(0, xm.G)()], jm = [(0, xm.G)()], Zm = [(0, xm.G)()], Cm = [(0, xm.G)()], nm = [(0, xm.G)()], om = [(0, … [truncated]
-             kind: "field",
- ... (216 more removed lines; see GitHub link above)
+           tryAddCustomEvent(mm, xm) {
+             var Qm;
+             return !!(null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm ? void 0 : Qm.tryAddCustomEvent(mm, xm))
+           }
+           flushBeforeIdentityReset() {
+             var mm, xm;
+             null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || null === (xm = mm.flushBeforeIdentityReset) || void 0 === xm || xm.call(mm)
+           }
+         }
+       },
+       fe = {
+         autocapture: class extends my {
+           constructor(mm) {
+             super(new xy(mm)), this.instance = mm
+           }
+         },
+ ... (65 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10949-L10960` → after: `L11046-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11046-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11046-L11064) · [Before (L10949-L10960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10949-L10960)

```diff
-             },
-             metadata: Am
-           }, jH, ZH), (0, dm.h)(null, null, em, {
-             kind: "field",
-             name: "vignetteColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "vignetteColor" in mm,
-               get: mm => mm.vignetteColor,
-               set: (mm, Hm) => {
-                 mm.vignetteColor = Hm
+               this._lastLocation = Qm
+             } catch (xm) {
+               In.error(`Error capturing ${mm} pageview`, xm)
+             }
+           }
+           _isUrlChanging(mm) {
+             var xm, Qm;
+             return !(rQ(mm) || !Cx) && (null === (xm = pY(String(mm))) || void 0 === xm ? void 0 : xm.href) !== (null === (Qm = Cx.location) || void 0 === Qm ? void 0 : Qm.href)
+           }
+           _flushPendingPageview() {
+             const mm = this._pendingPageview;
+             if (mm) {
+               this._pendingPageview = void 0, this._isFlushingPageview = !0;
+               try {
+                 mm()
+               } catch (mm) {
+ ... (3 more added lines; see GitHub link above)
```

#### 486. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10962-L11518` → after: `L11066-L11067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11066-L11067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11066-L11067) · [Before (L10962-L11518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10962-L11518)

```diff
-             },
-             metadata: Am
-           }, CH, nH), (0, dm.h)(null, null, Sm, {
-             kind: "field",
-             name: "vignetteCameraFov",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "vignetteCameraFov" in mm,
-               get: mm => mm.vignetteCameraFov,
-               set: (mm, Hm) => {
-                 mm.vignetteCameraFov = Hm
-               }
-             },
-             metadata: Am
-           }, oH, zH), (0, dm.h)(null, null, rm, {
- ... (541 more removed lines; see GitHub link above)
+               this._lastLocation = this._getCurrentLocation()
+             }
```

#### 487. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11520-L11529` → after: `L11069-L11076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11069-L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11069-L11076) · [Before (L11520-L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11520-L11529)

```diff
-           return this._scene.forceWireframe
-         }
-         set wireframe(Hm) {
-           this.fillMode = Hm ? mm.WireFrameFillMode : mm.TriangleFillMode
-         }
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case mm.PointFillMode:
-             case mm.PointListDrawMode:
-               return !0
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const mm = () => {
+               this._capturePageview("popstate")
+             };
+             Rn(Cx, "popstate", mm), this._popstateListener = () => {
+               Cx && Cx.removeEventListener("popstate", mm)
+             }
```

#### 488. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11531-L11678` → after: `L11078-L11085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11078-L11085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11078-L11085) · [Before (L11531-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11531-L11678)

```diff
-           return this._scene.forcePointsCloud
-         }
-         set pointsCloud(Hm) {
-           this.fillMode = Hm ? mm.PointFillMode : mm.TriangleFillMode
-         }
-         get fillMode() {
-           return this._fillMode
-         }
-         set fillMode(Hm) {
-           this._fillMode !== Hm && (this._fillMode = Hm, this.markAsDirty(mm.MiscDirtyFlag))
-         }
-         get useLogarithmicDepth() {
-           return this._useLogarithmicDepth
-         }
-         set useLogarithmicDepth(mm) {
-           const Hm = this.xUm().JR().getCaps().fragmentDepthSupported;
- ... (132 more removed lines; see GitHub link above)
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const mm = () => {
+               this._capturePageview("hashchange")
+             };
+             Rn(Cx, "hashchange", mm), this._hashchangeListener = () => {
+               Cx && Cx.removeEventListener("hashchange", mm)
+             }
```

#### 489. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11680-L11682` → after: `L11087-L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11087-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11087-L11090) · [Before (L11680-L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11680-L11682)

```diff
-           if (this.disableColorWrite) {
-             const mm = this._scene.JR();
-             this._cachedColorWriteState = mm.getColorWrite(), mm.setColorWrite(!1)
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
```

#### 490. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11684-L11686` → after: `L11092-L11094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11092-L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11092-L11094) · [Before (L11684-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11684-L11686)

```diff
-           if (0 !== this.depthFunction) {
-             const mm = this._scene.JR();
-             this._cachedDepthFunctionState = mm.getDepthFunction() || 0, mm.setDepthFunction(this.depthFunction)
+           constructor(mm) {
+             var xm;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = mm, this._enabledServerSide = !!(null === (xm = this.instance.persistence) || void 0 === xm ? void 0 : xm.props[Nm]), this.rageclicks = new zK(mm.config.rageclick)
```

#### 491. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11688-L11691` → after: `L11096-L11097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11096-L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11096-L11097) · [Before (L11688-L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11688-L11691)

```diff
-         }
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.JR().setDepthFunction(this._cachedDepthFunctionState)
+           initialize() {
+             this.startIfEnabled()
```

#### 492. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11693-L11694` → after: `L11099-L11101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11099-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11099-L11101) · [Before (L11693-L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11693-L11694)

```diff
-           if (this.disableDepthWrite) {
-             this._scene.JR().setDepthWrite(this._cachedDepthWriteState)
+           get flushIntervalMilliseconds() {
+             let mm = 5e3;
+             return AQ(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (mm = this._config.capture_heatmaps.flush_interval_milliseconds), mm
```

#### 493. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11696-L11697` → after: `L11103-L11104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11103-L11104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11103-L11104) · [Before (L11696-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11696-L11697)

```diff
-           if (this.disableColorWrite) {
-             this._scene.JR().setColorWrite(this._cachedColorWriteState)
+           get isEnabled() {
+             return rQ(this._config.capture_heatmaps) ? rQ(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
```

#### 494. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11699-L11717` → after: `L11106-L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11106-L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11106-L11112) · [Before (L11699-L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11699-L11717)

```diff
-         }
-         getAnimatables() {
-           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
-         }
-         getActiveTextures() {
-           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
-         }
-         hasTexture(mm) {
-           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = mm, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
-         }
-         clone(mm) {
-           return null
-         }
-         _clonePlugins(Hm, Um) {
-           const dm = {};
-           if (this._serializePlugins(dm), mm._ParsePlugins(dm, Hm, this._scene, Um), this.pluginManager)
- ... (3 more removed lines; see GitHub link above)
+           startIfEnabled() {
+             if (this.isEnabled) {
+               if (this._initialized) return;
+               Vy.info("starting..."), this._setupListeners(), this._onVisibilityChange()
+             } else {
+               var mm;
+               clearInterval(null !== (mm = this._flushInterval) && void 0 !== mm ? mm : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 495. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11719-L11725` → after: `L11114-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11114-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11114-L11173) · [Before (L11719-L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11719-L11725)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const mm = [];
-             for (const Hm in this.meshMap) {
-               const Um = this.meshMap[Hm];
-               Um && mm.push(Um)
+           }
+           onRemoteConfig(mm) {
+             if (!mm.ok) return;
+             const xm = mm.config;
+             if (!("heatmaps" in xm)) return;
+             const Qm = !!xm.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [Nm]: Qm
+             }), this._enabledServerSide = Qm, this.startIfEnabled()
+           }
+           getAndClearBuffer() {
+             const mm = this._buffer;
+             return this._buffer = void 0, mm
+           }
+           _onDeadClick(mm) {
+             Dy(mm.originalEvent) && this._onClick(mm.originalEvent, "deadclick")
+ ... (44 more added lines; see GitHub link above)
```

#### 496. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11729-L11827` → after: `L11176-L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11176-L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11176-L11332) · [Before (L11729-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11729-L11827)

```diff
-           return this._scene.meshes.filter((mm => mm.material === this))
-         }
-         forceCompilation(mm, Hm, Um, dm) {
-           const xm = {
-               clipPlane: !1,
-               useInstances: !1,
-               ...Um
-             },
-             Am = this.xUm(),
-             Dm = this.allowShaderHotSwapping;
-           this.allowShaderHotSwapping = !1;
-           const Bm = () => {
-             if (!this._scene || !this._scene.JR()) return;
-             const Um = Am.clipPlane;
-             if (xm.clipPlane && (Am.clipPlane = new hm.e(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
-               let Um = !0,
- ... (83 more removed lines; see GitHub link above)
+           _onClick(mm) {
+             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
+             var Qm;
+             if (sg(mm.target) || !Dy(mm)) return;
+             const am = this._getProperties(mm, xm);
+             (null === (Qm = this.rageclicks) || void 0 === Qm ? void 0 : Qm.isRageClick(mm.clientX, mm.clientY, (new Date).getTime())) && XY(pg(mm), this.instance.config.rageclick) && this._capture(PX(PX({}, am), {}, {
+               type: "rageclick"
+             })), this._capture(am)
+           }
+           _onMouseMove(mm) {
+             !sg(mm.target) && Dy(mm) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
+               this._capture(this._getProperties(mm, "mousemove"))
+             }), 500))
+           }
+           _capture(mm) {
+             if (!Cx) return;
+ ... (141 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11831-L30366` → after: `L11344-L11382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11344-L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11344-L11382) · [Before (L11831-L30366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L11831-L30366)

```diff
-         setPrePassRenderer(mm) {
-           return !1
-         }
-         dispose(mm, Hm, Um) {
-           const dm = this.xUm();
-           if (dm.stopAnimation(this), dm.freeProcessedMaterials(), dm.removeMaterial(this), this._eventInfo.forceDisposeTextures = Hm, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const mm = this._parentContainer.materials.indexOf(this);
-             mm > -1 && this._parentContainer.materials.splice(mm, 1), this._parentContainer = null
-           }
-           if (!0 !== Um)
-             if (this.meshMap)
-               for (const xm in this.meshMap) {
-                 const mm = this.meshMap[xm];
-                 this._disposeMeshResources(mm)
-               } else {
-                 const mm = dm.meshes;
- ... (18520 more removed lines; see GitHub link above)
+       },
+       he = {
+         exceptionObserver: class {
+           constructor(mm) {
+             var xm;
+             this._startCapturing = () => {
+               var mm;
+               if (!Cx || !this.isEnabled || !(null === (mm = YQ.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.errorWrappingFunctions)) return;
+               const xm = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
+                 Qm = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
+                 am = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
+               try {
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = xm(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Qm(this.captureExceptio … [truncated]
+               } catch (mm) {
+                 Qy.error("failed to start", mm), this._stopCapturing()
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30368-L30370` → after: `L11384-L11385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11384-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11384-L11385) · [Before (L30368-L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30368-L30370)

```diff
-           const Am = dm.hasThinInstances || "InstancedMesh" === dm.getClassName() || "InstancedLinesMesh" === dm.getClassName() || Um.getCaps().instancedArrays && dm.instances.length > 0;
-           for (let mm = 0, Hm = this._isReadyForMeshStage; mm < Hm.length; mm++) {
-             Hm[mm].action(dm, Am) || (xm = !1)
+           get isEnabled() {
+             return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
```

#### 499. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30372-L30383` → after: `L11387-L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11387-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11387-L11388) · [Before (L30372-L30383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30372-L30383)

```diff
-           if (!Hm) continue;
-           const Dm = dm.material || this.defaultMaterial;
-           if (Dm)
-             if (Dm._storeEffectOnSubMeshes)
-               for (const mm of dm.DUm) {
-                 const Hm = mm.pUm();
-                 Hm && Hm.hasRenderTargetTextures && null != Hm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Hm) && (this._processedMaterials.push(Hm), this._materialsRenderTargets.concatWithNoDuplicate(Hm.getRenderTargetTextures()))
-               } else Dm.hasRenderTargetTextures && null != Dm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Dm) && (this._processedMaterials.push(Dm), this._materialsRenderTargets.concatWithNoDuplicate(Dm.getRenderTargetTextures()))
-         }
-         if (Hm) {
-           for (mm = 0; mm < this._materialsRenderTargets.length; ++mm) {
-             this._materialsRenderTargets.data[mm].isReadyForRendering() || (xm = !1)
+           startIfEnabledOrStop() {
+             this.isEnabled ? (Qy.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
```

#### 500. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30385-L30386` → after: `L11390-L11395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11390-L11395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11390-L11395) · [Before (L30385-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30385-L30386)

```diff
-           for (mm = 0; mm < this.customRenderTargets.length; ++mm) {
-             this.customRenderTargets[mm].isReadyForRendering() || (xm = !1)
+           _loadScript(mm) {
+             var xm, Qm, am;
+             (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.errorWrappingFunctions) ? mm(): null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "exception-a … [truncated]
+               if (xm) return Qy.error("failed to load script", xm);
+               mm()
+             }))
```

#### 501. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30388-L30543` → after: `L11397-L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11397-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11397-L11399) · [Before (L30388-L30543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30388-L30543)

```diff
-         }
-         for (mm = 0; mm < this.geometries.length; mm++) {
-           2 === this.geometries[mm].delayLoadState && (xm = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const Am of this.activeCameras) Am.isReady(!0) || (xm = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (xm = !1));
-         for (const Am of this.particleSystems) Am.isReady() || (xm = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const Am of this.proceduralTextures) Am.isReady() || (xm = !1);
-         if (this.layers)
-           for (const Am of this.layers) Am.isReady() || (xm = !1);
-         if (this.effectLayers)
-           for (const Am of this.effectLayers) Am.isLayerReady() || (xm = !1);
-         for (const Am of this._isReadyChecks) Am.isReady() || (xm = !1);
-         return Um.areAllEffectsReady() || (xm = !1), Um.currentRenderPassId = dm, xm
- ... (140 more removed lines; see GitHub link above)
+           _stopCapturing() {
+             var mm, xm, Qm;
+             null === (mm = this._unwrapOnError) || void 0 === mm || mm.call(this), this._unwrapOnError = void 0, null === (xm = this._unwrapUnhandledRejection) || void 0 === xm || xm.call(this), this._unwrapUnhandledRejection = void 0, null === (Qm = this._unwrapConsoleError) ||  … [truncated]
```

#### 502. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30545-L30594` → after: `L11401-L11406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11401-L11406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11401-L11406) · [Before (L30545-L30594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30545-L30594)

```diff
-           mm._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), mm.parent || mm._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(mm), Hm
-       }
-       removeSkeleton(mm) {
-         const Hm = this.skeletons.indexOf(mm);
-         return -1 !== Hm && (this.skeletons.splice(Hm, 1), this.onSkeletonRemovedObservable.notifyObservers(mm), this._executeActiveContainerCleanup(this._activeSkeletons)), Hm
-       }
-       removeMorphTargetManager(mm) {
-         const Hm = this.morphTargetManagers.indexOf(mm);
-         return -1 !== Hm && this.morphTargetManagers.splice(Hm, 1), Hm
-       }
-       removeLight(mm) {
-         const Hm = this.lights.indexOf(mm);
-         if (-1 !== Hm) {
-           for (const Hm of this.meshes) Hm._removeLightSource(mm, !1);
- ... (34 more removed lines; see GitHub link above)
+           onRemoteConfig(mm) {
+             if (!mm.ok) return;
+             const xm = mm.config;
+             "autocaptureExceptions" in xm && (this._remoteEnabled = !!xm.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
+               [wm]: this._remoteEnabled
+             }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
```

#### 503. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30596-L30726` → after: `L11408-L11687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11408-L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11408-L11687) · [Before (L30596-L30726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30596-L30726)

```diff
-           mm._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(mm), Hm
-       }
-       removeActionManager(mm) {
-         const Hm = this.actionManagers.indexOf(mm);
-         return -1 !== Hm && this.actionManagers.splice(Hm, 1), Hm
-       }
-       removeTexture(mm) {
-         const Hm = this.textures.indexOf(mm);
-         return -1 !== Hm && this.textures.splice(Hm, 1), this.onTextureRemovedObservable.notifyObservers(mm), Hm
-       }
-       removeFrameGraph(mm) {
-         const Hm = this.frameGraphs.indexOf(mm);
-         return -1 !== Hm && this.frameGraphs.splice(Hm, 1), this.onFrameGraphRemovedObservable.notifyObservers(mm), Hm
-       }
- ... (115 more removed lines; see GitHub link above)
+           onConfigChange() {
+             this._config = this._requiredConfig()
+           }
+           captureException(mm) {
+             try {
+               var xm, Qm, am;
+               const Xm = null !== (xm = null == mm || null === (Qm = mm.$exception_list) || void 0 === Qm || null === (Qm = Qm[0]) || void 0 === Qm ? void 0 : Qm.type) && void 0 !== xm ? xm : "Exception";
+               if (this._rateLimiter.consumeRateLimit(Xm)) return void Qy.info("Skipping exception capture because of client rate limiting.", {
+                 exception: Xm
+               });
+               null === (am = this._instance.exceptions) || void 0 === am || am.sendExceptionEvent(mm)
+             } catch (mm) {}
+           }
+         },
+         exceptions: class {
+           constructor(mm) {
+ ... (264 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30909-L30975` → after: `L11690-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11690-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11690-L11805) · [Before (L30909-L30975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30909-L30975)

```diff
-         return null
-       }
-       getNodeById(mm) {
-         const Hm = this.getMeshById(mm);
-         if (Hm) return Hm;
-         const Um = this.getTransformNodeById(mm);
-         if (Um) return Um;
-         const dm = this.getLightById(mm);
-         if (dm) return dm;
-         const xm = this.getCameraById(mm);
-         if (xm) return xm;
-         const Am = this.getBoneById(mm);
-         return Am || null
-       }
-       getNodeByName(mm) {
-         const Hm = this.getMeshByName(mm);
- ... (51 more removed lines; see GitHub link above)
+       },
+       Ue = PX({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(mm) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = mm
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(mm) {
+             if (!mm.ok) return;
+             const xm = mm.config;
+             if ("productTours" in xm) {
+ ... (100 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30978-L30985` → after: `L11808-L12016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11808-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11808-L12016) · [Before (L30978-L30985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30978-L30985)

```diff
-         return null
-       }
-       getMorphTargetByName(mm) {
-         for (let Hm = 0; Hm < this.morphTargetManagers.length; ++Hm) {
-           const Um = this.morphTargetManagers[Hm];
-           for (let Hm = 0; Hm < Um.numTargets; ++Hm) {
-             const dm = Um.getTarget(Hm);
-             if (dm.name === mm) return dm
+       }, se),
+       Ne = {
+         siteApps: class {
+           constructor(mm) {
+             this._instance = mm, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(mm, xm) {
+             if (!xm) return;
+             const Qm = this.globalsForEvent(xm);
+             this._bufferedInvocations.push(Qm), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var mm;
+ ... (193 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30988-L30993` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12019-L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12019-L12053) · [Before (L30988-L30993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30988-L30993)

```diff
-         return null
-       }
-       getPostProcessByName(mm) {
-         for (let Hm = 0; Hm < this.postProcesses.length; ++Hm) {
-           const Um = this.postProcesses[Hm];
-           if (Um.name === mm) return Um
+       },
+       we = {
+         tracingHeaders: class {
+           constructor(mm) {
+             this._instance = mm, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const mm = this._syncHostnamesForPatch();
+               var xm, Qm;
+               mm ? (kQ(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.tracingHeadersPatchFns) || void 0 === xm ? void 0 : xm._patchXHR(mm, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(mm) {
+             var xm, Qm, am;
+             (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.tracingHeadersPatchFns) ? mm(): null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30995-L31018` → after: `L12055-L12083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12055-L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12055-L12083) · [Before (L30995-L31018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L30995-L31018)

```diff
-         return null
-       }
-       isActiveMesh(mm) {
-         return -1 !== this._activeMeshes.indexOf(mm)
-       }
-       get uid() {
-         return this._uid || (this._uid = dm.g.RandomId()), this._uid
-       }
-       addExternalData(mm, Hm) {
-         return this._externalData || (this._externalData = new Pm), this._externalData.add(mm, Hm)
-       }
-       getExternalData(mm) {
-         return this._externalData ? this._externalData.get(mm) : null
-       }
-       getOrAddExternalDataWithFactory(mm, Hm) {
-         return this._externalData || (this._externalData = new Pm), this._externalData.getOrAddWithFactory(mm, Hm)
- ... (8 more removed lines; see GitHub link above)
+       },
+       Ie = PX({
+         surveys: class extends Sy {
+           constructor(mm) {
+             var xm;
+             super(new fy(mm), (xm = mm, {
+               get projectToken() {
+                 return xm.config.token
+               },
+               kv: new Gy(xm)
+             })), this._instance = mm
+           }
+           _sendSurveysRequest(mm, xm) {
+             const Qm = xm.query ? Sc(mm, xm.query) : mm;
+             return new Promise((mm => {
+               var am;
+ ... (13 more added lines; see GitHub link above)
```

#### 508. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31023-L31037` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12086-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12086-L12090) · [Before (L31023-L31037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31023-L31037)

```diff
-       }
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
-       }
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
-       }
-       set blockfreeActiveMeshesAndRenderingGroups(mm) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== mm && (mm && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = mm)
-       }
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let mm = 0; mm < this.activeCameras.length; mm++) {
-             const Hm = this.activeCameras[mm];
-             Hm && Hm._activeMeshes && Hm._activeMeshes.dispose()
+       }, se),
+       Ee = {
+         toolbar: class {
+           constructor(mm) {
+             this.instance = mm
```

#### 509. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31039-L31044` → after: `L12092-L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12092-L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12092-L12093) · [Before (L31039-L31044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31039-L31044)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let mm = 0; mm < this.textures.length; mm++) {
-             const Hm = this.textures[mm];
-             Hm && Hm.renderList && Hm.freeRenderingGroups()
+           _setToolbarState(mm) {
+             YQ.ph_toolbar_state = mm
```

#### 510. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31046-L31078` → after: `L12095-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12095-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12095-L12152) · [Before (L31046-L31078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31046-L31078)

```diff
-       }
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
-       }
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
-       }
-       freezeActiveMeshes() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Hm = arguments.length > 1 ? arguments[1] : void 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0,
-           dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const Dm = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
- ... (17 more removed lines; see GitHub link above)
+           _getToolbarState() {
+             var mm;
+             return null !== (mm = YQ.ph_toolbar_state) && void 0 !== mm ? mm : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var am, Xm;
+             if (Hn(this.instance.config)) return !1;
+             if (!Cx || !mQ) return !1;
+             mm = null !== (am = mm) && void 0 !== am ? am : Cx.location, Qm = null !== (Xm = Qm) && void 0 !== Xm ? Xm : Cx.history;
+             try {
+ ... (42 more added lines; see GitHub link above)
```

#### 511. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31080-L31093` → after: `L12154-L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12154-L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12154-L12164) · [Before (L31080-L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31080-L31093)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Am, this._skipEvaluateActiveMeshesCompletely = mm, dm)
-               for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._freeze();
-             Hm && Hm()
-           } else Um && Um("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let mm = 0; mm < this.meshes.length; mm++) {
-           const Hm = this.meshes[mm];
-           Hm._internalAbstractMeshDataInfo && (Hm._internalAbstractMeshDataInfo._isActive = !1)
+             return !0
+           }
+           _loadEditor(mm) {
+             return this.loadToolbar(mm)
+           }
+           maybeLoadEditor() {
+             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(mm, xm, Qm)
+           }
```

#### 512. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31095-L31111` → after: `L12166-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12166-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12166-L12207) · [Before (L31095-L31111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31095-L31111)

```diff
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const mm = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const Hm of mm) Hm.objectRenderer._unfreezeActiveMeshes()
-         } else
-           for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._unFreeze();
-         return this._activeMeshesFrozen = !1, this
-       }
-       _executeActiveContainerCleanup(mm) {
-         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => mm.dispose()))
-       }
-       _evaluateActiveMeshes() {
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
-         if (this._activeMeshesFrozen && this._activeMeshes.length) {
-           if (!this._skipEvaluateActiveMeshesCompletely) {
-             const mm = this._activeMeshes.length;
-             for (let Hm = 0; Hm < mm; Hm++) {
- ... (1 more removed lines; see GitHub link above)
+       },
+       Be = PX({
+         experiments: class mm {
+           get _config() {
+             return this._instance.config
+           }
+           constructor(xm) {
+             var Qm = this;
+             this._instance = xm, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
+               let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+               Qm.getWebExperiments((xm => {
+                 mm._logInfo("retrieved web experiments from the server"), Qm._flagToExperiments = new Map, xm.forEach((xm => {
+                   if (xm.feature_flag_key) {
+                     var am;
+                     Qm._flagToExperiments && (mm._logInfo("setting flag key ", xm.feature_flag_key, " to web experiment ", xm), null === (am = Qm._flagToExperiments) || void 0 === am || am.set(xm.feature_flag_key, xm));
+                     const Xm = Qm._instance.getFeatureFlag(xm.feature_flag_key);
+ ... (26 more added lines; see GitHub link above)
```

#### 513. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31114-L31141` → after: `L12210-L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12210-L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12210-L12248) · [Before (L31114-L31141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31114-L31141)

```diff
-           if (this._activeParticleSystems) {
-             const mm = this._activeParticleSystems.length;
-             for (let Hm = 0; Hm < mm; Hm++) this._activeParticleSystems.data[Hm].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let xm = 0, Am = this._beforeEvaluateActiveMeshStage; xm < Am.length; xm++) {
-           Am[xm].action()
-         }
-         const mm = this.getActiveMeshCandidates(),
-           Hm = mm.length,
-           Um = Vm.e.Enabled,
-           dm = this.customLODSelector;
-         for (let xm = 0; xm < Hm; xm++) {
- ... (12 more removed lines; see GitHub link above)
+           previewWebExperiment() {
+             const xm = mm.getWindowLocation();
+             if (null == xm ? void 0 : xm.search) {
+               const Qm = lY(null == xm ? void 0 : xm.search, "__experiment_id"),
+                 am = lY(null == xm ? void 0 : xm.search, "__experiment_variant");
+               Qm && am && (mm._logInfo(`previewing web experiments ${Qm} && ${am}`), this.getWebExperiments((mm => {
+                 this._showPreviewWebExperiment(parseInt(Qm), am, mm)
+               }), !1, !0))
+             }
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(mm, xm, Qm) {
+             if (this._config.disable_web_experiments && !Qm) return mm([]);
+             const am = this._instance.get_property("$web_experiments");
+ ... (23 more added lines; see GitHub link above)
```

#### 514. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31144-L31151` → after: `L12252-L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12252-L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12252-L12287) · [Before (L31144-L31151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31144-L31151)

```diff
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let mm = 0; mm < this.particleSystems.length; mm++) {
-             const Hm = this.particleSystems[mm];
-             if (!Hm.isStarted() || !Hm.emitter) continue;
-             const Um = Hm.emitter;
-             Um.position && !Um.isEnabled() || (this._activeParticleSystems.push(Hm), Hm.animate(), this._renderingManager.dispatchParticles(Hm))
+           static getWindowLocation() {
+             return null == Cx ? void 0 : Cx.location
+           }
+           static _matchUTMConditions(mm) {
+             var xm;
+             if (rQ(mm.conditions) || rQ(null === (xm = mm.conditions) || void 0 === xm ? void 0 : xm.utm)) return !0;
+             const Qm = LY();
+             if (Qm.utm_source) {
+               var am, Xm, Om, nm, gm, Ym, cm, Km;
+               const xm = !(null === (am = mm.conditions) || void 0 === am || null === (am = am.utm) || void 0 === am ? void 0 : am.utm_campaign) || (null === (Xm = mm.conditions) || void 0 === Xm || null === (Xm = Xm.utm) || void 0 === Xm ? void 0 : Xm.utm_campaign) == Qm.utm_cam … [truncated]
+                 ym = !(null === (Om = mm.conditions) || void 0 === Om || null === (Om = Om.utm) || void 0 === Om ? void 0 : Om.utm_source) || (null === (nm = mm.conditions) || void 0 === nm || null === (nm = nm.utm) || void 0 === nm ? void 0 : nm.utm_source) == Qm.utm_source,
+                 em = !(null === (gm = mm.conditions) || void 0 === gm || null === (gm = gm.utm) || void 0 === gm ? void 0 : gm.utm_medium) || (null === (Ym = mm.conditions) || void 0 === Ym || null === (Ym = Ym.utm) || void 0 === Ym ? void 0 : Ym.utm_medium) == Qm.utm_medium,
+                 Fm = !(null === (cm = mm.conditions) || void 0 === cm || null === (cm = cm.utm) || void 0 === cm ? void 0 : cm.utm_term) || (null === (Km = mm.conditions) || void 0 === Km || null === (Km = Km.utm) || void 0 === Km ? void 0 : Km.utm_term) == Qm.utm_term;
+               return xm && em && Fm && ym
+             }
+             return !1
+ ... (20 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31155-L31168` → after: `L12290-L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12290-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12290-L12392) · [Before (L31155-L31168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31155-L31168)

```diff
-       }
-       _prepareSkeleton(mm) {
-         this._skeletonsEnabled && mm.skeleton && (this._activeSkeletons.pushNoDuplicate(mm.skeleton) && (mm.skeleton.prepare(), this._activeBones.addCount(mm.skeleton.bones.length, !1)), mm.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(mm) && this.frameG … [truncated]
-       }
-       _activeMesh(mm, Hm) {
-         this._prepareSkeleton(Hm);
-         let Um = mm.hasInstances || mm.isAnInstance || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Hm.Sy;
-         if (Hm && Hm.DUm && Hm.DUm.length > 0) {
-           const dm = this.getActiveSubMeshCandidates(Hm),
-             xm = dm.length;
-           Um = Um || 1 === xm;
-           for (let Am = 0; Am < xm; Am++) {
-             const xm = dm.data[Am];
-             this._evaluateSubMesh(xm, Hm, mm, Um)
+       }, se),
+       pe = {
+         conversations: class {
+           constructor(mm) {
+             this._instance = mm, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(mm) {
+             if (this._instance.config.disable_conversations) return;
+             if (this._remoteConfigSuccessful = mm.ok, !mm.ok) return;
+             const xm = mm.config.conversations;
+             rQ(xm) || (GQ(xm) ? this._isConversationsEnabled = xm : (this._isConversationsEnabled = xm.enabled, this._remoteConfig = xm), this.loadIfEnabled())
+           }
+           reset() {
+ ... (87 more added lines; see GitHub link above)
```

#### 516. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31170-L31224` → after: `L12394-L12398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12394-L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12394-L12398) · [Before (L31170-L31224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31170-L31224)

```diff
-         }
-       }
-       updateTransformMatrix(mm) {
-         const Hm = this.activeCamera;
-         if (Hm)
-           if (Hm._renderingMultiview) {
-             const Um = Hm._rigCameras[0],
-               dm = Hm._rigCameras[1];
-             this.setTransformMatrix(Um.getViewMatrix(), Um.getProjectionMatrix(mm), dm.getViewMatrix(), dm.getProjectionMatrix(mm))
-           } else this.setTransformMatrix(Hm.getViewMatrix(), Hm.getProjectionMatrix(mm))
-       }
-       _bindFrameBuffer(mm) {
-         let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (mm && mm._multiviewTexture ? mm._multiviewTexture._bindFrameBuffer() : mm && mm.outputRenderTarget ? mm.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(mm) {
- ... (39 more removed lines; see GitHub link above)
+           restoreFromUrlToken() {
+             var mm = this;
+             return iQ((function*() {
+               return mm._conversationsManager ? mm._conversationsManager.restoreFromUrlToken() : (ae.warn(Xe), null)
+             }))()
```

#### 517. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31226-L31232` → after: `L12400-L12402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12400-L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12400-L12402) · [Before (L31226-L31232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31226-L31232)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const Hm = this.getBoundingBoxRenderer?.();
-             Hm && !mm && (mm = Hm.renderList.length > 0 ? Hm.renderList.data.slice() : [], mm.length = Hm.renderList.length);
-             for (let mm = 0, Um = this._cameraDrawRenderTargetStage; mm < Um.length; mm++) {
-               Am = Um[mm].action(this.activeCamera) || Am
-             }
-             Hm && mm && (Hm.renderList.data = mm, Hm.renderList.length = mm.length)
+           getCurrentTicketId() {
+             var mm, xm;
+             return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.getCurrentTicketId()) && void 0 !== mm ? mm : null
```

#### 518. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31234-L31308` → after: `L12404-L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12404-L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12404-L12406) · [Before (L31234-L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31234-L31308)

```diff
-           this._intermediateRendering = !1
-         }
-         Am && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || mm._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let dm = 0, Bm = this._beforeCameraDrawStage; dm < Bm.length; dm++) {
-           Bm[dm].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const Dm = xm.snapshotRendering && 1 === xm.snapshotRenderingMode;
-         Dm && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Dm), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let dm = 0, Bm = this._afterCameraDrawStage; dm < Bm.length; dm++) {
-           Bm[dm].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !mm._multiviewTexture) {
-           const Hm = mm.outputRenderTarget ? mm.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(mm.isIntermediate, Hm)
-         }
- ... (59 more removed lines; see GitHub link above)
+           getWidgetSessionId() {
+             var mm, xm;
+             return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.getWidgetSessionId()) && void 0 !== mm ? mm : null
```

#### 519. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31310-L31337` → after: `L12408-L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12408-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12408-L12414) · [Before (L31310-L31337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31310-L31337)

```diff
-       }
-       resetDrawCache(mm) {
-         if (this.meshes)
-           for (const Hm of this.meshes) Hm.resetDrawCache(mm)
-       }
-       _renderWithFrameGraph() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Hm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, mm)
-           for (const Um of this.cameras)
-             if (Um.update(), 0 !== Um.cameraRigMode)
-               for (let mm = 0; mm < Um._rigCameras.length; mm++) Um._rigCameras[mm].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(Hm)
-         } finally {
- ... (12 more removed lines; see GitHub link above)
+           _onIdentityChanged() {
+             var mm;
+             null === (mm = this._conversationsManager) || void 0 === mm || mm.setIdentity()
+           }
+           _onIdentityCleared() {
+             var mm;
+             null === (mm = this._conversationsManager) || void 0 === mm || mm.clearIdentity()
```

#### 520. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31345-L31353` → after: `L12417-L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12417-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12417-L12429) · [Before (L31345-L31353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31345-L31353)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const Hm = this.getActiveMeshCandidates(),
-             Um = Hm.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let mm = 0; mm < Um; mm++) {
-                 const Um = Hm.data[mm];
-                 Um._internalAbstractMeshDataInfo._wasActiveLastFrame && Um.computeWorldMatrix()
+       },
+       le = {
+         logs: class extends ye {
+           constructor(mm) {
+             super({
+               get() {
+                 var xm;
+                 return null == mm || null === (xm = mm.config) || void 0 === xm ? void 0 : xm.logs
+               },
+               captureHintKey: Mm,
+               get remoteConfigWillArrive() {
+                 var xm, Qm;
+                 return !(null === (xm = mm._shouldDisableFlags) || void 0 === xm ? void 0 : xm.call(mm)) || !!(null === (Qm = YQ._POSTHOG_REMOTE_CONFIG) || void 0 === Qm || null === (Qm = Qm[mm.config.token]) || void 0 === Qm ? void 0 : Qm.config)
```

#### 521. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31355-L31370` → after: `L12431-L12445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12431-L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12431-L12445) · [Before (L31355-L31370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31355-L31370)

```diff
-             if (this.particlesEnabled) {
-               const mm = this._activeParticleSystems.length;
-               for (let Hm = 0; Hm < mm; Hm++) this._activeParticleSystems.data[Hm].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let dm = 0; dm < Um; dm++) {
-               const Um = Hm.data[dm];
-               Um._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Um.isBlocked || (this._totalVertices.addCount(Um.getTotalVertices(), !1), Um.isReady() && Um.isEnabled() && !Um.bb.hasAZeroComponent && (Um.computeWorldMatrix(mm), Um.actionManager && Um.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let mm = 0; mm < this.particleSystems.length; mm++) {
-                 const Hm = this.particleSystems[mm];
-                 if (!Hm.isStarted() || !Hm.emitter) continue;
-                 const Um = Hm.emitter;
-                 Um.position && !Um.isEnabled() || (this._activeParticleSystems.push(Hm), Hm.animate())
+             }, (() => function(mm) {
+               var xm;
+               const Qm = {};
+               if (Qm.distinctId = mm.get_distinct_id(), mm.sessionManager) {
+                 const {
+                   sessionId: xm,
+                   windowId: am,
+                   sessionStartTimestamp: Xm,
+                   lastActivityTimestamp: Om
+                 } = mm.sessionManager.checkAndGetSessionAndWindowId(!0);
+                 Qm.sessionId = xm, Qm.windowId = am, rQ(Xm) || (Qm.sessionStartTimestamp = Xm), rQ(Om) || (Qm.lastActivityTimestamp = Om)
+               }
+               if ((null == YQ || null === (xm = YQ.location) || void 0 === xm ? void 0 : xm.href) && (Qm.currentUrl = mm.config.disable_capture_url_hashes ? KX(YQ.location.href) : YQ.location.href), mm.featureFlags) {
+                 const xm = mm.featureFlags.getFlags();
+                 xm && xm.length > 0 && (Qm.activeFeatureFlags = xm)
```

#### 522. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31374-L31420` → after: `L12473-L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12473-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12473-L12533) · [Before (L31374-L31420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31374-L31420)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, mm._shouldRender()) {
-           if (this._renderId++, this.activeCamera = Hm, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), mm.render(Um, dm)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.BUm) return;
-         const Um = this._renderingMeshEvaluationDepth;
- ... (31 more removed lines; see GitHub link above)
+       },
+       Me = {
+         metrics: class {
+           constructor(mm) {
+             this._instance = mm, this._logger = En("[metrics]"), this._disposed = !1
+           }
+           initialize() {
+             this.onConfigChange()
+           }
+           onConfigChange() {
+             var mm;
+             if (this._disposed) return;
+             const xm = !!(null === (mm = this._instance.config.metrics) || void 0 === mm ? void 0 : mm.network);
+             xm && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (mm => {
+               let xm = !0;
+               const Qm = () => xm ? (mm => {
+ ... (45 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31422` → after: `L12535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12535) · [Before (L31422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31422)

```diff
-             dm.g.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             return this._core.flush().catch((mm => this._logger.error("PostHog metrics flush failed:", mm)))
```

#### 524. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31424-L31426` → after: `L12537-L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12537-L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12537-L12539) · [Before (L31424-L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31424-L31426)

```diff
-           this._engine.currentRenderPassId = mm?.renderPassId ?? 0, this.activeCamera = mm, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let Hm = 0, Um = this._beforeClearStage; Hm < Um.length; Hm++) {
-             Um[Hm].action()
+           reset() {
+             var mm;
+             null === (mm = this._core) || void 0 === mm || mm.reset()
```

#### 525. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31428-L31430` → after: `L12541-L12543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12541-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12541-L12543) · [Before (L31428-L31430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31428-L31430)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let Hm = 0, Um = this._gatherRenderTargetsStage; Hm < Um.length; Hm++) {
-             Um[Hm].action(this._renderTargets)
+           dispose() {
+             var mm, xm;
+             this._disposed = !0, null === (mm = this._stopNetworkMetrics) || void 0 === mm || mm.call(this), this._stopNetworkMetrics = void 0, null === (xm = this._core) || void 0 === xm || xm.reset()
```

#### 526. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31432-L31436` → after: `L12545-L12558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12545-L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12545-L12558) · [Before (L31432-L31436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31432-L31436)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let Hm = 0; Hm < this.activeCameras.length; Hm++) this._processSubCameras(this.activeCameras[Hm], Hm > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           _createHost() {
+             const mm = this._instance,
+               xm = this;
+             return {
+               get isDisabled() {
+                 return !1
+               },
+               get optedOut() {
+                 return !mm.is_capturing()
+               },
+               _sendMetricsBatch: mm => xm._sendMetricsBatch(mm),
+               getLibraryId: () => Om.LIB_NAME,
+               getLibraryVersion: () => Om.LIB_VERSION
+             }
```

#### 527. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31438-L31446` → after: `L12560-L12604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12560-L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12560-L12604) · [Before (L31438-L31446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31438-L31446)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let Um = 0, dm = this._afterRenderStage; Um < dm.length; Um++) {
-           dm[Um].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let mm = 0; mm < this._toBeDisposed.length; mm++) {
-             const Hm = this._toBeDisposed[mm];
-             Hm && Hm.dispose()
+           _sendMetricsBatch(mm, xm) {
+             return new Promise((Qm => {
+               let am = !1;
+               const Xm = mm => {
+                   am || (am = !0, clearTimeout(Om), Qm(mm))
+                 },
+                 Om = setTimeout((() => Xm({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(PX(PX({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: mm,
+                 compression: "best-available",
+                 batchKey: "metrics"
+ ... (29 more added lines; see GitHub link above)
```

#### 528. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31473-L31488` → after: `L12607-L12765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12607-L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12607-L12765) · [Before (L31473-L31488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31473-L31488)

```diff
-         this.detachControl();
-         const Hm = this._engine.getInputElement?.();
-         if (Hm)
-           for (let Am = 0; Am < this.cameras.length; Am++) this.cameras[Am].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (mm => mm.dispose(!0))), this._disp … [truncated]
-         const Um = this.cameras;
-         this._disposeList(Um), this._disposeList(this.particleSystems), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo &&  … [truncated]
-         let dm = this._engine.scenes.indexOf(this);
-         if (dm > -1 && this._engine.scenes.splice(dm, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, lm.f)(), pm.e._LastCreatedScene === this) {
-           pm.e._LastCreatedScene = null;
-           let mm = pm.e.Instances.length - 1;
-           for (; mm >= 0;) {
-             const Hm = pm.e.Instances[mm];
-             if (Hm.scenes.length > 0) {
-               pm.e._LastCreatedScene = Hm.scenes[this._engine.scenes.length - 1];
-               break
+       },
+       ie = {
+         webMCP: class {
+           constructor(mm) {
+             this._instance = mm, this._isPatched = !1
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           startIfEnabled() {
+             if (!this._instance.config.capture_webmcp || this._isPatched) return;
+             const mm = null == mQ ? void 0 : mQ.modelContext;
+             if (!mm || !JQ(mm.registerTool)) return;
+             const xm = Ae.get(mm);
+             if (xm) return xm.instances.add(this._instance), void(this._isPatched = !0);
+             const Qm = {
+ ... (143 more added lines; see GitHub link above)
```

#### 529. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31493-L31852` → after: `L12769-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12769-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12769-L12783) · [Before (L31493-L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L31493-L31852)

```diff
-         dm = this._engine._virtualScenes.indexOf(this), dm > -1 && this._engine._virtualScenes.splice(dm, 1), this._engine.wipeCaches(!0), this.AUm.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
-       }
-       _disposeList(mm, Hm) {
-         const Um = mm.slice(0);
-         Hm = Hm ?? (mm => mm.dispose());
-         for (const dm of Um) Hm(dm);
-         mm.length = 0
-       }
-       get BUm() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let mm = 0; mm < this.meshes.length; mm++) {
-           const Hm = this.meshes[mm].geometry;
-           Hm && Hm.clearCachedData()
-         }
- ... (344 more removed lines; see GitHub link above)
+       };
+     qK.__defaultExtensionClasses = PX({}, PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX({}, se), Ge), fe), he), Ue), Ne), Ie), we), Ee), Be), pe), le), Me), ie));
+     const We = function() {
+       Om.SDK_DIST_CHANNEL = "npm";
+       const mm = SK[pK] = new qK;
+       return function() {
+         function mm() {
+           mm.done || (mm.done = !0, Bc = !1, pn(SK, (function(mm) {
+             mm._dom_loaded()
+           })))
+         }(null == mQ ? void 0 : mQ.addEventListener) ? "complete" === mQ.readyState ? mm() : Rn(mQ, "DOMContentLoaded", mm, {
+           capture: !1
+         }): Cx && In.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), mm
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L4)

```diff
-   44631: (mm, Hm, Um) => {
+   43426: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L6)

```diff
-       default: () => eU
+       playDocsSound: () => Ym
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L281` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L8-L36) · [Before (L8-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L8-L281)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm);
-     const Dm = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Bm = 3e3;
- 
-     function Pm(mm) {
-       return mm.down && mm.inPlay && !mm.bound
-     }
- 
-     function Lm(mm, Hm) {
-       let Um = 0,
-         dm = mm.length;
-       for (; Um < dm;) {
-         const xm = Um + dm >> 1;
-         mm[xm].atMs <= Hm ? Um = xm + 1 : dm = xm
- ... (258 more removed lines; see GitHub link above)
+     var am = Qm(8598),
+       Xm = Qm(14117),
+       Om = Qm(1485),
+       nm = Qm(14109);
+     const gm = new Map;
+ 
+     function Ym(mm, xm, Qm, Ym, cm) {
+       let Km, ym = 0;
+       if (xm) Km = new am.Howl({
+         src: [`${Om.clientSideServerUrls.staticUrl}/sounds/music/${mm}.mp3`],
+         html5: !0,
+         volume: Qm
+       });
+       else {
+         const xm = (0, Xm.s)(mm);
+         ym = xm.ms / 1e3, Km = gm.get(mm), Km || (Km = new am.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L283-L284` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L38-L39) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L283-L284)

```diff
-         onPointerUp: mm => {
-           null !== tm.current && (Hm.seekToPosition(Tm(mm.clientX).positionMs), tm.current = null)
+         Dm = () => {
+           cm.onPlay(Fm())
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L286-L287` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L41-L42) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           tm.current = null, Xm(null)
+         um = () => {
+           Vm(!1)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L289-L290` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L44-L45) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           Xm(null)
+         Pm = (xm, Qm) => {
+           console.error(`Could not play docs sound ${mm}`, Qm), Vm(!0)
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L573-L577` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L48) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L573-L577)

```diff
-           const Um = xm[mm];
-           void 0 !== Um && (dm.push({
-             startMs: Um.sinceMs,
-             endMs: Math.min(Hm, Um.sinceMs + 6e4)
-           }), delete xm[mm])
+           xm || gm.get(mm) !== Km || (gm.delete(mm), Km.unload()), Pm(Qm, am)
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L579-L1154` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L50-L52) · [Before (L579-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L579-L1154)

```diff
-       let Dm = 0;
-       const Bm = mm => {
-         for (; Dm < Um.length && Um[Dm].startMs <= mm; Dm++) Am("mouse", Um[Dm].startMs), Am("touch", Um[Dm].startMs)
-       };
-       for (const Pm of mm) {
-         const mm = Hm.toEpoch(Pm.timestamp);
-         Bm(mm);
-         for (const Hm of ["mouse", "touch"]) void 0 !== xm[Hm] && mm - xm[Hm].sinceMs > 6e4 && Am(Hm, mm);
-         if (mH(Pm)) Am("touch", mm);
-         else {
-           const Hm = im(Pm),
-             Um = null === Hm ? void 0 : xm[Hm.kind];
-           1 === (null === Hm || void 0 === Hm ? void 0 : Hm.change) && void 0 === Um ? xm[Hm.kind] = {
-             count: 1,
-             sinceMs: mm
-           } : null !== Hm && void 0 !== Um && (Um.count += Hm.change, 0 === Um.count && Am(Hm.kind, mm))
- ... (560 more removed lines; see GitHub link above)
+       return Km.on("play", Dm, em), Km.once("end", um, em), Km.once("loaderror", tm), Km.once("playerror", Pm, em), {
+         pause: () => {
+           Km.pause(em)
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1156-L1435` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L54-L55) · [Before (L1156-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L1156-L1435)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
-       uH = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       TH = "(min-width: 0px)",
-       eH = "(not (min-width: 0px))",
-       SH = /@media\b[^{;]*/gi,
- ... (264 more removed lines; see GitHub link above)
+         resume: () => {
+           Km.play(em)
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1437-L2253` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L57-L60) · [Before (L1437-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L1437-L2253)

```diff
-         Am = mm => xm(mm) * 2 ** 24 + 65536 * xm(mm + 1) + 256 * xm(mm + 2) + xm(mm + 3);
-       let Dm = 0,
-         Bm = !1,
-         Pm = !1,
-         Lm = 0;
-       for (; Dm + 8 <= Um;) {
-         const mm = String.fromCharCode(xm(Dm + 4), xm(Dm + 5), xm(Dm + 6), xm(Dm + 7));
-         let Hm = Am(Dm);
-         if (1 === Hm) {
-           if (Dm + 16 > Um) break;
-           Hm = Am(Dm + 8) * 2 ** 32 + Am(Dm + 12)
-         } else 0 === Hm && (Hm = Um - Dm);
-         if (Hm < 8 || Dm + Hm > Um) break;
-         Dm += Hm, "moov" === mm ? Bm = !0 : "moof" === mm ? Pm = !0 : "mdat" === mm && Pm ? (Pm = !1, Lm = Dm) : !Pm && Lm > 0 && (Lm = Dm)
-       }
-       return Bm && Lm > 0 ? Lm : null
- ... (801 more removed lines; see GitHub link above)
+         seek: mm => {
+           const xm = Fm(),
+             Qm = Math.max(mm, 0);
+           Km.seek(xm > 0 ? Math.min(Qm, xm) : Qm, em)
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L2255-L2395` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L62-L64) · [Before (L2255-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L2255-L2395)

```diff
-         children: [(0, lm.jsxs)("div", {
-           ref: Pm,
-           className: "brv-viewport",
-           "data-click-sound": "on",
-           onClick: () => {
-             null === am || void 0 === am || am.togglePlay()
-           },
-           children: [null !== Rm && null !== Rm.notice && (0, lm.jsx)("div", {
-             className: "brv-overlay",
-             children: Dm[Rm.notice]
-           }), null !== am && sm && Qm && (0, lm.jsx)(pU, {
-             controller: am,
-             labels: Dm
-           })]
-         }), null !== am && null !== Rm && (0, lm.jsxs)(lm.Fragment, {
-           children: [(0, lm.jsx)(Km, {
- ... (125 more removed lines; see GitHub link above)
+         gJ: () => {
+           const mm = Km.seek(em);
+           return "number" === typeof mm ? Math.max(0, mm) : 0
```

#### 12. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L2397-L2434` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L66-L71) · [Before (L2397-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/339.js#L2397-L2434)

```diff
-         telemetryUrls: {
-           load: async mm => (await XU.c.getReplaySegmentUrls(xm, Hm, Um, [], mm)).telemetrySegments,
-           maxSequences: nm.k
-         }
-       })), [Hm, Um]);
-       return (0, dm.useEffect)((() => {
-         let mm = !1;
-         return Pm({
-           status: "loading"
-         }), (0, Zm.z)({
-           getReplay: () => XU.c.getReplay(xm, Hm, Um),
-           loadDomEvents: Zm.x,
-           onPreparing: () => {
-             Pm({
-               status: "preparing"
-             })
- ... (22 more removed lines; see GitHub link above)
+         getDuration: Fm,
+         setVolume: mm => {
+           (0, nm.f)(Km, mm, em)
+         },
+         stop: () => {
+           bm || (Km.stop(em), Vm(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (572 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5)

```diff
-   44638: (mm, Hm, Um) => {
+   44033: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7-L10` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6-L8) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7-L10)

```diff
-       d: () => ZD,
-       h: () => CD,
-       i: () => nD,
-       m: () => FP
+       c: () => gm,
+       f: () => cm,
+       j: () => Ym
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L12-L67` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L10-L16) · [Before (L12-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L12-L67)

```diff
-     var dm, xm = Object.defineProperty,
-       Am = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? xm(mm, Hm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Um
-       }) : mm[Hm] = Um)(mm, "symbol" !== typeof Hm ? Hm + "" : Hm, Um),
-       Dm = Object.defineProperty,
-       Bm = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? Dm(mm, Hm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Um
-       }) : mm[Hm] = Um)(mm, "symbol" !== typeof Hm ? Hm + "" : Hm, Um),
-       Pm = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Pm || {});
-     const Lm = {
- ... (40 more removed lines; see GitHub link above)
+     var am = Qm(43830),
+       Xm = Qm(43756),
+       Om = Qm(43982),
+       nm = Qm(43863);
+     class gm {
+       get Pxm() {
+         return this._isDisposed
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L69-L157` → after: `L18-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L18-L55) · [Before (L69-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L69-L157)

```diff
-     }
-     const km = {};
- 
-     function Rm(mm, Hm, Um) {
-       var dm, xm;
-       const Am = null == (dm = km[mm]) ? void 0 : dm[Um];
-       if (Am) return Am.call(Hm);
-       const Dm = am(mm),
-         Bm = null == (xm = Object.getOwnPropertyDescriptor(Dm, Um)) ? void 0 : xm.get;
-       return Bm ? ((km[mm] || (km[mm] = {}))[Um] = Bm, Bm.call(Hm)) : Hm[Um]
-     }
-     const lm = {};
- 
-     function Im(mm, Hm, Um) {
-       const dm = `${mm}.${String(Um)}`;
-       if (lm[dm]) return lm[dm].bind(Hm);
- ... (73 more removed lines; see GitHub link above)
+       constructor(mm, xm, Qm) {
+         let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           gm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Ym = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           cm = arguments.length > 7 ? arguments[7] : void 0,
+           Km = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, nm.e)(), mm && mm.Vxm ? this._engine = mm.Vxm().mD() : this._engine = mm, this._updatable = Qm, this._instanced = gm, this._divisor = cm || 1, this._label = Km, xm instanceof am.d ? (this._data = null, this._buffer = x … [truncated]
+       }
+       createVertexBuffer(mm, xm, Qm, am, Xm) {
+         let Om = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           nm = arguments.length > 6 ? arguments[6] : void 0;
+         const gm = Om ? xm : xm * Float32Array.BYTES_PER_ELEMENT,
+           cm = am ? Om ? am : am * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new Ym(this._engine, this, mm, this._updatable, !0, cm, void 0 === Xm ? this._instanced : Xm, gm, Qm, void 0, void 0, !0, this._divisor || nm)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L160-L184` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L58-L59) · [Before (L160-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L160-L184)

```diff
-     };
- 
-     function pm(mm) {
-       return mm.nodeType === mm.ELEMENT_NODE
-     }
- 
-     function Mm(mm) {
-       const Hm = mm && "host" in mm && "mode" in mm && sm.host(mm) || null;
-       return Boolean(Hm && "shadowRoot" in Hm && sm.shadowRoot(Hm) === mm)
-     }
- 
-     function Km(mm) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(mm)
-     }
- 
-     function Qm(mm) {
- ... (9 more removed lines; see GitHub link above)
+       update(mm) {
+         this.create(mm)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L186-L214` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L61-L69) · [Before (L186-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L186-L214)

```diff
-       var Hm
-     }
- 
-     function qm(mm, Hm) {
-       if (function(mm) {
-           return "styleSheet" in mm
-         }(mm)) {
-         let Hm;
-         try {
-           Hm = Qm(mm.styleSheet) || function(mm) {
-             const {
-               cssText: Hm
-             } = mm;
-             if (Hm.split('"').length < 3) return Hm;
-             const Um = ["@import", `url(${JSON.stringify(mm.href)})`];
-             return "" === mm.layerName ? Um.push("layer") : mm.layerName && Um.push(`layer(${mm.layerName})`), mm.supportsText && Um.push(`supports(${mm.supportsText})`), mm.media.length && Um.push(mm.media.mediaText), Um.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       updateDirectly(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, mm, am ? xm : xm * Float32Array.BYTES_PER_ELEMENT, Qm ? Qm * this.byteStride : void 0), this._data = 0 === xm && void 0 === Qm ? mm : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L218-L219` → after: `L73-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L73-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L73-L119) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L218-L219)

```diff
-       constructor() {
-         Bm(this, "idNodeMap", new Map), Bm(this, "nodeMetaMap", new WeakMap)
+       get Pxm() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(mm) {
+         const xm = 0 != mm;
+         this._instanceDivisor = mm, xm !== this._instanced && (this._instanced = xm, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const mm = this.getData();
+         return mm ? Array.isArray(mm) ? mm.length / (this.byteStride / 4) - this.byteOffset / 4 : (mm.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(mm, xm, Qm, am, Xm, nm, ym, em, Fm, bm) {
+         let Vm, Dm = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L221-L224` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L121-L122) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L221-L224)

```diff
-       getId(mm) {
-         var Hm;
-         if (!mm) return -1;
-         return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
+       _computeHashCode() {
+         this.hashCode = (Ym._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L226-L227` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L124-L125) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L226-L227)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L229-L230` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L127-L128) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       getKind() {
+         return this._kind
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L232-L233` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L130-L131) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L232-L233)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L235-L237` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L133-L134) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L235-L237)

```diff
-       removeNodeFromMap(mm) {
-         const Hm = this.getId(mm);
-         this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       getData() {
+         return this._buffer.getData()
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L239-L240` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L136-L138) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L239-L240)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       getFloatData(mm, xm) {
+         const Qm = this.getData();
+         return Qm ? (0, Om.o)(Qm, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, mm, xm) : null
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L242-L243` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L140-L141) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L242-L243)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L245-L247` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L143-L144) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L245-L247)

```diff
-       add(mm, Hm) {
-         const Um = Hm.id;
-         this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L249-L255` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L146-L147) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L249-L255)

```diff
-       replace(mm, Hm) {
-         const Um = this.getNode(mm);
-         if (Um) {
-           const mm = this.nodeMetaMap.get(Um);
-           mm && this.nodeMetaMap.set(Hm, mm)
-         }
-         this.idNodeMap.set(mm, Hm)
+       getStrideSize() {
+         return this.byteStride / (0, Om.q)(this.type)
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L257-L258` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L149-L150) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       rxm() {
+         return this.byteOffset / (0, Om.q)(this.type)
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L260-L276` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L152-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L152-L179) · [Before (L260-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L260-L276)

```diff
-     }
- 
-     function Xm() {
-       return new cm
-     }
- 
-     function tm(mm) {
-       let {
-         element: Hm,
-         maskInputOptions: Um,
-         tagName: dm,
-         type: xm,
-         value: Am,
-         maskInputFn: Dm
-       } = mm, Bm = Am || "";
-       const Pm = xm && jm(xm);
- ... (1 more removed lines; see GitHub link above)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Om.q)(this.type) : this._size
+       }
+       getIsInstanced() {
+         return this._instanced
+       }
+       getInstanceDivisor() {
+         return this._instanceDivisor
+       }
+       create(mm) {
+         this._buffer.create(mm), this._alignBuffer()
+       }
+       update(mm) {
+         this._buffer.update(mm), this._alignBuffer()
+       }
+       updateDirectly(mm, xm) {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L280` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L183-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L183-L204) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L280)

```diff
-       return mm.toLowerCase()
+       switch (mm) {
+         case Ym.UVKind:
+         case Ym.UV2Kind:
+         case Ym.UV3Kind:
+         case Ym.UV4Kind:
+         case Ym.UV5Kind:
+         case Ym.UV6Kind:
+           return 2;
+         case Ym.NormalKind:
+         case Ym.PositionKind:
+           return 3;
+         case Ym.ColorKind:
+         case Ym.ColorInstanceKind:
+         case Ym.MatricesIndicesKind:
+         case Ym.MatricesIndicesExtraKind:
+         case Ym.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L285-L286` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L208) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L285-L286)

```diff
-       const Hm = mm.type;
-       return mm.hasAttribute("data-rr-is-password") ? "password" : Hm ? jm(Hm) : null
+       return mm instanceof Int8Array ? Ym.BYTE : mm instanceof Uint8Array ? Ym.UNSIGNED_BYTE : mm instanceof Int16Array ? Ym.SHORT : mm instanceof Uint16Array ? Ym.UNSIGNED_SHORT : mm instanceof Int32Array ? Ym.INT : mm instanceof Uint32Array ? Ym.UNSIGNED_INT : Ym.FLOAT
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L289-L294` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L224-L251) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L289-L294)

```diff
-     function nm(mm, Hm) {
-       let Um;
-       try {
-         Um = new URL(mm, Hm ?? window.location.href)
-       } catch (xm) {
-         return null
+     function Om(mm, xm, Qm, am) {
+       switch (xm) {
+         case 5120: {
+           let xm = mm.getInt8(Qm);
+           return am && (xm = Math.max(xm / 127, -1)), xm
+         }
+         case 5121: {
+           let xm = mm.getUint8(Qm);
+           return am && (xm /= 255), xm
+         }
+         case 5122: {
+           let xm = mm.getInt16(Qm, !0);
+           return am && (xm = Math.max(xm / 32767, -1)), xm
+         }
+         case 5123: {
+           let xm = mm.getUint16(Qm, !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L304-L319` → after: `L255-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L255-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L255-L283) · [Before (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L304-L319)

```diff
-     function Tm(mm, Hm) {
-       return (mm || "").replace(om, ((mm, Um, dm, xm, Am, Dm) => {
-         const Bm = dm || Am || Dm,
-           Pm = Um || xm || "";
-         if (!Bm) return mm;
-         if (zm.test(Bm) || Jm.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
-         if (um.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
-         if ("/" === Bm[0]) return `url(${Pm}${function(mm){let Hm="";return Hm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],Hm=Hm.split("?")[0],Hm}(Hm)+Bm}${Pm})`;
-         const Lm = Bm.split("#")[0],
-           Fm = Bm.substring(Lm.length),
-           hm = Hm.split("#")[0].split("/"),
-           bm = Lm.split("/");
-         hm.pop();
-         for (const Hm of bm) "." !== Hm && (".." === Hm ? hm.pop() : hm.push(Hm));
-         return `url(${Pm}${hm.join("/")}${Fm}${Pm})`
-       }))
+     function nm(mm, xm, Qm, am, Om) {
+       switch (xm) {
+         case 5120:
+           am && (Om = Math.round(127 * Om)), mm.setInt8(Qm, Om);
+           break;
+         case 5121:
+           am && (Om = Math.round(255 * Om)), mm.setUint8(Qm, Om);
+           break;
+         case 5122:
+           am && (Om = Math.round(32767 * Om)), mm.setInt16(Qm, Om, !0);
+           break;
+         case 5123:
+           am && (Om = Math.round(65535 * Om)), mm.setUint16(Qm, Om, !0);
+           break;
+         case 5131:
+           mm.setUint16(Qm, (0, Xm.h)(Om), !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L326` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L287-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L287-L301) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L326)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? mm.replace(rm, "") : mm.replace(Sm, "$1")
+       switch (mm) {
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
+           throw new Error(`Invalid type '${mm}'`)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L329-L375` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L304-L314) · [Before (L329-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L329-L375)

```diff
-     function ym(mm, Hm) {
-       return function(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const dm = Array.from(Hm.childNodes),
-           xm = [];
-         let Am = 0;
-         if (dm.length > 1 && mm && "string" === typeof mm) {
-           let Hm = gm(mm, Um);
-           const Dm = Hm.length / mm.length;
-           for (let Bm = 1; Bm < dm.length; Bm++)
-             if (dm[Bm].textContent && "string" === typeof dm[Bm].textContent) {
-               const Pm = gm(dm[Bm].textContent, Um),
-                 Lm = 100;
-               let Fm = 3;
-               for (; Fm < Pm.length && (Pm[Fm].match(/[a-zA-Z0-9]/) || -1 !== Pm.indexOf(Pm.substring(0, Fm), 1)); Fm++);
-               for (; Fm < Pm.length; Fm++) {
- ... (31 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm, am, Xm, Ym, cm, Km) {
+       const ym = new Array(am),
+         em = new Array(am);
+       if (mm instanceof Array) {
+         let Xm = xm / 4;
+         const Om = Qm / 4;
+         for (let xm = 0; xm < Ym; xm += am) {
+           for (let xm = 0; xm < am; xm++) ym[xm] = em[xm] = mm[Xm + xm];
+           Km(em, xm);
+           for (let xm = 0; xm < am; xm++) ym[xm] !== em[xm] && (mm[Xm + xm] = em[xm]);
+           Xm += Om
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L377-L404` → after: `L316-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L316-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L316-L325) · [Before (L377-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L377-L404)

```diff
-         return xm.push(mm), xm
-       }(mm, Hm).join("/* rr_split */")
-     }
-     let Em = 1;
-     const Vm = new RegExp("[^a-z0-9-_:]");
- 
-     function Wm() {
-       return Em++
-     }
-     let Om, fm;
-     const Gm = /^[^ \t\n\r\u000c]+/,
-       wm = /^[, \t\n\r\u000c]+/;
-     const Ym = new WeakMap;
- 
-     function im(mm, Hm) {
-       return Hm && "" !== Hm.trim() ? HH(mm, Hm) : Hm
- ... (12 more removed lines; see GitHub link above)
+       } else {
+         const Fm = ArrayBuffer.isView(mm) ? new DataView(mm.buffer, mm.byteOffset, mm.byteLength) : new DataView(mm),
+           bm = gm(Xm);
+         for (let mm = 0; mm < Ym; mm += am) {
+           for (let mm = 0, Qm = xm; mm < am; mm++, Qm += bm) ym[mm] = em[mm] = Om(Fm, Xm, Qm, cm);
+           Km(em, mm);
+           for (let mm = 0, Qm = xm; mm < am; mm++, Qm += bm) ym[mm] !== em[mm] && nm(Fm, Xm, Qm, cm, em[mm]);
+           xm += Qm
+         }
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L407-L415` → after: `L328-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L328-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L328-L340) · [Before (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L407-L415)

```diff
-     function UH(mm, Hm, Um, dm) {
-       return dm ? "src" === Um || "href" === Um && ("use" !== Hm || "#" !== dm[0]) || "xlink:href" === Um && "#" !== dm[0] || "background" === Um && ["table", "td", "th"].includes(Hm) ? im(mm, dm) : "srcset" === Um ? function(mm, Hm) {
-         if ("" === Hm.trim()) return Hm;
-         let Um = 0;
- 
-         function dm(mm) {
-           let dm;
-           const xm = mm.exec(Hm.substring(Um));
-           return xm ? (dm = xm[0], Um += dm.length, dm) : ""
+     function cm(mm, xm, Qm, Xm, Om, nm, cm, Km) {
+       const ym = xm * gm(Qm),
+         em = cm * xm;
+       if (5126 !== Qm || Om !== ym) {
+         const am = new Float32Array(em);
+         return Ym(mm, Xm, Om, xm, Qm, em, nm, ((mm, Qm) => {
+           for (let Xm = 0; Xm < xm; Xm++) am[Qm + Xm] = mm[Xm]
+         })), am
+       }
+       if (!(mm instanceof Array || mm instanceof Float32Array) || 0 !== Xm || mm.length !== em) {
+         if (mm instanceof Array) {
+           const xm = Xm / 4;
+           return mm.slice(xm, xm + em)
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L417-L441` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L342-L344) · [Before (L417-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L417-L441)

```diff
-         const xm = [];
-         for (; dm(wm), !(Um >= Hm.length);) {
-           let Am = dm(Gm);
-           if ("," === Am.slice(-1)) Am = im(mm, Am.substring(0, Am.length - 1)), xm.push(Am);
-           else {
-             let dm = "";
-             Am = im(mm, Am);
-             let Dm = !1;
-             for (;;) {
-               const mm = Hm.charAt(Um);
-               if ("" === mm) {
-                 xm.push((Am + dm).trim());
-                 break
-               }
-               if (Dm) ")" === mm && (Dm = !1);
-               else {
- ... (9 more removed lines; see GitHub link above)
+         if (ArrayBuffer.isView(mm)) {
+           const xm = mm.byteOffset + Xm;
+           return 0 !== (3 & xm) && (am.c.Warn("Float array must be aligned to 4-bytes border"), Km = !0), Km ? new Float32Array(mm.buffer.slice(xm, xm + em * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(mm.buffer, xm, em)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L443-L456` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L346) · [Before (L443-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L443-L456)

```diff
-         return xm.join(", ")
-       }(mm, dm) : "style" === Um ? Tm(dm, HH(mm)) : "object" === Hm && "data" === Um ? im(mm, dm) : dm : dm
-     }
- 
-     function dH(mm, Hm, Um) {
-       return ["video", "audio"].includes(mm) && "autoplay" === jm(Hm)
-     }
- 
-     function xH(mm, Hm, Um) {
-       if (!mm) return !1;
-       if (mm.nodeType !== mm.ELEMENT_NODE) return !!Um && xH(sm.parentNode(mm), Hm, Um);
-       for (let dm = mm.classList.length; dm--;) {
-         const Um = mm.classList[dm];
-         if (Hm.test(Um)) return !0
+         return new Float32Array(mm, Xm, em)
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L458` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L348) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L458)

```diff
-       return !!Um && xH(sm.parentNode(mm), Hm, Um)
+       return Km ? mm.slice() : mm
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L461-L467` → after: `L351-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L351-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L351-L387) · [Before (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L461-L467)

```diff
-     function AH(mm, Hm, Um, dm) {
-       let xm;
-       if (pm(mm)) {
-         if (xm = mm, !sm.childNodes(xm).length) return !1
-       } else {
-         if (null === sm.parentElement(mm)) return !1;
-         xm = sm.parentElement(mm)
+     function Km(mm, xm, Qm, Xm, Om, nm, cm) {
+       const Km = gm(Qm),
+         ym = function(mm) {
+           switch (mm) {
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
+ ... (21 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L469-L694` → after: `L389-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L389-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L389-L400) · [Before (L469-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L469-L694)

```diff
-       try {
-         if ("string" === typeof Hm) {
-           if (dm) {
-             if (xm.closest(`.${Hm}`)) return !0
-           } else if (xm.classList.contains(Hm)) return !0
-         } else if (xH(xm, Hm, dm)) return !0;
-         if (Um)
-           if (dm) {
-             if (xm.closest(Um)) return !0
-           } else if (xm.matches(Um)) return !0
-       } catch (Am) {}
-       return !1
-     }
- 
-     function DH(mm, Hm) {
-       const {
- ... (210 more removed lines; see GitHub link above)
+       let Fm, bm = Xm;
+       ArrayBuffer.isView(mm) ? (Fm = mm.buffer, bm += mm.byteOffset) : Fm = mm;
+       if (bm + (nm - 1) * Om + xm * Km > Fm.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const Vm = xm * Km;
+       if (Om < Vm) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (Om !== Vm) {
+         const mm = new ym(em),
+           Qm = new Uint8Array(Fm, bm),
+           am = new Uint8Array(mm.buffer),
+           Xm = xm * Km;
+         for (let xm = 0, gm = 0, Ym = 0; xm < nm; xm++, gm += Om, Ym += Xm) am.set(Qm.subarray(gm, gm + Xm), Ym);
+         return mm
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L698-L699` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L405-L423) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L698-L699)

```diff
-     function BH(mm) {
-       return void 0 === mm || null === mm ? "" : mm.toLowerCase()
+     function ym(mm, xm, Qm, Xm, Om, nm, cm, Km) {
+       const ym = xm * gm(Qm),
+         em = cm * xm;
+       if (Km.length !== em) throw new Error("Output length is not valid");
+       if (5126 === Qm && Om === ym)
+         if (mm instanceof Array) {
+           const xm = Xm / 4;
+           Km.set(mm, xm)
+         } else if (ArrayBuffer.isView(mm)) {
+         const xm = mm.byteOffset + Xm;
+         if (0 !== (3 & xm)) return am.c.Warn("Float array must be aligned to 4-bytes border"), void Km.set(new Float32Array(mm.buffer.slice(xm, xm + em * Float32Array.BYTES_PER_ELEMENT)));
+         const Qm = new Float32Array(mm.buffer, xm, em);
+         Km.set(Qm)
+       } else {
+         const xm = new Float32Array(mm, Xm, em);
+         Km.set(xm)
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L703-L715` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L427-L430) · [Before (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L703-L715)

```diff
-       return !0 === mm || "all" === mm ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === mm,
-         headMetaDescKeywords: "all" === mm,
-         headTitleMutations: "all" === mm
-       } : mm || {}
+       const xm = mm.buffer;
+       if (xm instanceof ArrayBuffer) return mm;
+       const Qm = new ArrayBuffer(mm.byteLength);
+       return new Uint8Array(Qm).set(new Uint8Array(xm, mm.byteOffset, mm.byteLength)), Qm
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L717-L839` → after: `L432-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L432-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L432-L442) · [Before (L717-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L717-L839)

```diff
- 
-     function LH(mm, Hm) {
-       const {
-         doc: Um,
-         mirror: dm,
-         blockClass: xm,
-         blockSelector: Am,
-         maskTextClass: Dm,
-         maskTextSelector: Bm,
-         skipChild: Lm = !1,
-         inlineStylesheet: Fm = !0,
-         maskInputOptions: hm = {},
-         maskTextFn: bm,
-         maskInputFn: am,
-         slimDOMOptions: km,
-         dataURLOptions: Rm = {},
- ... (107 more removed lines; see GitHub link above)
+   },
+   43830: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am
+     });
+     class am {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = am._Counter++
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L937-L957` → after: `L445-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L445-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L445-L493) · [Before (L937-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L937-L957)

```diff
-     const FH = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       hH = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(mm) {
-             mm.params.match(FH) && (mm.params = mm.params.replace(FH, "$1-$2"))
-           }
-         })
-       },
-       bH = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const mm = [];
-           return {
-             Rule: function(Hm) {
- ... (5 more removed lines; see GitHub link above)
+     am._Counter = 0
+   },
+   44111: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Vm
+     });
+     var am = Qm(43914),
+       Xm = Qm(43921),
+       Om = Qm(44014),
+       nm = Qm(43736),
+       gm = Qm(43874),
+       Ym = Qm(44117),
+       cm = Qm(43756),
+       Km = Qm(43785),
+       ym = Qm(44124),
+       em = Qm(44087),
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L959-L1070` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L495-L496) · [Before (L959-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L959-L1070)

```diff
-       };
- 
-     function aH(mm) {
-       return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
-     }
- 
-     function kH(mm) {
-       if (mm.__esModule) return mm;
-       var Hm = mm.default;
-       if ("function" == typeof Hm) {
-         var Um = function mm() {
-           return this instanceof mm ? Reflect.construct(Hm, arguments, this.constructor) : Hm.apply(this, arguments)
-         };
-         Um.prototype = Hm.prototype
-       } else Um = {};
-       return Object.defineProperty(Um, "__esModule", {
- ... (96 more removed lines; see GitHub link above)
+         set position(mm) {
+           this._position = mm
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1072-L1074` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L498-L499) · [Before (L1072-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1072-L1074)

```diff
-         toString() {
-           let mm = this.showSourceCode();
-           return mm && (mm = "\n\n" + mm + "\n"), this.name + ": " + this.message + mm
+         set upVector(mm) {
+           this._upVector = mm
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1076-L1104` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L501-L502) · [Before (L1076-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1076-L1104)

```diff
-       }
-       return sH = Um, Um.default = Um, sH
-     }
-     var KH, QH, qH, cH, vH, XH, tH, jH, ZH, CH, nH, oH, zH, JH, uH, TH, eH, SH, rH, gH, yH, EH, VH, WH, OH, fH, GH, wH, YH, iH, mU, HU, UU, dU, xU, AU, DU, BU, PU, LU, FU, hU, bU, aU, kU, RU, lU, IU, NU, sU, pU, MU, KU, QU = {};
- 
-     function qU() {
-       return KH || (KH = 1, QU.isClean = Symbol("isClean"), QU.my = Symbol("my")), QU
-     }
- 
-     function cU() {
-       if (qH) return QH;
-       qH = 1;
-       const mm = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get upVector() {
+           return this._upVector
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1106-L1109` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L504-L506) · [Before (L1106-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1106-L1109)

```diff
-         atrule(mm, Hm) {
-           let Um = "@" + mm.name,
-             dm = mm.params ? this.rawValue(mm, "params") : "";
-           if ("undefined" !== typeof mm.raws.afterName ? Um += mm.raws.afterName : dm && (Um += " "), mm.nodes) this.block(mm, Um + dm);
+         get screenArea() {
+           let xm, Qm;
+           if (this.mode === mm.PERSPECTIVE_CAMERA) this.fovMode === mm.FOVMODE_VERTICAL_FIXED ? (Qm = 2 * this.minZ * Math.tan(this.fov / 2), xm = this.mD().getAspectRatio(this) * Qm) : (xm = 2 * this.minZ * Math.tan(this.fov / 2), Qm = xm / this.mD().getAspectRatio(this));
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1111-L1124` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L508-L510) · [Before (L1111-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1111-L1124)

```diff
-             let xm = (mm.raws.between || "") + (Hm ? ";" : "");
-             this.builder(Um + dm + xm, mm)
-           }
-         }
-         beforeAfter(mm, Hm) {
-           let Um;
-           Um = "decl" === mm.type ? this.raw(mm, null, "beforeDecl") : "comment" === mm.type ? this.raw(mm, null, "beforeComment") : "before" === Hm ? this.raw(mm, null, "beforeRule") : this.raw(mm, null, "beforeClose");
-           let dm = mm.parent,
-             xm = 0;
-           for (; dm && "root" !== dm.type;) xm += 1, dm = dm.parent;
-           if (Um.includes("\n")) {
-             let Hm = this.raw(mm, null, "indent");
-             if (Hm.length)
-               for (let mm = 0; mm < xm; mm++) Um += Hm
+             const mm = this.mD().getRenderWidth() / 2,
+               am = this.mD().getRenderHeight() / 2;
+             xm = (this.orthoRight ?? mm) - (this.orthoLeft ?? -mm), Qm = (this.orthoTop ?? am) - (this.orthoBottom ?? -am)
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1126` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L512) · [Before (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1126)

```diff
-           return Um
+           return xm * Qm
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1128-L1130` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L514-L516) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1128-L1130)

```diff
-         block(mm, Hm) {
-           let Um, dm = this.raw(mm, "between", "beforeOpen");
-           this.builder(Hm + dm + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Um = this.raw(mm, "after")) : Um = this.raw(mm, "after", "emptyBody"), Um && this.builder(Um), this.builder("}", mm, "end")
+         set orthoLeft(mm) {
+           this._orthoLeft = mm;
+           for (const xm of this._rigCameras) xm.orthoLeft = mm
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1132-L1140` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L518-L519) · [Before (L1132-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1132-L1140)

```diff
-         body(mm) {
-           let Hm = mm.nodes.length - 1;
-           for (; Hm > 0 && "comment" === mm.nodes[Hm].type;) Hm -= 1;
-           let Um = this.raw(mm, "semicolon");
-           for (let dm = 0; dm < mm.nodes.length; dm++) {
-             let xm = mm.nodes[dm],
-               Am = this.raw(xm, "before");
-             Am && this.builder(Am), this.stringify(xm, Hm !== dm || Um)
-           }
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1142-L1145` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L521-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L521-L523) · [Before (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1142-L1145)

```diff
-         comment(mm) {
-           let Hm = this.raw(mm, "left", "commentLeft"),
-             Um = this.raw(mm, "right", "commentRight");
-           this.builder("/*" + Hm + mm.text + Um + "*/", mm)
+         set orthoRight(mm) {
+           this._orthoRight = mm;
+           for (const xm of this._rigCameras) xm.orthoRight = mm
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1147-L1150` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L525-L526) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1147-L1150)

```diff
-         decl(mm, Hm) {
-           let Um = this.raw(mm, "between", "colon"),
-             dm = mm.prop + Um + this.rawValue(mm, "value");
-           mm.important && (dm += mm.raws.important || " !important"), Hm && (dm += ";"), this.builder(dm, mm)
+         get orthoRight() {
+           return this._orthoRight
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1152-L1153` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L528-L530) · [Before (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1152-L1153)

```diff
-         document(mm) {
-           this.body(mm)
+         set orthoBottom(mm) {
+           this._orthoBottom = mm;
+           for (const xm of this._rigCameras) xm.orthoBottom = mm
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1155-L1174` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L532-L533) · [Before (L1155-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1155-L1174)

```diff
-         raw(Hm, Um, dm) {
-           let xm;
-           if (dm || (dm = Um), Um && (xm = Hm.raws[Um], "undefined" !== typeof xm)) return xm;
-           let Am = Hm.parent;
-           if ("before" === dm) {
-             if (!Am || "root" === Am.type && Am.first === Hm) return "";
-             if (Am && "document" === Am.type) return ""
-           }
-           if (!Am) return mm[dm];
-           let Dm = Hm.root();
-           if (Dm.rawCache || (Dm.rawCache = {}), "undefined" !== typeof Dm.rawCache[dm]) return Dm.rawCache[dm];
-           if ("before" === dm || "after" === dm) return this.beforeAfter(Hm, dm);
-           {
-             let mm = "raw" + ((Bm = dm)[0].toUpperCase() + Bm.slice(1));
-             this[mm] ? xm = this[mm](Dm, Hm) : Dm.walk((mm => {
-               if (xm = mm.raws[Um], "undefined" !== typeof xm) return !1
- ... (4 more removed lines; see GitHub link above)
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1176-L1180` → after: `L535-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L535-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L535-L537) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1176-L1180)

```diff
-         rawBeforeClose(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return Hm = mm.raws.after, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
-           })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
+         set orthoTop(mm) {
+           this._orthoTop = mm;
+           for (const xm of this._rigCameras) xm.orthoTop = mm
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1182-L1186` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L539-L540) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1182-L1186)

```diff
-         rawBeforeComment(mm, Hm) {
-           let Um;
-           return mm.walkComments((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeDecl") : Um && (Um = Um.replace(/\S/g, "")), Um
+         get orthoTop() {
+           return this._orthoTop
```

#### 50. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1188-L1192` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L542-L544) · [Before (L1188-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1188-L1192)

```diff
-         rawBeforeDecl(mm, Hm) {
-           let Um;
-           return mm.walkDecls((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeRule") : Um && (Um = Um.replace(/\S/g, "")), Um
+         setFocalLength(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(xm / (2 * mm))
```

#### 51. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1198` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L546-L547) · [Before (L1194-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1194-L1198)

```diff
-         rawBeforeOpen(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if ("decl" !== mm.type && (Hm = mm.raws.between, "undefined" !== typeof Hm)) return !1
-           })), Hm
+         get inertia() {
+           return this._baseInertia
```

#### 52. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1200-L1204` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L549-L550) · [Before (L1200-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1200-L1204)

```diff
-         rawBeforeRule(mm) {
-           let Hm;
-           return mm.walk((Um => {
-             if (Um.nodes && (Um.parent !== mm || mm.first !== Um) && "undefined" !== typeof Um.raws.before) return Hm = Um.raws.before, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
-           })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
+         set inertia(mm) {
+           this._baseInertia = mm
```

#### 53. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1206-L1210` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L552-L554) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1206-L1210)

```diff
-         rawColon(mm) {
-           let Hm;
-           return mm.walkDecls((mm => {
-             if ("undefined" !== typeof mm.raws.between) return Hm = mm.raws.between.replace(/[^\s:]/g, ""), !1
-           })), Hm
+         set mode(mm) {
+           this._mode = mm;
+           for (const xm of this._rigCameras) xm.mode = mm
```

#### 54. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1212-L1216` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L556-L557) · [Before (L1212-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1212-L1216)

```diff
-         rawEmptyBody(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && 0 === mm.nodes.length && (Hm = mm.raws.after, "undefined" !== typeof Hm)) return !1
-           })), Hm
+         get mode() {
+           return this._mode
```

#### 55. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1218-L1227` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L559-L560) · [Before (L1218-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1218-L1227)

```diff
-         rawIndent(mm) {
-           if (mm.raws.indent) return mm.raws.indent;
-           let Hm;
-           return mm.walk((Um => {
-             let dm = Um.parent;
-             if (dm && dm !== mm && dm.parent && dm.parent === mm && "undefined" !== typeof Um.raws.before) {
-               let mm = Um.raws.before.split("\n");
-               return Hm = mm[mm.length - 1], Hm = Hm.replace(/\S/g, ""), !1
-             }
-           })), Hm
+         get hasMoved() {
+           return this._hasMoved
```

#### 56. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1229-L1233` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L562-L564) · [Before (L1229-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1229-L1233)

```diff
-         rawSemicolon(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (Hm = mm.raws.semicolon, "undefined" !== typeof Hm)) return !1
-           })), Hm
+         constructor(xm, Qm, Xm) {
+           let Ym = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, Fm.c)(), super(xm, Xm, !1), this.inputs = (0, am.j)(this, hm), this._position = (0, am.j)(this, Um, gm.n.Zero()), this._upVector = ((0, am.j)(this, Nm), (0, am.j)(this, wm, gm.n.Up())), this.oblique = ((0, am.j)(this, Im), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1235-L1238` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L566-L567) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1235-L1238)

```diff
-         rawValue(mm, Hm) {
-           let Um = mm[Hm],
-             dm = mm.raws[Hm];
-           return dm && dm.value === Um ? dm.raw : Um
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 58. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1240-L1241` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L569-L570) · [Before (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1240-L1241)

```diff
-         root(mm) {
-           this.body(mm), mm.raws.after && this.builder(mm.raws.after)
+         hasStateStored() {
+           return !!this._stateStored
```

#### 59. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1243-L1244` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L572-L573) · [Before (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1243-L1244)

```diff
-         rule(mm) {
-           this.block(mm, this.rawValue(mm, "selector")), mm.raws.ownSemicolon && this.builder(mm.raws.ownSemicolon, mm, "end")
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 60. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1246-L1248` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L575-L576) · [Before (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1246-L1248)

```diff
-         stringify(mm, Hm) {
-           if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
-           this[mm.type](mm, Hm)
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 61. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1250-L1280` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L578-L579) · [Before (L1250-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1250-L1280)

```diff
-       }
-       return QH = Hm, Hm.default = Hm, QH
-     }
- 
-     function vU() {
-       if (vH) return cH;
-       vH = 1;
-       let mm = cU();
- 
-       function Hm(Hm, Um) {
-         new mm(Um).stringify(Hm)
-       }
-       return cH = Hm, Hm.default = Hm, cH
-     }
- 
-     function XU() {
- ... (15 more removed lines; see GitHub link above)
+         getClassName() {
+           return "uF"
```

#### 62. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1282-L1298` → after: `L581-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L581-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L581-L584) · [Before (L1282-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1282-L1298)

```diff
-         return Um
-       }
-       class Dm {
-         constructor() {
-           let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[mm] = !1, this[Hm] = !0;
-           for (let mm in Um)
-             if ("nodes" === mm) {
-               this.nodes = [];
-               for (let Hm of Um[mm]) "function" === typeof Hm.clone ? this.append(Hm.clone()) : this.append(Hm)
-             } else this[mm] = Um[mm]
-         }
-         addToError(mm) {
-           if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
-             let Hm = this.source;
-             mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${Hm.input.from}:${Hm.start.line}:${Hm.start.column}$&`)
- ... (1 more removed lines; see GitHub link above)
+         toString(mm) {
+           let xm = "Name: " + this.name;
+           if (xm += ", type: " + this.getClassName(), this.animations)
+             for (let Qm = 0; Qm < this.animations.length; Qm++) xm += ", animation[0]: " + this.animations[Qm].toString(mm);
```

#### 63. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1301-L1302` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L587-L589) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1301-L1302)

```diff
-         after(mm) {
-           return this.parent.insertAfter(this, mm), this
+         applyVerticalCorrection() {
+           const mm = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -mm.x : mm.x
```

#### 64. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1304-L1307` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L591-L592) · [Before (L1304-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1304-L1307)

```diff
-         assign() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let Hm in mm) this[Hm] = mm[Hm];
-           return this
+         get globalPosition() {
+           return this._globalPosition
```

#### 65. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1309-L1310` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L594-L595) · [Before (L1309-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1309-L1310)

```diff
-         before(mm) {
-           return this.parent.insertBefore(this, mm), this
+         getActiveMeshes() {
+           return this._activeMeshes
```

#### 66. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1312-L1313` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L597-L598) · [Before (L1312-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1312-L1313)

```diff
-         cleanRaws(mm) {
-           delete this.raws.before, delete this.raws.after, mm || delete this.raws.between
+         isActiveMesh(mm) {
+           return -1 !== this._activeMeshes.indexOf(mm)
```

#### 67. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1315-L1319` → after: `L600-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L600-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L600-L605) · [Before (L1315-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1315-L1319)

```diff
-         clone() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Hm = Am(this);
-           for (let Um in mm) Hm[Um] = mm[Um];
-           return Hm
+         isReady() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (mm)
+             for (const xm of this._postProcesses)
+               if (xm && !xm.isReady()) return !1;
+           return super.isReady(mm)
```

#### 68. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1321-L1346` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L607-L608) · [Before (L1321-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1321-L1346)

```diff
-         cloneAfter() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Hm = this.clone(mm);
-           return this.parent.insertAfter(this, Hm), Hm
-         }
-         cloneBefore() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Hm = this.clone(mm);
-           return this.parent.insertBefore(this, Hm), Hm
-         }
-         error(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: Um,
-               start: dm
- ... (10 more removed lines; see GitHub link above)
+         _initCache() {
+           super._initCache(), this._cache.position = new gm.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new gm.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 69. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1348-L1352` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L610-L611) · [Before (L1348-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1348-L1352)

```diff
-         getProxyProcessor() {
-           return {
-             get: (mm, Hm) => "proxyOf" === Hm ? mm : "root" === Hm ? () => mm.root().toProxy() : mm[Hm],
-             set: (mm, Hm, Um) => (mm[Hm] === Um || (mm[Hm] = Um, "prop" !== Hm && "value" !== Hm && "name" !== Hm && "params" !== Hm && "important" !== Hm && "text" !== Hm || mm.markDirty()), !0)
-           }
+         _updateCache(mm) {
+           mm || super._updateCache(), this._cache.position.Dmm(this.position), this._cache.upVector.Dmm(this.upVector)
```

#### 70. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1354-L1359` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L613-L614) · [Before (L1354-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1354-L1359)

```diff
-         markDirty() {
-           if (this[mm]) {
-             this[mm] = !1;
-             let Hm = this;
-             for (; Hm = Hm.parent;) Hm[mm] = !1
-           }
+         _isSynchronized() {
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
```

#### 71. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1361-L1364` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L616-L617) · [Before (L1361-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let mm = this.parent.index(this);
-           return this.parent.nodes[mm + 1]
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
```

#### 72. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1366-L1372` → after: `L619-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L619-L624) · [Before (L1366-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1366-L1372)

```diff
-         positionBy(mm, Hm) {
-           let Um = this.source.start;
-           if (mm.index) Um = this.positionInside(mm.index, Hm);
-           else if (mm.word) {
-             let dm = (Hm = this.toString()).indexOf(mm.word); - 1 !== dm && (Um = this.positionInside(dm, Hm))
-           }
-           return Um
+         _isSynchronizedProjectionMatrix() {
+           const xm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let Qm = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === xm;
+           if (!Qm) return !1;
+           const am = this.mD();
+           return this.mode === mm.PERSPECTIVE_CAMERA ? Qm = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === am.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Qm = this._cache.orthoLeft == … [truncated]
```

#### 73. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1374-L1417` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L626-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L626-L629) · [Before (L1374-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1374-L1417)

```diff
-         positionInside(mm, Hm) {
-           let Um = Hm || this.toString(),
-             dm = this.source.start.column,
-             xm = this.source.start.line;
-           for (let Am = 0; Am < mm; Am++) "\n" === Um[Am] ? (dm = 1, xm += 1) : dm += 1;
-           return {
-             column: dm,
-             line: xm
-           }
-         }
-         prev() {
-           if (!this.parent) return;
-           let mm = this.parent.index(this);
-           return this.parent.nodes[mm - 1]
-         }
-         rangeBy(mm) {
- ... (28 more removed lines; see GitHub link above)
+         attachControl(mm, xm) {}
+         detachControl(mm) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== mm.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
```

#### 74. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1419-L1420` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L631-L632) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1419-L1420)

```diff
-         raw(mm, Hm) {
-           return (new dm).raw(this, mm, Hm)
+         _checkInputs() {
+           this.onAfterCheckInputsObservable.notifyObservers(this)
```

#### 75. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1422-L1423` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L634-L635) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         get rigCameras() {
+           return this._rigCameras
```

#### 76. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1425-L1433` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L637-L638) · [Before (L1425-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1425-L1433)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let dm = this,
-               xm = !1;
-             for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-             for (let mm of Hm) mm === this ? xm = !0 : xm ? (this.parent.insertAfter(dm, mm), dm = mm) : this.parent.insertBefore(dm, mm);
-             xm || this.remove()
-           }
-           return this
+         get rigPostProcess() {
+           return this._rigPostProcess
```

#### 77. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1435-L1438` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L640-L643) · [Before (L1435-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1435-L1438)

```diff
-         root() {
-           let mm = this;
-           for (; mm.parent && "document" !== mm.parent.type;) mm = mm.parent;
-           return mm
+         _getFirstPostProcess() {
+           for (let mm = 0; mm < this._postProcesses.length; mm++)
+             if (null !== this._postProcesses[mm]) return this._postProcesses[mm];
+           return null
```

#### 78. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1440-L1463` → after: `L645-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L645-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L645-L654) · [Before (L1440-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1440-L1463)

```diff
-         toJSON(mm, Hm) {
-           let Um = {},
-             dm = null == Hm;
-           Hm = Hm || new Map;
-           let xm = 0;
-           for (let Am in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, Am)) continue;
-             if ("parent" === Am || "proxyCache" === Am) continue;
-             let mm = this[Am];
-             if (Array.isArray(mm)) Um[Am] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, Hm) : mm));
-             else if ("object" === typeof mm && mm.toJSON) Um[Am] = mm.toJSON(null, Hm);
-             else if ("source" === Am) {
-               let dm = Hm.get(mm.input);
-               null == dm && (dm = xm, Hm.set(mm.input, xm), xm++), Um[Am] = {
-                 end: mm.end,
-                 inputId: dm,
- ... (8 more removed lines; see GitHub link above)
+         _cascadePostProcessesToRigCams() {
+           const mm = this._getFirstPostProcess();
+           mm && mm.markTextureDirty();
+           for (let xm = 0, Qm = this._rigCameras.length; xm < Qm; xm++) {
+             const mm = this._rigCameras[xm],
+               Qm = mm._rigPostProcess;
+             if (Qm) {
+               "pass" === Qm.getEffectName() && (mm.isIntermediate = 0 === this._postProcesses.length), mm._postProcesses = this._postProcesses.slice(0).concat(Qm), Qm.markTextureDirty()
+             } else mm._postProcesses = this._postProcesses.slice(0)
+           }
```

#### 79. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1465-L1471` → after: `L656-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L656-L658) · [Before (L1465-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1465-L1471)

```diff
-         toString() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm;
-           mm.stringify && (mm = mm.stringify);
-           let Hm = "";
-           return mm(this, (mm => {
-             Hm += mm
-           })), Hm
+         attachPostProcess(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !mm.isReusable() && this._postProcesses.indexOf(mm) > -1 ? (cm.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == xm || xm < 0 ? this._postProcesses.push(mm) : null === this._postProcesses[xm] ? this._postProcesses[xm] = mm : … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1473-L1478` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L660-L661) · [Before (L1473-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1473-L1478)

```diff
-         warn(mm, Hm, Um) {
-           let dm = {
-             node: this
-           };
-           for (let xm in Um) dm[xm] = Um[xm];
-           return mm.warn(Hm, dm)
+         detachPostProcess(mm) {
+           const xm = this._postProcesses.indexOf(mm); - 1 !== xm && (this._postProcesses[xm] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
```

#### 81. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1480-L1481` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L663-L664) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1480-L1481)

```diff
-         get proxyOf() {
-           return this
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
```

#### 82. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1483-L1496` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L666-L667) · [Before (L1483-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1483-L1496)

```diff
-       }
-       return XH = Dm, Dm.default = Dm, XH
-     }
- 
-     function tU() {
-       if (ZH) return jH;
-       ZH = 1;
-       let mm = XU();
-       class Hm extends mm {
-         constructor(mm) {
-           mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
-             ...mm,
-             value: String(mm.value)
-           }), super(mm), this.type = "decl"
+         _getViewMatrix() {
+           return gm.b.Identity()
```

#### 83. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1498-L1499` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L669-L670) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         getViewMatrix(mm) {
+           return !mm && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.Vxm().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1501-L1522` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L672-L673) · [Before (L1501-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1501-L1522)

```diff
-       }
-       return jH = Hm, Hm.default = Hm, jH
-     }
- 
-     function jU() {
-       if (nH) return CH;
-       nH = 1;
-       return CH = {
-         nanoid: function() {
-           let mm = "",
-             Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Hm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return mm
-         },
-         customAlphabet: function(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (6 more removed lines; see GitHub link above)
+         freezeProjectionMatrix(mm) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== mm && (this._projectionMatrix = mm)
```

#### 85. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1524-L1556` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L675-L676) · [Before (L1524-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1524-L1556)

```diff
-       }, CH
-     }
- 
-     function ZU() {
-       if (zH) return oH;
-       zH = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = NH, {
-         existsSync: Um,
-         readFileSync: dm
-       } = NH, {
-         dirname: xm,
-         join: Am
-       } = NH;
- ... (17 more removed lines; see GitHub link above)
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
```

#### 86. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1558-L1559` → after: `L678-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L678-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L678-L693) · [Before (L1558-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1558-L1559)

```diff
-         getAnnotationURL(mm) {
-           return mm.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
+         getProjectionMatrix(xm) {
+           if (this._doNotComputeProjectionMatrix || !xm && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const Qm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Qm, this._refreshFrustumPlanes = !0;
+           const am = this.mD(),
+             Xm = this.Vxm(),
+             Om = am.useReverseDepthBuffer;
+           if (this.mode === mm.PERSPECTIVE_CAMERA) {
+             let xm;
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = am.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), xm = Xm.useRightHandedSystem ? gm.b.PerspectiveFovRHToRef … [truncated]
+           } else {
+             const mm = am.getRenderWidth() / 2,
+               xm = am.getRenderHeight() / 2;
+             Xm.useRightHandedSystem ? this.oblique ? gm.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -mm, this.orthoRight ?? mm, this.orthoBottom ?? -xm, this.orthoTop ?? xm, Om ? Qm : this.minZ, Om ? this.minZ : Qm, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+           }
+           return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
```

#### 87. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1561-L1562` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L695-L696) · [Before (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1561-L1562)

```diff
-         isMap(mm) {
-           return "object" === typeof mm && ("string" === typeof mm.mappings || "string" === typeof mm._mappings || Array.isArray(mm.sections))
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
```

#### 88. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1564-L1569` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L698-L699) · [Before (L1564-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1564-L1569)

```diff
-         loadAnnotation(mm) {
-           let Hm = mm.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!Hm) return;
-           let Um = mm.lastIndexOf(Hm.pop()),
-             dm = mm.indexOf("*/", Um);
-           Um > -1 && dm > -1 && (this.annotation = this.getAnnotationURL(mm.substring(Um, dm)))
+         _computeObliqueDistance(mm) {
+           return (this.radius || (this.target ? gm.n.Distance(this.position, this.target) : this.position.length())) + mm
```

#### 89. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1571-L1572` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L701-L702) · [Before (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1571-L1572)

```diff
-         loadFile(mm) {
-           if (this.root = xm(mm), Um(mm)) return this.mapFile = mm, dm(mm, "utf-8").toString().trim()
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? em.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = em.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 90. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1574-L1596` → after: `L704-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L704-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L704-L709) · [Before (L1574-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1574-L1596)

```diff
-         loadMap(Um, dm) {
-           if (!1 === dm) return !1;
-           if (dm) {
-             if ("string" === typeof dm) return dm;
-             if ("function" !== typeof dm) {
-               if (dm instanceof mm) return Hm.fromSourceMap(dm).toString();
-               if (dm instanceof Hm) return dm.toString();
-               if (this.isMap(dm)) return JSON.stringify(dm);
-               throw new Error("Unsupported previous source map format: " + dm.toString())
-             } {
-               let mm = dm(Um);
-               if (mm) {
-                 let Hm = this.loadFile(mm);
-                 if (!Hm) throw new Error("Unable to load previous source map: " + mm.toString());
-                 return Hm
-               }
- ... (7 more removed lines; see GitHub link above)
+         isInFrustum(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), xm && this.rigCameras.length > 0) {
+             let xm = !1;
+             for (const Qm of this.rigCameras) Qm._updateFrustumPlanes(), xm = xm || mm.isInFrustum(Qm._frustumPlanes);
+             return xm
```

#### 91. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1599-L1600` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L713-L714) · [Before (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1599-L1600)

```diff
-         startWith(mm, Hm) {
-           return !!mm && mm.substr(0, Hm.length) === Hm
+         isCompletelyInFrustum(mm) {
+           return this._updateFrustumPlanes(), mm.isCompletelyInFrustum(this._frustumPlanes)
```

#### 92. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1602-L1603` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L716-L717) · [Before (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1602-L1603)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         getForwardRay() {
+           throw (0, Km.j)("Ray")
```

#### 93. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1605-L1636` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L719-L720) · [Before (L1605-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1605-L1636)

```diff
-       }
-       return oH = Dm, Dm.default = Dm, oH
-     }
- 
-     function CU() {
-       if (uH) return JH;
-       uH = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = NH, {
-         fileURLToPath: Um,
-         pathToFileURL: dm
-       } = NH, {
-         isAbsolute: xm,
-         resolve: Am
- ... (16 more removed lines; see GitHub link above)
+         getForwardRayToRef(mm) {
+           throw (0, Km.j)("Ray")
```

#### 94. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1638-L1684` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L722-L726) · [Before (L1638-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1638-L1684)

```diff
-         error(mm, Hm, Um) {
-           let xm, Am, Dm, Bm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (Hm && "object" === typeof Hm) {
-             let mm = Hm,
-               dm = Um;
-             if ("number" === typeof mm.offset) {
-               let dm = this.fromOffset(mm.offset);
-               Hm = dm.line, Um = dm.col
-             } else Hm = mm.line, Um = mm.column;
-             if ("number" === typeof dm.offset) {
-               let mm = this.fromOffset(dm.offset);
-               Am = mm.line, Dm = mm.col
-             } else Am = dm.line, Dm = dm.column
-           } else if (!Um) {
-             let mm = this.fromOffset(Hm);
-             Hm = mm.line, Um = mm.col
- ... (31 more removed lines; see GitHub link above)
+         dispose(xm) {
+           let Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Vxm().stopAnimation(this), this.Vxm().removeCame … [truncated]
+             const mm = this._rigCameras.pop();
+             mm && mm.dispose()
```

#### 95. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1686-L1699` → after: `L728-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L728-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L728-L730) · [Before (L1686-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1686-L1699)

```diff
-           Hm = Um[Um.length - 1];
-           let dm = 0;
-           if (mm >= Hm) dm = Um.length - 1;
-           else {
-             let Hm, xm = Um.length - 2;
-             for (; dm < xm;)
-               if (Hm = dm + (xm - dm >> 1), mm < Um[Hm]) xm = Hm - 1;
-               else {
-                 if (!(mm >= Um[Hm + 1])) {
-                   dm = Hm;
-                   break
-                 }
-                 dm = Hm + 1
-               }
+           if (this._parentContainer) {
+             const mm = this._parentContainer.cameras.indexOf(this);
+             mm > -1 && this._parentContainer.cameras.splice(mm, 1), this._parentContainer = null
```

#### 96. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1701-L1703` → after: `L732-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L732-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L732-L739) · [Before (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1701-L1703)

```diff
-           return {
-             col: mm - Um[dm] + 1,
-             line: dm + 1
+           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
+           else if (this.cameraRigMode !== mm.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+           else {
+             let mm = this._postProcesses.length;
+             for (; --mm >= 0;) {
+               const xm = this._postProcesses[mm];
+               xm && xm.dispose(this)
+             }
```

#### 97. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1706-L1707` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L745-L746) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1706-L1707)

```diff
-         mapResolve(mm) {
-           return /^\w+:\/\//.test(mm) ? mm : Am(this.map.consumer().sourceRoot || this.map.root || ".", mm)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 98. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1709-L1733` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L748-L749) · [Before (L1709-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1709-L1733)

```diff
-         origin(mm, Hm, Am, Dm) {
-           if (!this.map) return !1;
-           let Bm, Pm, Lm = this.map.consumer(),
-             Fm = Lm.originalPositionFor({
-               column: Hm,
-               line: mm
-             });
-           if (!Fm.source) return !1;
-           "number" === typeof Am && (Bm = Lm.originalPositionFor({
-             column: Dm,
-             line: Am
-           })), Pm = xm(Fm.source) ? dm(Fm.source) : new URL(Fm.source, this.map.consumer().sourceRoot || dm(this.map.mapFile));
-           let hm = {
-             column: Fm.column,
-             endColumn: Bm && Bm.column,
-             endLine: Bm && Bm.line,
- ... (9 more removed lines; see GitHub link above)
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 99. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1735-L1740` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L751-L752) · [Before (L1735-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1735-L1740)

```diff
-         toJSON() {
-           let mm = {};
-           for (let Hm of ["hasBOM", "css", "file", "id"]) null != this[Hm] && (mm[Hm] = this[Hm]);
-           return this.map && (mm.map = {
-             ...this.map
-           }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 100. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1742-L1743` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L754-L755) · [Before (L1742-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1742-L1743)

```diff
-         get from() {
-           return this.file || this.id
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 101. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1745-L1765` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L757-L758) · [Before (L1745-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1745-L1765)

```diff
-       }
-       return JH = am, am.default = am, Bm && Bm.registerInput && Bm.registerInput(am), JH
-     }
- 
-     function nU() {
-       if (eH) return TH;
-       eH = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = NH, {
-         dirname: Um,
-         relative: dm,
-         resolve: xm,
-         sep: Am
-       } = NH, {
- ... (5 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 102. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1767-L1771` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L760-L761) · [Before (L1767-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1767-L1771)

```diff
-         addAnnotation() {
-           let mm;
-           mm = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this. … [truncated]
-           let Hm = "\n";
-           this.css.includes("\r\n") && (Hm = "\r\n"), this.css += Hm + "/*# sourceMappingURL=" + mm + " */"
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 103. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1773-L1777` → after: `L763-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L763-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L763-L775) · [Before (L1773-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1773-L1777)

```diff
-         applyPrevMaps() {
-           for (let Hm of this.previous()) {
-             let dm, xm = this.toUrl(this.path(Hm.file)),
-               Am = Hm.root || Um(Hm.file);
-             !1 === this.mapOpts.sourcesContent ? (dm = new mm(Hm.text), dm.sourcesContent && (dm.sourcesContent = null)) : dm = Hm.consumer(), this.map.applySourceMap(dm, xm, this.toUrl(this.path(Am)))
+         setCameraRigMode(xm, Qm) {
+           if (this.cameraRigMode !== xm) {
+             for (; this._rigCameras.length > 0;) {
+               const mm = this._rigCameras.pop();
+               mm && mm.dispose()
+             }
+             if (this.cameraRigMode = xm, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Qm.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== mm.RI … [truncated]
+               const mm = this.createRigCamera(this.name + "_L", 0);
+               mm && (mm._isLeftCamera = !0);
+               const xm = this.createRigCamera(this.name + "_R", 1);
+               xm && (xm._isRightCamera = !0), mm && xm && (this._rigCameras.push(mm), this._rigCameras.push(xm))
+             }
+             this._setRigMode(Qm), this._cascadePostProcessesToRigCams(), this.update()
```

#### 104. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1780-L1794` → after: `L778-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L778-L780) · [Before (L1780-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1780-L1794)

```diff
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let mm;
-               for (let Hm = this.root.nodes.length - 1; Hm >= 0; Hm--) mm = this.root.nodes[Hm], "comment" === mm.type && 0 === mm.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Hm)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), Lm && Pm && this.isMap()) return this.generateMap();
-           {
-             let mm = "";
-             return this.stringify(this.root, (Hm => {
-               mm += Hm
-             })), [mm]
-           }
+         _setRigMode(mm) {}
+         _getVRProjectionMatrix() {
+           return gm.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.mD().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1796-L1817` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L782-L783) · [Before (L1796-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1796-L1817)

```diff
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let mm = this.previous()[0].consumer();
-             mm.file = this.outputFile(), this.map = Hm.fromSourceMap(mm, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new Hm({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
-             original: {
- ... (6 more removed lines; see GitHub link above)
+         setCameraRigParameter(mm, xm) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[mm] = xm, "interaxialDistance" === mm && (this._cameraRigParams.stereoHalfAngle = xm / .0637 * (Math.PI / 180))
```

#### 106. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1819-L1845` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L785-L786) · [Before (L1819-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1819-L1845)

```diff
-         generateString() {
-           this.css = "", this.map = new Hm({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           });
-           let mm, Um, dm = 1,
-             xm = 1,
-             Am = "<no source>",
-             Dm = {
-               generated: {
-                 column: 0,
-                 line: 0
-               },
-               original: {
-                 column: 0,
-                 line: 0
- ... (11 more removed lines; see GitHub link above)
+         createRigCamera(mm, xm) {
+           return null
```

#### 107. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1847-L1886` → after: `L788-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L788-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L788-L790) · [Before (L1847-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1847-L1886)

```diff
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((mm => mm.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let mm = this.mapOpts.annotation;
-           return ("undefined" === typeof mm || !0 === mm) && (!this.previous().length || this.previous().some((mm => mm.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((mm => mm.withContent()))
-         }
-         outputFile() {
-           return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
- ... (24 more removed lines; see GitHub link above)
+         _updateRigCameras() {
+           for (let mm = 0; mm < this._rigCameras.length; mm++) this._rigCameras[mm].minZ = this.minZ, this._rigCameras[mm].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[mm].fov = this.fov, this._rigCameras[mm].upVector.Dmm(this.upVector);
+           this.cameraRigMode === mm.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 108. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1888-L1903` → after: `L792-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L792-L795) · [Before (L1888-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1888-L1903)

```diff
-         setSourcesContent() {
-           let mm = {};
-           if (this.root) this.root.walk((Hm => {
-             if (Hm.source) {
-               let Um = Hm.source.input.from;
-               if (Um && !mm[Um]) {
-                 mm[Um] = !0;
-                 let dm = this.usesFileUrls ? this.toFileUrl(Um) : this.toUrl(this.path(Um));
-                 this.map.setSourceContent(dm, Hm.source.input.css)
-               }
-             }
-           }));
-           else if (this.css) {
-             let mm = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(mm, this.css)
-           }
+         _setupInputs() {}
+         serialize() {
+           const mm = bm.d.Serialize(this);
+           return mm.uniqueId = this.uniqueId, mm.type = this.getClassName(), this.parent && this.parent._serializeAsParent(mm), this.inputs && this.inputs.serialize(mm), bm.d.AppendSerializedAnimations(this, mm), mm.iy = this.serializeAnimationRanges(), mm.isEnabled = this.isEnab … [truncated]
```

#### 109. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1905-L1906` → after: `L797-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L797-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L797-L800) · [Before (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1905-L1906)

```diff
-         sourcePath(mm) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(mm.source.input.from) : this.toUrl(this.path(mm.source.input.from))
+         clone(xm) {
+           let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const am = bm.d.Clone(mm.GetConstructorFromName(this.getClassName(), xm, this.Vxm(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return am.name = xm, am.parent = Qm, this.onClonedObservable.notifyObservers(am), am
```

#### 110. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1908-L1909` → after: `L802-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L802-L804) · [Before (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1908-L1909)

```diff
-         toBase64(mm) {
-           return Buffer ? Buffer.from(mm).toString("base64") : window.btoa(unescape(encodeURIComponent(mm)))
+         getDirection(mm) {
+           const xm = gm.n.Zero();
+           return this.getDirectionToRef(mm, xm), xm
```

#### 111. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1911-L1918` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L806-L807) · [Before (L1911-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1911-L1918)

```diff
-         toFileUrl(mm) {
-           let Hm = this.memoizedFileURLs.get(mm);
-           if (Hm) return Hm;
-           if (Dm) {
-             let Hm = Dm(mm).toString();
-             return this.memoizedFileURLs.set(mm, Hm), Hm
-           }
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 112. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1920-L1936` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L809-L810) · [Before (L1920-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1920-L1936)

```diff
-         toUrl(mm) {
-           let Hm = this.memoizedURLs.get(mm);
-           if (Hm) return Hm;
-           "\\" === Am && (mm = mm.replace(/\\/g, "/"));
-           let Um = encodeURI(mm).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(mm, Um), Um
-         }
-       }
-     }
- 
-     function oU() {
-       if (rH) return SH;
-       rH = 1;
-       let mm = XU();
-       class Hm extends mm {
-         constructor(mm) {
- ... (1 more removed lines; see GitHub link above)
+         getDirectionToRef(mm, xm) {
+           gm.n.TransformNormalToRef(mm, this.getWorldMatrix(), xm)
```
