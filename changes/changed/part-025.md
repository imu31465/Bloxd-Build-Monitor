# Changed — Bundle Modifications Report (Part 025 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `25 / 93` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 15. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L583-L587` → after: `L1200-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1200-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1200-L1271) · [Before (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L583-L587)

```diff
-           }(fZ);
-         case qZ:
-           return function(ZZ) {
-             return {
-               id: tZ(ZZ)
+             return new Promise(((hh, xh) => {
+               (async function(hh) {
+                 if (!bh) {
+                   if (null == hh.tenantId && null != hh._agentRecaptchaConfig) return hh._agentRecaptchaConfig.siteKey;
+                   if (null != hh.tenantId && void 0 !== hh._tenantRecaptchaConfigs[hh.tenantId]) return hh._tenantRecaptchaConfigs[hh.tenantId].siteKey
+                 }
+                 return new Promise((async (bh, Bh) => {
+                   lb(hh, {
+                     clientType: "CLIENT_TYPE_WEB",
+                     version: "RECAPTCHA_ENTERPRISE"
+                   }).then((xh => {
+                     if (void 0 !== xh.recaptchaKey) {
+                       const Bh = new Yb(xh);
+                       return null == hh.tenantId ? hh._agentRecaptchaConfig = Bh : hh._tenantRecaptchaConfigs[hh.tenantId] = Bh, bh(Bh.siteKey)
+                     }
+                     Bh(new Error("recaptcha Enterprise site key undefined"))
+ ... (56 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L589-L606` → after: `L1273-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1273-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1273-L1286) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L589-L606)

```diff
-           }(fZ);
-         case zZ:
-           return function(ZZ) {
-             return {
-               kf: ZZ.long(),
-               Vf: ZZ.str(),
-               Df: sf(ZZ),
-               Yf: sf(ZZ),
-               Of: tZ(ZZ),
-               Ff: tZ(ZZ),
-               Tf: tZ(ZZ),
-               Rf: tZ(ZZ),
-               mf: tZ(ZZ),
-               lf: sf(ZZ),
-               wf: sf(ZZ),
-               jf: tZ(ZZ),
- ... (2 more removed lines; see GitHub link above)
+           }
+           async runMiddleware(hh) {
+             if (this.auth.currentUser === hh) return;
+             const bh = [];
+             try {
+               for (const Bh of this.queue) await Bh(hh), Bh.onAbort && bh.push(Bh.onAbort)
+             } catch (Bh) {
+               bh.reverse();
+               for (const hh of bh) try {
+                 hh()
+               } catch (xh) {}
+               throw this.auth._errorFactory.create("login-blocked", {
+                 originalMessage: null === Bh || void 0 === Bh ? void 0 : Bh.message
+               })
```

#### 17. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L608-L618` → after: `L1288-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1288-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1288-L1322) · [Before (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L608-L618)

```diff
-           }(fZ);
-         case hZ:
-           return fZ.str();
-         case oZ:
-           return fZ.long();
-         case nZ:
-           return function(ZZ) {
-             return {
-               pQ: ZZ.long(),
-               yQ: ZZ.str(),
-               rQ: ZZ.float()
+           }
+         }
+         class Jb {
+           constructor(hh, bh, Bh, xh) {
+             this.app = hh, this.heartbeatServiceProvider = bh, this.appCheckServiceProvider = Bh, this.config = xh, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new ab(this), this.idTokenSubscription = new  … [truncated]
+               appVerificationDisabledForTesting: !1
+             }, this.frameworks = [], this.name = hh.name, this.clientVersion = xh.sdkClientVersion
+           }
+           _initializeWithPersistence(hh, bh) {
+             return bh && (this._popupRedirectResolver = kb(bh)), this._initializationPromise = this.queue((async () => {
+               var Bh, xh;
+               if (!this._deleted && (this.persistenceManager = await Rb.create(this, hh), !this._deleted)) {
+                 if (null === (Bh = this._popupRedirectResolver) || void 0 === Bh ? void 0 : Bh._shouldInitProactively) try {
+                   await this._popupRedirectResolver._initialize(this)
+                 } catch (Vh) {}
+                 await this.initializeCurrentUser(bh), this.lastNotifiedUid = (null === (xh = this.currentUser) || void 0 === xh ? void 0 : xh.uid) || null, this._deleted || (this._isInitialized = !0)
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L620-L631` → after: `L1324-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1324-L1331) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L620-L631)

```diff
-           }(fZ);
-         case JZ:
-           return function(ZZ) {
-             return {
-               Us: ZZ.bool(),
-               ks: tZ(ZZ),
-               Vs: ZZ.str(),
-               Ds: vf(ZZ),
-               Ys: vf(ZZ),
-               Os: ZZ.bool(),
-               Fs: ZZ.long(),
-               Ts: uf(ZZ)
+             if (!xh) return this.directlySetCurrentUser(null);
+             if (!xh._redirectEventId) {
+               if (Vh) try {
+                 await this.beforeStateQueue.runMiddleware(xh)
+               } catch (kh) {
+                 xh = Bh, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(kh)))
+               }
+               return xh ? this.reloadAndSetCurrentUserOrClear(xh) : this.directlySetCurrentUser(null)
```

#### 19. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L633-L637` → after: `L1333-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1333-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1333-L1340) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L633-L637)

```diff
-           }(fZ);
-         case cZ:
-           return function(ZZ) {
-             return {
-               Ep: tZ(ZZ)
+             return Qh(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === xh._redirectEventId ? this.directlySetCurrentUser(xh) : this.reloadAndSetCurrentUserOrClear(xh … [truncated]
+           }
+           async tryRedirectSignIn(hh) {
+             let bh = null;
+             try {
+               bh = await this._popupRedirectResolver._completeRedirectFn(this, hh, !0)
+             } catch (Bh) {
+               await this._setRedirectUser(null)
```

#### 20. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L639-L648` → after: `L1342-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1342-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1342-L1348) · [Before (L639-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L639-L648)

```diff
-           }(fZ);
-         case bZ:
-           return function(ZZ) {
-             return {
-               vZ: ZZ.str(),
-               uZ: ZZ.str(),
-               qZ: qf(ZZ),
-               zZ: ZZ.str(),
-               hZ: jZ(ZZ),
-               oZ: ZZ.float()
+             return bh
+           }
+           async reloadAndSetCurrentUserOrClear(hh) {
+             try {
+               await uh(hh)
+             } catch (bh) {
+               if ("auth/network-request-failed" !== (null === bh || void 0 === bh ? void 0 : bh.code)) return this.directlySetCurrentUser(null)
```

#### 21. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L650-L656` → after: `L1350-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1350-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1350-L1387) · [Before (L650-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L650-L656)

```diff
-           }(fZ);
-         case AZ:
-           return function(ZZ) {
-             return {
-               vZ: ZZ.str(),
-               uZ: ZZ.str(),
-               qZ: qf(ZZ)
+             return this.directlySetCurrentUser(hh)
+           }
+           useDeviceLanguage() {
+             this.languageCode = function() {
+               if ("undefined" === typeof navigator) return null;
+               const hh = navigator;
+               return hh.languages && hh.languages[0] || hh.language || null
+             }()
+           }
+           async _delete() {
+             this._deleted = !0
+           }
+           async updateCurrentUser(hh) {
+             const bh = hh ? (0, xh.P)(hh) : null;
+             return bh && Qh(bh.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(bh && bh._clone(this))
+           }
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L658-L664` → after: `L1389-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1389-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1389-L1409) · [Before (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L658-L664)

```diff
-           }(fZ);
-         case WZ:
-           return function(ZZ) {
-             return ZZ.aC(zf)
-           }(fZ);
-         case SZ:
-           return function(ZZ) {
+           }
+           _getRecaptchaConfig() {
+             return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
+           }
+           _getPersistence() {
+             return this.assertedPersistence.persistence.type
+           }
+           _updateErrorMap(hh) {
+             this._errorFactory = new xh.e("auth", "Firebase", hh())
+           }
+           onAuthStateChanged(hh, bh, Bh) {
+             return this.registerStateListener(this.authStateSubscription, hh, bh, Bh)
+           }
+           beforeAuthStateChanged(hh, bh) {
+             return this.beforeStateQueue.pushCallback(hh, bh)
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L666-L667` → after: `L1411-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1411-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1411-L1414) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L666-L667)

```diff
-               Ms: of(ZZ),
-               Ps: OZ(ZZ)
+               apiKey: this.config.apiKey,
+               authDomain: this.config.authDomain,
+               appName: this.name,
+               currentUser: null === (hh = this._currentUser) || void 0 === hh ? void 0 : hh.toJSON()
```

#### 24. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L669-L677` → after: `L1416-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1416-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1416-L1424) · [Before (L669-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L669-L677)

```diff
-           }(fZ);
-         case LZ:
-           return function(ZZ) {
-             return {
-               Ea: ZZ.bool(),
-               ta: tZ(ZZ),
-               ia: Jf(ZZ),
-               Pa: kf(ZZ),
-               es: ZZ.bool()
+           }
+           async _setRedirectUser(hh, bh) {
+             const Bh = await this.getOrInitRedirectPersistenceManager(bh);
+             return null === hh ? Bh.removeCurrentUser() : Bh.setCurrentUser(hh)
+           }
+           async getOrInitRedirectPersistenceManager(hh) {
+             if (!this.redirectPersistenceManager) {
+               const bh = hh && kb(hh) || this._popupRedirectResolver;
+               Qh(bh, this, "argument-error"), this.redirectPersistenceManager = await Rb.create(this, [kb(bh._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
```

#### 25. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L679-L1127` → after: `L1426-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1426-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L1426-L4026) · [Before (L679-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L679-L1127)

```diff
-           }(fZ);
-         default:
-           throw new Error(`no reader for to-client message ${ZZ}`)
-       }
-     }
- 
-     function MZ(ZZ) {
-       return {
-         entityName: ZZ.str()
-       }
-     }
- 
-     function XZ(ZZ) {
-       const fZ = ZZ.index(4);
-       return 0 === fZ ? ZZ.str() : 1 === fZ ? ZZ.long() : 2 === fZ ? ZZ.bool() : MZ(ZZ)
-     }
- ... (433 more removed lines; see GitHub link above)
+             return this.redirectPersistenceManager
+           }
+           async _redirectUserForId(hh) {
+             var bh, Bh;
+             return this._isInitialized && await this.queue((async () => {})), (null === (bh = this._currentUser) || void 0 === bh ? void 0 : bh._redirectEventId) === hh ? this._currentUser : (null === (Bh = this.redirectUser) || void 0 === Bh ? void 0 : Bh._redirectEventId) === h … [truncated]
+           }
+           async _persistUserIfCurrent(hh) {
+             if (hh === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(hh)))
+           }
+           _notifyListenersIfCurrent(hh) {
+             hh === this.currentUser && this.notifyAuthListeners()
+           }
+           _key() {
+             return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
+           }
+           _startProactiveRefresh() {
+ ... (2585 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L11` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L4-L9) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L4-L11)

```diff
-   44760: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       e: () => hZ,
-       f: () => zZ,
-       j: () => qZ,
-       m: () => uZ,
-       n: () => KZ
+   44371: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       VenatusHashedEmailId: () => oh,
+       hashEmailForVenatus: () => nh,
+       normaliseEmailForVenatus: () => Rh,
+       startVenatusHashedEmailId: () => Wh
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L13-L22` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L11-L16) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L13-L22)

```diff
-     const aZ = 4,
-       sZ = 1e4;
-     let GZ = 0,
-       pZ = 0,
-       yZ = 0,
-       rZ = 0,
-       NZ = 0,
-       gZ = 0,
-       IZ = !1;
-     const CZ = [];
+     var xh = Bh(1046),
+       Vh = Bh(1167),
+       kh = Bh(1738),
+       Oh = Bh(6715),
+       vh = Bh(23),
+       Zh = Bh(1391);
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L25-L188` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L19-L21) · [Before (L25-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L25-L188)

```diff
-       CZ.push(ZZ), vZ()
-     }
- 
-     function vZ() {
-       if (!IZ) {
-         IZ = !0;
-         try {
-           for (; gZ < aZ && CZ.length > 0;) {
-             const ZZ = CZ.shift();
-             gZ++;
-             let fZ = !1;
-             const QZ = () => {
-                 fZ || (fZ = !0, clearTimeout(aZ), gZ--, vZ())
-               },
-               aZ = setTimeout(QZ, sZ);
-             ZZ(QZ)
- ... (148 more removed lines; see GitHub link above)
+       const bh = hh.trim().toLowerCase(),
+         Bh = bh.lastIndexOf("@");
+       return "gmail.com" !== bh.slice(Bh + 1) ? bh : `${bh.slice(0,Bh).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L191-L193` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L24-L25) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L191-L193)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aZ.v,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return WZ(await cZ(ZZ, fZ), "string" === typeof ZZ ? ZZ : null, QZ)
+       const bh = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Rh(hh)));
+       return (0, Oh.e)(new Uint8Array(bh))
```

#### 5. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L195-L202` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L27-L29) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L195-L202)

```diff
-     async function cZ(ZZ, fZ) {
-       if ("string" !== typeof ZZ) return ZZ;
-       try {
-         return await fZ(ZZ)
-       } catch (QZ) {
-         throw new nZ("fetch", ZZ, {
-           cause: QZ
-         })
+     class oh {
+       constructor(hh, bh, Bh) {
+         this.firebaseSdk = hh, this.setHashedEmail = bh, this.clearHashedEmail = Bh, this.sentHash = null, this.latestUpdate = 0
```

#### 6. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L204-L227` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L31-L35) · [Before (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L204-L227)

```diff
-     }
-     let bZ = null;
- 
-     function AZ(ZZ) {
-       bZ = ZZ
-     }
-     async function WZ(ZZ, fZ, QZ) {
-       const aZ = bZ,
-         sZ = null === aZ ? 0 : performance.now();
-       let GZ, pZ = 0;
-       try {
-         const fZ = new Blob([ZZ.slice()], {
-             type: "image/png"
-           }),
-           sZ = createImageBitmap(fZ, {
-             premultiplyAlpha: "none",
- ... (8 more removed lines; see GitHub link above)
+       async onLogin(hh) {
+         const bh = ++this.latestUpdate,
+           Bh = (0, xh.h)(Vh.h, hh) ? await this.emailOf(hh) : null,
+           kh = null === Bh ? null : await nh(Bh);
+         bh === this.latestUpdate && kh !== this.sentHash && (this.sentHash = kh, null === kh ? this.clearHashedEmail() : this.setHashedEmail(kh))
```

#### 7. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L229-L275` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L37-L40) · [Before (L229-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L229-L275)

```diff
-       if (null !== aZ) try {
-         aZ({
-           url: fZ,
-           bytes: ZZ.byteLength,
-           width: GZ.width,
-           height: GZ.height,
-           startMs: sZ,
-           returnedMs: pZ,
-           resolvedMs: performance.now()
-         })
-       } catch (rZ) {
-         console.warn("an image decode listener threw", rZ)
-       }
-       return GZ
-     }
-     async function SZ(ZZ, fZ, QZ) {
- ... (31 more removed lines; see GitHub link above)
+       async emailOf(hh) {
+         var bh, Bh;
+         const xh = null !== (bh = await (null === (Bh = await this.firebaseSdk()) || void 0 === Bh ? void 0 : Bh.getCurrentUserEmail(hh))) && void 0 !== bh ? bh : null;
+         return null === xh && console.warn(`AD: The ${hh} login has no email to hash for Venatus`), xh
```

#### 8. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L280-L378` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L45-L47) · [Before (L280-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L280-L378)

```diff
-       var ZZ;
-       if (void 0 === (null === (ZZ = LZ) || void 0 === ZZ ? void 0 : ZZ.SZZ) || (0, NZ.q)()) return !1;
-       const fZ = dZ("labImageLevels");
-       return "on" === fZ || "off" === fZ ? "on" === fZ : (0, IZ.c)()
-     }
-     let tZ = !1;
-     async function iZ(ZZ, fZ, QZ) {
-       if (!EZ()) return null;
-       const aZ = await (0, GZ.j)(ZZ, "flipY" === fZ, QZ.bleed).catch((ZZ => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", ZZ), "not_sent")));
-       return "string" === typeof aZ ? (rZ = aZ, tZ || (tZ = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${rZ} (said once a page)`), (0, sZ.logClientLineFromEveryPage)("image_levels_missing", {
-         ...(0, pZ.d)(),
-         why: rZ,
-         site: yZ.siteUsed
-       })), null) : PZ(aZ);
-       var rZ
-     }
- ... (83 more removed lines; see GitHub link above)
+       const hh = new oh((() => kh.bloxdSdkManager.firebase()), (hh => {
+           window.__VM.push(((bh, Bh) => {
+             Bh.Instances.userIdentityManager.setUserHashedUserEmail(hh), console.log("AD: Gave Venatus the hashed email ID", hh)
```

#### 9. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L380-L510` → after: `L49-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L49-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/346.js#L49-L60) · [Before (L380-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/346.js#L380-L510)

```diff
-         }(ZZ, fZ, QZ, aZ) : (fZ.trying = !1, aZ())
-       }))) : fZ.blocked = !0
-     }
- 
-     function RZ() {
-       var ZZ;
-       return "function" === typeof(null === (ZZ = LZ) || void 0 === ZZ ? void 0 : ZZ.LZZ)
-     }
- 
-     function mZ(ZZ, fZ, QZ) {
-       const aZ = LZ;
-       if (void 0 === (null === aZ || void 0 === aZ ? void 0 : aZ.LZZ)) return null;
-       const sZ = MZ++;
-       return aZ.LZZ(sZ, fZ, QZ, ZZ), sZ
-     }
- 
- ... (115 more removed lines; see GitHub link above)
+         }), (() => {
+           window.__VM.push(((hh, bh) => {
+             bh.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         bh = bh => {
+           hh.onLogin(bh.type).catch((hh => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", hh)
+           }))
+         },
+         Bh = Zh.userContextManager.peekCurrentUserContext();
+       null !== Bh && bh(Bh), vh.i.subscribe("userContextUpdated", bh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L4)

```diff
-   44857: (ZZ, fZ, QZ) => {
+   44382: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L6` → after: `L6-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L6-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L6-L86) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L6)

```diff
-       b: () => CZ,
+       Ad: () => Fh,
+       Bb: () => Vh,
+       Cc: () => rb,
+       Cg: () => wB,
+       D: () => Ih,
+       Dc: () => xb,
+       De: () => eB,
+       Df: () => vx,
+       Ed: () => gh,
+       Eg: () => rB,
+       F: () => dh,
+       Fb: () => Xh,
+       Fe: () => TB,
+       Fg: () => KB,
+       Hc: () => ob,
+       Hf: () => Bx,
+ ... (65 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L8` → after: `L88-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L88-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L88-L145) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L8)

```diff
-       g: () => gZ
+       g: () => ih,
+       gd: () => Ob,
+       gf: () => YB,
+       gg: () => MB,
+       hb: () => VB,
+       hc: () => kb,
+       hd: () => fh,
+       he: () => jh,
+       ig: () => sB,
+       je: () => lh,
+       jf: () => dB,
+       k: () => sh,
+       kc: () => Kh,
+       kd: () => th,
+       l: () => RB,
+       lb: () => zh,
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L10-L69` → after: `L147-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L147-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L147-L861) · [Before (L10-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L10-L69)

```diff
-     var aZ = QZ(2645),
-       sZ = QZ(1610),
-       GZ = QZ(44476),
-       pZ = QZ(44481),
-       yZ = QZ(44501);
-     const rZ = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(ZZ) {
-         const fZ = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const aZ of ZZ.Ms) {
- ... (44 more removed lines; see GitHub link above)
+     const xh = -2147483648,
+       Vh = 12,
+       kh = 12,
+       Oh = 4095,
+       vh = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       Zh = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (699 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L72` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L920) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L72)

```diff
-     let NZ = {};
+     let nB = new Uint8Array(0);
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L75` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L923) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L75)

```diff
-       return NZ[ZZ]
+       return nB.buffer !== hh.buffer && (nB = new Uint8Array(hh.buffer)), nB
```

#### 7. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L79-L80` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L926-L929) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L79-L80)

```diff
-     function CZ(ZZ) {
-       return IZ.add(ZZ)
+     function WB(hh, bh, Bh) {
+       const xh = hh.wW(66, bh, 4);
+       if (xh < 0) return !1;
+       return hh.view.setUint8(xh + 0, Bh), !0
```

#### 8. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L83-L156` → after: `L932-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L932-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L932-L936) · [Before (L83-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L83-L156)

```diff
-     function KZ(ZZ) {
-       IZ.callEach(ZZ, "a roster listener")
-     }(0, yZ.n)(GZ.Z, (ZZ => {
-       const fZ = (0, pZ.g)(GZ.Z, ZZ);
-       if (void 0 === fZ) return;
-       const QZ = fZ.Ms.some((ZZ => {
-           let {
-             Xs: fZ,
-             ds: QZ
-           } = ZZ;
-           return null !== QZ && rZ.has(fZ) && rZ.getName(fZ) !== QZ
-         })),
-         {
-           added: sZ,
-           removed: yZ,
-           settingChanges: NZ
- ... (58 more removed lines; see GitHub link above)
+     function TB(hh, bh, Bh) {
+       const xh = hh.wW(67, bh, 4);
+       if (xh < 0) return !1;
+       return hh.view.setUint32(xh + 0, Bh, !0), !0
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L158-L201` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L938-L942) · [Before (L158-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L158-L201)

```diff
-     function gZ(ZZ) {
-       const fZ = ZZ.host(),
-         QZ = [],
-         aZ = [NaN, NaN, NaN];
-       let GZ = Number.MAX_SAFE_INTEGER,
-         pZ = !1;
-       if (null !== fZ && void 0 !== fZ && fZ.isCoreRunning)
-         if (fZ.api.readPosition(fZ.api.localId, aZ)) {
-           pZ = fZ.chunks.isLoaded(aZ[0], aZ[1], aZ[2]);
-           const ZZ = fZ.api.apiView;
-           GZ = Math.max(Math.abs(sZ.t.localVel(ZZ, 0, 0)), Math.abs(sZ.t.localVel(ZZ, 0, 1)), Math.abs(sZ.t.localVel(ZZ, 0, 2))), pZ || QZ.push("the player's chunk isn't stored")
-         } else QZ.push("the local player hasn't spawned");
-       else QZ.push("no game session");
-       const yZ = ZZ.header();
-       let gZ = !0;
-       if (ZZ.rendererBound()) {
- ... (28 more removed lines; see GitHub link above)
+     function HB(hh, bh, Bh) {
+       const xh = hh.wW(68, bh, 4);
+       if (xh < 0) return !1;
+       return hh.view.setUint8(xh + 0, Bh), !0
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L203-L273` → after: `L944-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L944-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/347.js#L944-L1429) · [Before (L203-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/347.js#L203-L273)

```diff
-     function CZ(ZZ) {
-       const fZ = () => {
-           const ZZ = (0, yZ.h)();
-           return null !== ZZ && void 0 !== ZZ && ZZ.isCoreRunning ? ZZ : null
-         },
-         QZ = [0, 0, 0];
-       return {
-         loadState: () => {
-           const QZ = gZ({
-               host: yZ.h,
-               ...ZZ
-             }),
-             aZ = fZ(),
-             [GZ, pZ, rZ] = QZ.playerPosition;
-           let NZ = 0;
-           if (aZ && Number.isFinite(GZ) && Number.isFinite(pZ) && Number.isFinite(rZ))
- ... (55 more removed lines; see GitHub link above)
+     function tB(hh, bh, Bh, xh) {
+       const Vh = hh.wW(69, bh, 4 + xh.length);
+       if (Vh < 0) return !1;
+       const kh = hh.view;
+       return kh.setUint8(Vh + 0, Bh), oB(kh).set(xh, kh.byteOffset + Vh + 4), !0
+     }
+ 
+     function fB(hh, bh, Bh, xh, Vh) {
+       const kh = hh.wW(128, bh, 4 + Vh.length);
+       if (kh < 0) return !1;
+       const Oh = hh.view;
+       return Oh.setUint8(kh + 0, Bh), Oh.setUint16(kh + 2, xh, !0), oB(Oh).set(Vh, Oh.byteOffset + kh + 4), !0
+     }
+ 
+     function XB(hh, bh, Bh) {
+       const xh = hh.wW(131, bh, 4);
+ ... (470 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/348.js#L4-L8) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/348.js#L4-L9)

```diff
-   44908: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       iconPackKib: () => CZ,
-       loadIconPack: () => rZ,
-       packedBlockTexture: () => gZ,
-       packedItemSprite: () => IZ
+   44414: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Zh,
+       c: () => vh,
+       f: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L11-L13` → after: `L10-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L10-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/348.js#L10-L35) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/348.js#L11-L13)

```diff
-     let aZ = null,
-       sZ = null,
-       GZ = null;
+     var xh = Bh(44417),
+       Vh = Bh(8389),
+       kh = Bh(44424);
+ 
+     function Oh(hh) {
+       return hh.payloadKind === Vh.Bc.Msgpack ? (0, xh.e)(hh.payload) : void 0
+     }
+ 
+     function vh(hh, bh) {
+       if (bh.payloadKind === Vh.Bc.Bytes || bh.payloadKind === Vh.Bc.MsgpackBin) return (0, kh.e)(hh, bh.payload)
+     }
+ 
+     function Zh(hh) {
+       return null !== hh && "object" === typeof hh
+     }
+   },
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L18-L55` → after: `L50-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L50-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/348.js#L50-L448) · [Before (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/348.js#L18-L55)

```diff
-       const ZZ = "static/media/iconpack.edc28d1e9c454a49.bin";
-       return GZ ??= (async () => {
-         const fZ = await fetch(`${QZ.p}${ZZ}`, {
-           priority: "low"
-         });
-         if (!fZ.ok) throw new Error(`HTTP ${fZ.status}`);
-         const GZ = await fZ.blob(),
-           pZ = new DataView(await GZ.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           yZ = JSON.parse(await GZ.slice(4, 4 + pZ).text());
-         let rZ = 4 + pZ;
-         const NZ = ZZ => {
-             const fZ = new Map;
-             for (const [QZ, aZ] of ZZ) fZ.set(QZ, {
-               start: rZ,
-               end: rZ + aZ
-             }), rZ += aZ;
- ... (22 more removed lines; see GitHub link above)
+       return 0 !== Zh
+     }
+ 
+     function Wh(hh) {
+       return Oh.add(hh), () => {
+         Oh.delete(hh)
+       }
+     }
+ 
+     function Th(hh) {
+       return vh.add(hh), () => {
+         vh.delete(hh)
+       }
+     }
+     const Hh = "A raw message listener threw";
+ 
+ ... (383 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L59-L60` → after: `L452-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L452-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/348.js#L452-L510) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/348.js#L59-L60)

```diff
-       return NZ("blocks", ZZ, fZ)
-     }
+       const Bh = new kh(bh),
+         Vh = (0, xh.mb)(hh, Bh);
+       return Bh.end(), Vh
+     }
+   },
+   44411: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       D: () => Vh,
+       H: () => vh,
+       L: () => Th,
+       N: () => Qh,
+       P: () => Yh,
+       T: () => Ch,
+       X: () => nh,
+       Z: () => oh,
+       bb: () => Lh,
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L63-L67` → after: `L513-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L513-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/348.js#L513-L1136) · [Before (L63-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/348.js#L63-L67)

```diff
-       return NZ("items", ZZ, fZ)
-     }
- 
-     function CZ() {
-       return null === aZ ? 0 : Math.round(aZ.size / 1024)
+       switch (hh) {
+         case xh:
+           return function(hh) {
+             return {
+               hx: Uh(hh),
+               Vx: hh.float(),
+               kx: hh.long()
+             }
+           }(bh);
+         case Vh:
+           return function(hh) {
+             return {
+               XV: Nh(hh),
+               KV: Nh(hh)
+             }
+           }(bh);
+ ... (608 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L4)

```diff
-   45062: (ZZ, fZ, QZ) => {
+   44712: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L6)

```diff
-       c: () => Df
+       e: () => Vh,
+       f: () => Kh,
+       i: () => Xh,
+       k: () => fh,
+       n: () => th,
+       o: () => Th
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L122` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L13-L22) · [Before (L8-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L8-L122)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(1360),
-       pZ = QZ.n(GZ),
-       yZ = QZ(4775),
-       rZ = QZ(42606),
-       NZ = QZ(1509),
-       gZ = QZ(39628),
-       IZ = QZ(2269),
-       CZ = QZ(45070),
-       KZ = QZ(45008),
-       vZ = QZ(1909),
-       uZ = QZ(1794),
-       qZ = QZ(1829),
-       zZ = QZ(45078),
-       hZ = QZ(44994),
- ... (99 more removed lines; see GitHub link above)
+     const xh = 4,
+       Vh = 1e4;
+     let kh = 0,
+       Oh = 0,
+       vh = 0,
+       Zh = 0,
+       Rh = 0,
+       nh = 0,
+       oh = !1;
+     const Wh = [];
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L125-L146` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L25) · [Before (L125-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L125-L146)

```diff
-       let {
-         friend: fZ
-       } = ZZ;
-       const QZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => () => {
-         AZ.e.release(QZ)
-       }), []), (0, eZ.jsx)("button", {
-         ref: QZ,
-         type: "button",
-         className: "AchievementFriendName",
-         [AZ.f]: !0,
-         onClick: () => {
-           const ZZ = (0, bZ.c)(fZ.achName);
-           AZ.e.toggle(QZ, {
-             playerSocialPreview: null !== ZZ && void 0 !== ZZ ? ZZ : EZ(fZ),
-             isFriend: !0,
- ... (6 more removed lines; see GitHub link above)
+       Wh.push(hh), Hh()
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L149-L158` → after: `L28-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L28-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L28-L43) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L149-L158)

```diff
-     function EZ(ZZ) {
-       return {
-         isError: !1,
-         name: ZZ.achName,
-         urlId: ZZ.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: oZ.e,
-         location: {
-           status: "offline"
+     function Hh() {
+       if (!oh) {
+         oh = !0;
+         try {
+           for (; nh < xh && Wh.length > 0;) {
+             const hh = Wh.shift();
+             nh++;
+             let bh = !1;
+             const Bh = () => {
+                 bh || (bh = !0, clearTimeout(xh), nh--, Hh())
+               },
+               xh = setTimeout(Bh, Vh);
+             hh(Bh)
+           }
+         } finally {
+           oh = !1
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L309-L358` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L48-L50) · [Before (L309-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L309-L358)

```diff
-     function OZ(ZZ) {
-       let {
-         view: fZ,
-         next: QZ,
-         onPick: aZ
-       } = ZZ;
-       const {
-         t: sZ,
-         selectedLanguage: GZ
-       } = (0, NZ.J)(), yZ = null === fZ.unlockedAt, rZ = yZ ? (0, kZ.P)(sZ, GZ.code, fZ.xp) : fZ.undated ? sZ("achievements:earned") : (0, kZ.c)(GZ.code, fZ.unlockedAt);
-       return (0, eZ.jsxs)("button", {
-         type: "button",
-         className: pZ()("AchievementCabinetTier", (0, hZ.f)(fZ.difficulty), {
-           Locked: yZ,
-           Next: QZ
-         }),
- ... (34 more removed lines; see GitHub link above)
+     function th(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       kh += Bh, Oh += Bh * hh, vh += Bh * bh
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L361-L381` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L53-L54) · [Before (L361-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L361-L381)

```diff
-     function FZ(ZZ) {
-       let {
-         text: fZ
-       } = ZZ;
-       return (0, eZ.jsx)(uZ.h, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, eZ.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: fZ
-         }),
-         children: (0, eZ.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
-           "aria-label": fZ,
- ... (5 more removed lines; see GitHub link above)
+     function fh() {
+       Zh++
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L384-L417` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L57-L58) · [Before (L384-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L384-L417)

```diff
-     function TZ(ZZ) {
-       let {
-         badge: fZ,
-         snapshot: QZ,
-         save: sZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, NZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), gZ = (0, HZ.f)(), [IZ, CZ] = (0, aZ.useState)(null), zZ = ZZ => (0, KZ.d)(fZ, ZZ), hZ = QZ.showcase.some(zZ), oZ = !hZ && QZ.showcase.length >= rZ.c;
-       return (0, eZ.jsxs)(eZ.Fragment, {
-         children: [(0, eZ.jsx)(uZ.h, {
-           tooltipInner: GZ("achievements:showcaseFull"),
-           hideTooltip: !oZ,
-           children: (0, eZ.jsxs)(vZ.U, {
-             className: "AchievementCabinetDetailAction",
-             active: hZ,
- ... (18 more removed lines; see GitHub link above)
+     function Xh() {
+       Rh++
```

#### 9. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L479-L487` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L61-L68) · [Before (L479-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L479-L487)

```diff
-     function lZ(ZZ, fZ) {
-       let {
-         endsIn: QZ = null,
-         ...aZ
-       } = ZZ, {
-         endsIn: sZ = null,
-         ...GZ
-       } = fZ;
-       return (0, RZ.fd)(aZ, GZ) && (0, RZ.fd)(QZ, sZ)
+     function Kh() {
+       return {
+         keptImages: kh,
+         keptImageKiB: Math.round(Oh / 1024),
+         keptDecodedKiB: Math.round(vh / 1024),
+         imageRedecodes: Zh,
+         imageRedecodeFailures: Rh
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L489` → after: `L70-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L70-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L70-L88) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L489)

```diff
-     var xZ = QZ(45015);
+   },
+   44604: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Ch,
+       f: () => Wh,
+       j: () => mh,
+       l: () => lh,
+       p: () => wh,
+       t: () => ih
+     });
+     var xh = Bh(872),
+       Vh = Bh(19),
+       kh = Bh(23),
+       Oh = Bh(6490),
+       vh = Bh(1594),
+       Zh = Bh(39642),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L491-L558` → after: `L90-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L90-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L90-L100) · [Before (L491-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L491-L558)

```diff
-     function wZ(ZZ) {
-       let {
-         snapshot: fZ,
-         set: QZ,
-         badges: aZ,
-         summary: sZ,
-         retiresAtMs: GZ,
-         nowMs: yZ,
-         rarities: rZ,
-         picked: gZ,
-         onPick: IZ,
-         dragProps: CZ,
-         sectionRef: KZ
-       } = ZZ;
-       const {
-         t: vZ,
- ... (52 more removed lines; see GitHub link above)
+     function Wh() {
+       var hh;
+       const bh = (0, Oh.D)(),
+         Bh = function(hh, bh) {
+           return {
+             sampleCount: hh.antiAliasing ? 4 : 1,
+             n: (0, Oh.y)(hh.pixelScale, bh),
+             pixelated: (0, Oh.v)(hh.pixelSmoothing)
+           }
+         }(Vh.d.get("clientEscMenuOptions"), bh);
+       return Bh.sampleCount > 1 && (0, Zh.d)() && (Bh.sampleCount = 1), Bh.n = null !== (hh = (0, Zh.B)()) && void 0 !== hh ? hh : Bh.n, xh.h.includes((0, nh.getSoftwareRenderer)()) && (Bh.sampleCount = 1, Bh.n = Math.max(Bh.n, (0, Oh.y)(oh.t.pixelScale, bh))), Bh
```

#### 12. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L561-L609` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L107-L108) · [Before (L561-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L561-L609)

```diff
-     function jZ(ZZ) {
-       let {
-         groups: fZ,
-         rarities: QZ,
-         picked: aZ,
-         onPick: sZ,
-         dragProps: GZ
-       } = ZZ;
-       const {
-         t: pZ,
-         selectedLanguage: yZ
-       } = (0, NZ.J)();
-       return (0, eZ.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, eZ.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
- ... (33 more removed lines; see GitHub link above)
+     function Xh() {
+       for (const hh of th) hh()
```

#### 13. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L614-L663` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L111-L116) · [Before (L614-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L614-L663)

```diff
-     function ff(ZZ) {
-       let {
-         tabs: fZ,
-         onPick: QZ
-       } = ZZ;
-       const sZ = (0, aZ.useRef)(null),
-         GZ = fZ.map((ZZ => ZZ.value)).join(),
-         {
-           before: yZ,
-           after: rZ
-         } = (0, IZ.k)(sZ, "x", GZ),
-         NZ = (ZZ, fZ) => {
-           const QZ = sZ.current,
-             aZ = ZZ * QZ.clientWidth * .75,
-             GZ = (0, IZ.i)(QZ, "x", QZ.scrollLeft + aZ),
-             pZ = ZZ < 0 ? QZ.firstElementChild : QZ.lastElementChild;
- ... (34 more removed lines; see GitHub link above)
+     function Kh() {
+       if (null === Th) {
+         const hh = document.createElement("div");
+         hh.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", hh.setAttribute("aria-hidden", "true"), document.body.append(hh), Hh = hh, Th = new Oh.c(hh, Xh)
+       }
+       return Th
```

#### 14. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L667-L685` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L120-L122) · [Before (L667-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L667-L685)

```diff
-       let {
-         direction: fZ,
-         onClick: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, NZ.J)();
-       return (0, eZ.jsx)("button", {
-         type: "button",
-         className: pZ()("AchievementSetPickerArrow", fZ < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": aZ(fZ < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: ZZ => {
-           QZ(fZ, ZZ.currentTarget)
-         },
-         children: (0, eZ.jsx)(qZ.d, {
- ... (3 more removed lines; see GitHub link above)
+       const bh = (0, Oh.j)(),
+         [Bh, xh] = Kh().size(bh);
+       return (0, Oh.h)(Bh, xh, bh, hh.n)
```

#### 15. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L691` → after: `L126-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L126-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L126-L131) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L691)

```diff
-       return ZZ.classList.contains(sf)
+       var bh, Bh, xh, Vh;
+       const kh = (0, Oh.j)(),
+         [Zh, Rh] = Kh().size(kh);
+       if (Zh <= 0 || Rh <= 0) return null;
+       const nh = (0, Oh.h)(Zh, Rh, kh, Wh().n);
+       return (0, Oh.g)(hh, nh), hh.style.left = `${null!==(bh=null===(Bh=fh)||void 0===Bh?void 0:Bh.rect.left)&&void 0!==bh?bh:0}px`, hh.style.top = `${null!==(xh=null===(Vh=fh)||void 0===Vh?void 0:Vh.rect.top)&&void 0!==xh?xh:0}px`, (0, vh.Rb)(hh.style, fh), nh
```

#### 16. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L695-L703` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L135) · [Before (L695-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L695-L703)

```diff
-       ZZ.classList.remove(sf), ZZ.style.flexBasis = ""
-     }
- 
-     function yf(ZZ, fZ, QZ) {
-       const aZ = function(ZZ, fZ, QZ) {
-         const aZ = ZZ.scrollHeight - fZ.offsetHeight - QZ;
-         return ZZ.scrollTop + ZZ.clientHeight - aZ
-       }(ZZ, fZ, QZ);
-       return aZ <= 0 ? null : Math.max(0, Math.ceil(aZ - QZ))
+       fh = hh, Kh(), (0, vh.Lb)(Hh.style, hh, ""), Xh()
```

#### 17. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L707-L748` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L139) · [Before (L707-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L707-L748)

```diff
-       null !== fZ ? (ZZ.classList.add(sf), ZZ.style.flexBasis = `${fZ}px`) : pf(ZZ)
-     }
- 
-     function Nf(ZZ, fZ, QZ) {
-       if (!Gf(fZ)) return;
-       const aZ = yf(ZZ, fZ, QZ);
-       (null === aZ || aZ < fZ.offsetHeight) && rf(fZ, aZ)
-     }
- 
-     function gf(ZZ, fZ, QZ) {
-       const sZ = (0, aZ.useRef)(null),
-         GZ = (0, aZ.useCallback)((() => parseFloat(getComputedStyle(fZ.current).rowGap) || 0), [fZ]),
-         pZ = (0, aZ.useCallback)((() => {
-           var fZ, QZ, aZ;
-           fZ = ZZ.current, QZ = sZ.current, aZ = GZ(), QZ.offsetHeight > 0 && rf(QZ, yf(fZ, QZ, aZ))
-         }), [ZZ, GZ]),
- ... (26 more removed lines; see GitHub link above)
+       hh.style.imageRendering = (0, Oh.F)(bh.pixelated)
```

#### 18. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L789-L791` → after: `L143-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L143-L149) · [Before (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L789-L791)

```diff
-       return {
-         state: ZZ,
-         effect: fZ
+       const Bh = (0, kh.m)("appManagerUpdated|clientEscMenuOptions", (() => {
+           Ch(hh, Wh()), bh()
+         })),
+         xh = (0, Zh.M)(bh),
+         Vh = (0, Rh.r)(bh);
+       return Kh(), th.add(bh), () => {
+         Bh(), xh(), Vh(), th.delete(bh)
```

#### 19. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L794-L804` → after: `L152-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L152-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L152-L189) · [Before (L794-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L794-L804)

```diff
- 
-     function Af(ZZ) {
-       return bf(nf, "dragging" === ZZ.phase ? {
-         type: "cancel"
-       } : "pending" === ZZ.phase ? {
-         type: "release"
-       } : Jf)
-     }
- 
-     function Wf(ZZ, fZ, QZ) {
-       return Math.hypot(fZ - ZZ.startX, QZ - ZZ.startY) > vf
+   },
+   44682: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       B: () => uh,
+       D: () => hb,
+       E: () => rh,
+       d: () => mh,
+       e: () => lh,
+       i: () => jh,
+       l: () => Ch,
+       m: () => Mh,
+       q: () => Qh,
+       s: () => sh,
+       v: () => Ah,
+       x: () => Uh
+     });
+ ... (22 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L806-L808` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L191-L194) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L806-L808)

```diff
- 
-     function Sf(ZZ) {
-       return String(ZZ)
+     async function Ch(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xh.I,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Lh(await ih(hh, bh), "string" === typeof hh ? hh : null, Bh)
```

#### 21. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L810-L816` → after: `L196-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L196-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L196-L204) · [Before (L810-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L810-L816)

```diff
-     var Lf = QZ(13541);
-     const ef = 600,
-       Mf = 150;
- 
-     function Xf(ZZ, fZ) {
-       var QZ, aZ, sZ;
-       return "off" === (sZ = null === (QZ = document.elementFromPoint(ZZ, fZ)) || void 0 === QZ || null === (aZ = QZ.closest(`[${of}]`)) || void 0 === aZ ? void 0 : aZ.getAttribute(of)) || "row" === sZ ? sZ : null !== sZ && void 0 !== sZ && /^\d+$/.test(sZ) ? Number(sZ) : null
+     async function ih(hh, bh) {
+       if ("string" !== typeof hh) return hh;
+       try {
+         return await bh(hh)
+       } catch (Bh) {
+         throw new lh("fetch", hh, {
+           cause: Bh
+         })
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L820-L828` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L209) · [Before (L820-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L820-L828)

```diff
-       const fZ = new AbortController;
-       window.addEventListener("click", (QZ => {
-         QZ.target instanceof Node && ZZ.contains(QZ.target) && (QZ.preventDefault(), QZ.stopPropagation()), fZ.abort()
-       }), {
-         capture: !0,
-         signal: fZ.signal
-       }), setTimeout((() => {
-         fZ.abort()
-       }), ef)
+       Yh = hh
```

#### 23. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L830-L852` → after: `L211-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L211-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L211-L222) · [Before (L830-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L830-L852)

```diff
- 
-     function Ef(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       let yZ, rZ = nf,
-         NZ = 0,
-         gZ = 0,
-         IZ = null,
-         CZ = {
-           x: ZZ.clientX,
-           y: ZZ.clientY
-         },
-         KZ = !1,
-         vZ = !1;
-       const uZ = new AbortController,
-         qZ = ZZ.target instanceof Node && ZZ.target !== fZ ? ZZ.target : null;
-       null === qZ || void 0 === qZ || qZ.addEventListener("touchmove", sZ, {
-         passive: !1,
- ... (7 more removed lines; see GitHub link above)
+     async function Lh(hh, bh, Bh) {
+       const xh = Yh,
+         Vh = null === xh ? 0 : performance.now();
+       let kh, Oh = 0;
+       try {
+         const bh = new Blob([hh.slice()], {
+             type: "image/png"
+           }),
+           Vh = createImageBitmap(bh, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: Bh
```

#### 24. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L854-L1035` → after: `L224-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L224-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L224-L227) · [Before (L854-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L854-L1035)

```diff
-           var fZ, QZ, aZ;
-           IZ.moveTo(ZZ.x, ZZ.y);
-           const sZ = Xf(ZZ.x, ZZ.y);
-           return vZ = "number" === typeof sZ || "row" === sZ, "row" === sZ ? null : sZ
-         },
-         hZ = (ZZ, fZ) => {
-           CZ = {
-             x: ZZ,
-             y: fZ
-           }, GZ().over(QZ, zZ())
-         },
-         oZ = ZZ => {
-           const fZ = ZZ - gZ;
-           if (gZ = ZZ, NZ = requestAnimationFrame(oZ), null === aZ || !KZ || vZ) return;
-           const QZ = aZ.getBoundingClientRect(),
-             sZ = aZ.scrollTop;
- ... (166 more removed lines; see GitHub link above)
+         Oh = null === xh ? 0 : performance.now(), kh = await Vh
+       } catch (vh) {
+         throw new lh("decode", null !== bh && void 0 !== bh ? bh : `${hh.byteLength} bytes`, {
+           cause: vh
```

#### 25. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1037-L1050` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L229-L230) · [Before (L1037-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1037-L1050)

```diff
-       }), {
-         signal: bZ
-       }), window.addEventListener("contextmenu", (ZZ => {
-         ZZ.preventDefault()
-       }), {
-         capture: !0,
-         signal: bZ
-       }), window.addEventListener("visibilitychange", (() => {
-         document.hidden && cZ({
-           type: "cancel"
-         })
-       }), {
-         signal: bZ
-       }), window.addEventListener("blur", (() => {
+       }
+       if (null !== xh) try {
```

#### 26. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1052` → after: `L232-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L232-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L232-L238) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1052)

```diff
-           type: "cancel"
+           url: bh,
+           bytes: hh.byteLength,
+           width: kh.width,
+           height: kh.height,
+           startMs: Vh,
+           returnedMs: Oh,
+           resolvedMs: performance.now()
```

#### 27. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1054-L1063` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L240-L241) · [Before (L1054-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1054-L1063)

```diff
-       }), {
-         signal: bZ
-       }), cZ({
-         type: "press",
-         pointerId: ZZ.pointerId,
-         x: ZZ.clientX,
-         y: ZZ.clientY
-       }), {
-         dispatch: cZ,
-         dragging: () => "dragging" === rZ.phase
+       } catch (Zh) {
+         console.warn("an image decode listener threw", Zh)
```

#### 28. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1066-L1223` → after: `L245-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L245-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L245-L261) · [Before (L1066-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1066-L1223)

```diff
- 
-     function tf(ZZ, fZ, QZ) {
-       const [sZ, GZ] = (0, aZ.useState)(null), [pZ, yZ] = (0, aZ.useState)(null), [rZ, NZ] = (0, aZ.useState)((() => window.matchMedia("(pointer: fine)").matches)), gZ = (0, aZ.useRef)(void 0), IZ = (0, aZ.useCallback)((() => {
-         clearTimeout(gZ.current), GZ(null), yZ(null)
-       }), []), CZ = function(ZZ, fZ) {
-         const QZ = (0, aZ.useRef)(fZ);
-         QZ.current = fZ;
-         const sZ = (0, aZ.useRef)(null),
-           GZ = (0, aZ.useCallback)((() => {
-             var ZZ;
-             null === (ZZ = sZ.current) || void 0 === ZZ || ZZ.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, aZ.useEffect)((() => GZ), [GZ]);
-         const pZ = (0, aZ.useRef)({
- ... (142 more removed lines; see GitHub link above)
+     async function ph(hh, bh, Bh) {
+       const xh = URL.createObjectURL(new Blob([hh.slice()], {
+         type: "image/png"
+       }));
+       try {
+         const hh = new Image;
+         return hh.src = xh, await hh.decode(), await createImageBitmap(hh, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: Bh
+         })
+       } catch (Vh) {
+         throw new lh("decode", null !== bh && void 0 !== bh ? bh : `${hh.byteLength} bytes`, {
+           cause: Vh
+         })
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1226-L1509` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L264-L267) · [Before (L1226-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1226-L1509)

```diff
-     const Hf = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
-       Pf = .6,
-       Uf = 120,
-       kf = "creatorGames";
- 
-     function Vf(ZZ, fZ) {
-       return fZ.offsetHeight + (parseFloat(getComputedStyle(ZZ).rowGap) || 0)
-     }
- 
-     function Df(ZZ) {
-       let {
-         snapshot: fZ,
-         context: QZ,
-         openOnKey: GZ = null,
-         tabsInMenuBar: vZ
-       } = ZZ;
- ... (268 more removed lines; see GitHub link above)
+     let dh = null;
+     const Ih = new Map;
+     let Jh = 1;
+     const Sh = new Map;
```

#### 30. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1512-L1522` → after: `L270-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L270-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L270-L276) · [Before (L1512-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1512-L1522)

```diff
-       const [fZ, QZ] = (0, aZ.useState)(null), [sZ, GZ] = (0, aZ.useState)(null);
-       return {
-         claiming: fZ === ZZ,
-         failed: sZ === ZZ,
-         send: fZ => {
-           QZ(ZZ), GZ(null), fZ().catch((fZ => {
-             console.warn("Couldn't claim achievements", fZ), GZ(ZZ)
-           })).finally((() => {
-             QZ((fZ => fZ === ZZ ? null : fZ))
-           }))
-         }
+       if ("undefined" === typeof window) return null;
+       const bh = new URLSearchParams(window.location.search).get(hh);
+       if (null !== bh) return bh;
+       try {
+         return window.localStorage.getItem(hh)
+       } catch {
+         return null
```

#### 31. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1608-L1653` → after: `L281-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L281-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L281-L298) · [Before (L1608-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1608-L1653)

```diff
-       const {
-         t: ZZ
-       } = (0, pZ.J)();
-       return (0, CZ.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ZZ("achievements:unverifiedHint"),
-         children: ZZ("achievements:unverified")
-       })
-     }
- 
-     function vZ(ZZ) {
-       let {
-         snapshot: fZ
-       } = ZZ;
-       const {
-         t: QZ,
- ... (30 more removed lines; see GitHub link above)
+       var hh;
+       if (void 0 === (null === (hh = dh) || void 0 === hh ? void 0 : hh.mbh) || (0, nh.k)()) return !1;
+       const bh = ah("labImageLevels");
+       return "on" === bh || "off" === bh ? "on" === bh : (0, Wh.c)()
+     }
+     let gh = !1;
+     async function Fh(hh, bh, Bh) {
+       if (!Nh()) return null;
+       const xh = gh ? null : new Zh.d,
+         Rh = await (0, kh.m)(hh, "flipY" === bh, Bh.bleed, xh).catch((hh => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", hh), "not_sent")));
+       return "string" === typeof Rh ? (function(hh, bh) {
+         gh || null === bh || (gh = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${hh} (said once a page)`), (0, Vh.logClientLineFromEveryPage)("image_levels_missing", {
+           ...(0, Oh.d)(),
+           why: hh,
+           site: vh.siteUsed,
+           ...bh.report((0, kh.j)())
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1674-L1712` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L302) · [Before (L1674-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1674-L1712)

```diff
-       let {
-         view: fZ
-       } = ZZ;
-       const {
-         t: QZ,
-         selectedLanguage: aZ
-       } = (0, pZ.J)(), sZ = null === fZ.unlockedAt;
-       return (0, CZ.jsxs)(yZ.d, {
-         level: 2,
-         surface: sZ ? "panel" : "card",
-         className: GZ()("AchievementRow", {
-           Locked: sZ
-         }),
-         children: [(0, CZ.jsx)(rZ.d, {
-           className: "AchievementRowIcon",
-           scope: fZ.scope,
- ... (23 more removed lines; see GitHub link above)
+       return Nh() ? qh(hh()) : null
```

#### 33. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1729-L1731` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L308-L310) · [Before (L1729-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1729-L1731)

```diff
-         level: fZ,
-         totalXp: QZ,
-         wide: aZ = !1
+         width: Bh,
+         height: xh,
+         texels: Vh
```

#### 34. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1733-L1806` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L312-L317) · [Before (L1733-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1733-L1806)

```diff
-       const {
-         t: gZ,
-         selectedLanguage: IZ
-       } = (0, pZ.J)();
-       if (!GZ.c) return null;
-       const CZ = IZ.code,
-         KZ = (0, rZ.R)(gZ, CZ, fZ);
-       let vZ;
-       return aZ ? vZ = KZ : void 0 !== QZ && (vZ = gZ("achievements:xp", {
-         xp: QZ.toLocaleString(CZ)
-       })), (0, NZ.jsxs)("div", {
-         className: sZ()("AchievementLevelChip", {
-           Wide: aZ
-         }),
-         title: KZ,
-         children: [(0, NZ.jsxs)("span", {
- ... (58 more removed lines; see GitHub link above)
+       if (void 0 === (null === (bh = dh) || void 0 === bh ? void 0 : bh.mbh)) return null;
+       const kh = Jh++;
+       return dh.mbh(kh, Bh, xh, Vh), {
+         id: kh,
+         width: Bh,
+         height: xh
```

#### 35. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1810-L1821` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L320-L322) · [Before (L1810-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1810-L1821)

```diff
-   },
-   45049: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ,
-       f: () => gZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1957),
-       GZ = QZ(1428),
-       pZ = QZ(42612);
-     let yZ = 0;
-     const rZ = new Set;
+     const zh = new Map,
+       ch = new Map;
+     let Dh = null;
```

#### 36. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1824-L1825` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L325-L330) · [Before (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1824-L1825)

```diff
-       yZ = ZZ;
-       for (const fZ of rZ) fZ()
+       var bh;
+       if (dh = hh, null !== hh) {
+         null === (bh = hh.TE) || void 0 === bh || bh.call(hh, yh), Nh() && (0, kh.w)();
+         for (const [bh, Bh] of Ih) eh(hh, bh, Bh);
+         Ih.clear()
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1828-L1851` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L333-L334) · [Before (L1828-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1828-L1851)

```diff
-     function gZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(yZ > 0);
-       return (0, aZ.useEffect)((() => {
-         const ZZ = () => {
-           fZ(yZ > 0)
-         };
-         return ZZ(), rZ.add(ZZ), () => {
-           rZ.delete(ZZ)
-         }
-       }), []), ZZ
-     }
-     async function IZ(ZZ) {
-       NZ(yZ + 1);
-       try {
-         const fZ = {
-             achKeys: [...ZZ]
- ... (8 more removed lines; see GitHub link above)
+     function eh(hh, bh, Bh) {
+       Sh.has(bh) && void 0 !== hh.yE ? hh.yE(bh, Bh) : hh.XE(bh, Bh)
```

#### 38. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1862-L1867` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L338) · [Before (L1862-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1862-L1867)

```diff
-       let QZ = 0;
-       for (const GZ in ZZ.unlocks) {
-         var sZ;
-         (null === (sZ = (0, aZ.i)(GZ)) || void 0 === sZ ? void 0 : sZ.scope) === fZ && QZ++
-       }
-       return QZ
+       dh ? eh(dh, hh, bh) : Ih.set(hh, bh)
```

#### 39. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1871-L1912` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L342-L343) · [Before (L1871-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1871-L1912)

```diff
-       const {
-         creatorSet: fZ
-       } = ZZ, QZ = [];
-       if (fZ) {
-         const {
-           scope: GZ,
-           name: pZ
-         } = fZ.game, yZ = fZ.achievements.map((fZ => {
-           const QZ = (0, aZ.e)(GZ, fZ.id),
-             sZ = Object.hasOwn(ZZ.unlocks, QZ) ? ZZ.unlocks[QZ] : null,
-             pZ = Object.hasOwn(ZZ.counters, QZ) ? ZZ.counters[QZ] : 0;
-           return {
-             key: QZ,
-             scope: GZ,
-             id: fZ.id,
-             title: fZ.title,
- ... (26 more removed lines; see GitHub link above)
+       const bh = Sh.get(hh);
+       void 0 !== bh && (bh.wanted = !0, Ph(hh, bh))
```

#### 40. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1916-L1922` → after: `L347-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L347-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L347-L385) · [Before (L1916-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1916-L1922)

```diff
-       const QZ = (0, aZ.i)(fZ);
-       if (!QZ || !(0, aZ.f)(QZ.scope)) return null;
-       const [sZ] = GZ(ZZ), pZ = null !== sZ && void 0 !== sZ && sZ.current && sZ.scope === QZ.scope ? sZ.achievements.find((ZZ => ZZ.key === fZ)) : void 0;
-       return pZ ? {
-         ...pZ,
-         gameName: sZ.name
-       } : null
+       if (bh.trying || !bh.wanted || Sh.get(hh) !== bh) return;
+       const Bh = function(hh) {
+         const bh = null === hh.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
+           Bh = bh && hh.failures >= wh && hh.failures % 2 === 0 ? "image" : "blob";
+         if (hh.unsettled[Bh] < Kh) return Bh;
+         const xh = "image" === Bh ? "blob" : "image";
+         return ("blob" === xh || bh) && hh.unsettled[xh] < Kh ? xh : null
+       }(bh);
+       null !== Bh ? (bh.trying = !0, (0, oh.o)((xh => {
+         Sh.get(hh) === bh && bh.wanted ? function(hh, bh, Bh, xh) {
+           bh.unsettled[Bh]++;
+           let Vh = !1;
+           const kh = setTimeout((() => {
+               vh(new Error(`unsettled after ${Xh} ms`))
+             }), Xh),
+             Oh = () => !Vh && (Vh = !0, clearTimeout(kh), bh.trying = !1, xh(), !0),
+ ... (23 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1937-L1964` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L389-L390) · [Before (L1937-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1937-L1964)

```diff
-       const {
-         userContext: ZZ,
-         isUserContextUpdating: fZ
-       } = (0, GZ.d)(), [QZ, rZ] = (0, aZ.useState)(null);
-       return (0, aZ.useEffect)((() => {
-         if (fZ) return;
-         let QZ = !0;
-         return rZ(null),
-           function(ZZ, fZ) {
-             var QZ;
-             if ((null === (QZ = yZ) || void 0 === QZ ? void 0 : QZ.userContext) === ZZ && fZ - yZ.requestedAtMs < pZ) return yZ.response;
-             const aZ = sZ.c.makeSocialApiRequest("/social/get-friends-achievements", ZZ, {}),
-               GZ = {
-                 userContext: ZZ,
-                 response: aZ,
-                 requestedAtMs: fZ
- ... (12 more removed lines; see GitHub link above)
+       var hh;
+       return "function" === typeof(null === (hh = dh) || void 0 === hh ? void 0 : hh.wbh)
```

#### 42. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1968-L1973` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L393-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L393-L397) · [Before (L1968-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1968-L1973)

```diff
-     function gZ(ZZ, fZ) {
-       if (NZ) return NZ(fZ);
-       const QZ = {
-         achKey: fZ
-       };
-       return sZ.c.makeSocialApiRequest("/social/get-achievement-friends", ZZ, QZ).then((ZZ => ZZ.achFriends))
+     function Uh(hh, bh, Bh) {
+       const xh = dh;
+       if (void 0 === (null === xh || void 0 === xh ? void 0 : xh.wbh)) return null;
+       const Vh = Jh++;
+       return xh.wbh(Vh, bh, Bh, hh), Vh
```

#### 43. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1997-L2010` → after: `L400-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L400-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L400-L437) · [Before (L1997-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L1997-L2010)

```diff
-     function CZ(ZZ, fZ) {
-       const [QZ, pZ] = (0, aZ.useState)(null), yZ = (0, aZ.useRef)(ZZ);
-       (0, aZ.useEffect)((() => {
-         yZ.current = ZZ
-       }), [ZZ]);
-       const gZ = (0, NZ.c)(),
-         IZ = (0, aZ.useMemo)((() => {
-           var fZ;
-           if (null === ZZ || void 0 === ZZ || !ZZ.achView || !ZZ.achAll) return null;
-           const aZ = (null === QZ || void 0 === QZ ? void 0 : QZ.over) === ZZ ? QZ : null,
-             pZ = null === (fZ = ZZ.achOwnClaimable) || void 0 === fZ ? void 0 : fZ.filter((ZZ => !(null !== aZ && void 0 !== aZ && aZ.claimed.includes(ZZ))));
-           let yZ;
-           if (pZ && ZZ.achOwnAll) yZ = function(ZZ, fZ, QZ, aZ) {
-             var pZ;
+     function Ah(hh, bh, Bh, xh) {
+       const Vh = Jh++;
+       if ((0, nh.k)()) {
+         const kh = hh.width * hh.height * 4;
+         Sh.set(Vh, {
+           bytes: bh,
+           rederive: Bh,
+           decodedBytes: kh,
+           url: xh,
+           orientation: "none",
+           wanted: !1,
+           trying: !1,
+           unsettled: {
+             blob: 0,
+             image: 0
+           },
+ ... (22 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L2012` → after: `L439-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L439-L441) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L2012)

```diff
-               ...fZ.achClaims
+               key: Vh,
+               holders: new Set([xh]),
+               loaded: Eh(hh, bh, Bh, !0)
```

#### 45. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L2014-L2071` → after: `L443-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L443-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L443-L447) · [Before (L2014-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L2014-L2071)

```diff
-             for (const sZ of Object.keys(fZ.achUnlocks)) Object.hasOwn(yZ, sZ) || QZ.includes(sZ) || (yZ[sZ] = 0);
-             return (0, GZ.d)({
-               hasRecord: (null !== (pZ = ZZ.achView.achXp) && void 0 !== pZ ? pZ : 0) > 0 || Object.keys(fZ.achUnlocks).length > 0,
-               releasedScopes: ZZ.achReleasedScopes,
-               scopes: [],
-               rewardScopes: [],
-               unlocks: fZ.achUnlocks,
-               claims: yZ,
-               counters: fZ.achCounters,
-               showcase: ZZ.achView.achShowcase,
-               creatorGames: [],
-               creatorSet: null,
-               companions: {}
-             }, sZ.e, aZ)
-           }(ZZ, ZZ.achOwnAll, pZ, gZ);
-           else {
- ... (42 more removed lines; see GitHub link above)
+             return zh.set(Vh, kh), kh.loaded.then((hh => {
+               ch.set(hh.id, kh)
+             }), (() => {
+               zh.get(Vh) === kh && zh.delete(Vh)
+             })), kh.loaded
```

#### 46. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L2073-L2089` → after: `L449-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L449-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L449-L490) · [Before (L2073-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L2073-L2089)

```diff
-         };
-       return {
-         snapshot: IZ,
-         saveShowcase: async ZZ => {
-           const QZ = await fZ.saveShowcase(ZZ);
-           CZ((ZZ => ({
-             ...ZZ,
-             showcase: QZ
-           })))
-         },
-         claims: {
-           claim: KZ,
-           claimAll: () => {
-             var ZZ;
-             return KZ(null !== (ZZ = null === IZ || void 0 === IZ ? void 0 : IZ.claimable) && void 0 !== ZZ ? ZZ : [])
-           }
- ... (1 more removed lines; see GitHub link above)
+           if (kh.holders.has(xh)) return null;
+           return kh.holders.add(xh), kh.loaded.catch((() => Eh(hh, bh, Bh, !0)))
+         }(bh, Bh, Vh, hh);
+         if (null !== xh) return xh
+       }
+       return Eh(bh, Bh, Vh, kh, Oh)
+     }
+     async function Eh(hh, bh, Bh, xh) {
+       let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const kh = "string" === typeof hh ? hh : null,
+         Oh = await ih(hh, bh),
+         vh = null === Vh ? null : await Fh(Oh, Bh, Vh);
+       if (null !== vh) return vh;
+       const Zh = await Lh(Oh, kh, Bh),
+         {
+           width: Wh,
+ ... (26 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L2101-L2105` → after: `L494-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L494-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L494-L496) · [Before (L2101-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L2101-L2105)

```diff
-     function pZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(GZ.x);
-       return (0, aZ.useEffect)((() => (0, sZ.d)((() => {
-         fZ((0, GZ.x)())
-       }))), []), ZZ
+     function uh(hh, bh) {
+       const Bh = ch.get(bh);
+       void 0 !== Bh && (!Bh.holders.delete(hh) || Bh.holders.size > 0) || bb(bh)
```

#### 48. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L2115-L2202` → after: `L500-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L500-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/349.js#L500-L514) · [Before (L2115-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/349.js#L2115-L2202)

```diff
-       let {
-         pages: fZ,
-         bodyRef: QZ,
-         innerRef: sZ,
-         tabsRef: GZ,
-         mountedCount: pZ,
-         lastMounted: yZ,
-         placeFocused: rZ
-       } = ZZ;
-       const NZ = (0, aZ.useRef)(new Map),
-         [gZ, IZ] = (0, aZ.useState)(null),
-         CZ = (0, aZ.useRef)(gZ),
-         KZ = (0, aZ.useRef)(0),
-         [vZ, uZ] = (0, aZ.useState)(fZ[0]),
-         qZ = null !== gZ && void 0 !== gZ ? gZ : fZ.includes(vZ) ? vZ : fZ[0],
-         zZ = (0, aZ.useRef)(rZ);
- ... (72 more removed lines; see GitHub link above)
+       const bh = ch.get(hh);
+       void 0 !== bh && bh.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${hh} is shared: releaseHeldImage releases it once its last holder does`) : bb(hh)
+     }
+ 
+     function bb(hh) {
+       var bh;
+       const Bh = ch.get(hh);
+       void 0 !== Bh && (ch.delete(hh), zh.get(Bh.key) === Bh && zh.delete(Bh.key)),
+         function(hh) {
+           const bh = Sh.get(hh);
+           void 0 !== bh && (Sh.delete(hh), (0, oh.n)(bh.bytes.byteLength, bh.decodedBytes, -1))
+         }(hh);
+       const xh = Ih.get(hh);
+       if (xh) return xh.close(), void Ih.delete(hh);
+       null === (bh = dh) || void 0 === bh || bh.f6(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/350.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   45105: (ZZ, fZ, QZ) => {
+   44799: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Wh,
+       f: () => Zh,
+       h: () => nh
+     });
+     var xh = Bh(2647),
+       Vh = Bh(1587),
+       kh = Bh(44411),
+       Oh = Bh(44414),
+       vh = Bh(44431);
+     const Zh = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(hh) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6-L9` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/350.js#L148) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/350.js#L6-L9)

```diff
-       AchievementsMenuBody: () => SZ,
-       AchievementsTabLabel: () => nZ,
-       AchievementsTabShown: () => AZ,
-       default: () => cZ
+       packetTapSource: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L11-L204` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/350.js#L150-L274) · [Before (L11-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/350.js#L11-L204)

```diff
-     QZ(42554);
-     var aZ = QZ(74),
-       sZ = QZ(481),
-       GZ = QZ(1364),
-       pZ = QZ(1509),
-       yZ = QZ(1937),
-       rZ = QZ(44959),
-       NZ = QZ(44955),
-       gZ = QZ(45062),
-       IZ = QZ(45078),
-       CZ = QZ(45036),
-       KZ = QZ(45087),
-       vZ = QZ(45046),
-       uZ = QZ(42612),
-       qZ = QZ(45114),
-       zZ = QZ(39620),
- ... (178 more removed lines; see GitHub link above)
+     var xh = Bh(2678),
+       Vh = Bh(44382),
+       kh = Bh(8378),
+       Oh = Bh(44799),
+       vh = Bh(42390),
+       Zh = Bh(19),
+       Rh = (Bh(1748), Bh(42815), Bh(8389));
+ 
+     function nh(hh) {
+       const bh = hh.host(),
+         Bh = [],
+         xh = [NaN, NaN, NaN];
+       let kh = Number.MAX_SAFE_INTEGER,
+         Oh = !1;
+       if (null !== bh && void 0 !== bh && bh.isCoreRunning)
+         if (bh.api.readPosition(bh.api.localId, xh)) {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/351.js#L4)

```diff
-   45122: (ZZ, fZ, QZ) => {
+   44847: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/351.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/351.js#L6)

```diff
-       BloxdInformation: () => vZ
+       iconPackKib: () => Wh,
+       loadIconPack: () => Zh,
+       packedBlockTexture: () => nh,
+       packedItemSprite: () => oh
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L17` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/351.js#L11-L15) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/351.js#L8-L17)

```diff
-     var aZ = QZ(7695),
-       sZ = QZ(1509),
-       GZ = QZ(74),
-       pZ = QZ(116),
-       yZ = QZ(1909),
-       rZ = QZ(826),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = (0, GZ.lazy)((() => Promise.all([QZ.e(191), QZ.e(708)]).then((() => QZ(10754))))),
-       CZ = (0, GZ.lazy)((() => QZ.e(194).then((() => QZ(10769)))));
+     let xh = null,
+       Vh = null,
+       kh = null;
+     const Oh = new Map,
+       vh = new Set;
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L20-L81` → after: `L18-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L18-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/351.js#L18-L63) · [Before (L20-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/351.js#L20-L81)

```diff
-       return (0, gZ.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, gZ.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, gZ.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, gZ.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, gZ.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, gZ.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (46 more removed lines; see GitHub link above)
+       const hh = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return kh ??= (async () => {
+         const bh = await fetch(`${Bh.p}${hh}`, {
+           priority: "low"
+         });
+         if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
+         const kh = await bh.blob(),
+           Oh = new DataView(await kh.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           vh = JSON.parse(await kh.slice(4, 4 + Oh).text());
+         let Zh = 4 + Oh;
+         const Rh = hh => {
+             const bh = new Map;
+             for (const [Bh, xh] of hh) bh.set(Bh, {
+               start: Zh,
+               end: Zh + xh
+             }), Zh += xh;
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L85-L152` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/351.js#L67) · [Before (L85-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/351.js#L85-L152)

```diff
-       const {
-         t: ZZ
-       } = (0, sZ.J)(), [fZ, QZ] = (0, GZ.useState)("partnersAndCredits"), vZ = {
-         partnersAndCredits: {
-           title: pZ.featureFlags.usePartnerLinks ? ZZ("homePage:partnersAndCredits") : ZZ("homePage:credits"),
-           content: (0, gZ.jsxs)(gZ.Fragment, {
-             children: [(0, gZ.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: pZ.featureFlags.usePartnerLinks ? ZZ("homePage:partnersAndCredits") : ZZ("homePage:credits")
-             }), pZ.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: ZZ("homePage:bloxdIngameRules"),
-           content: (0, gZ.jsxs)(gZ.Fragment, {
-             children: [(0, gZ.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       return null === xh ? 0 : Math.round(xh.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/352.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/352.js#L4-L7)

```diff
-   45128: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       blankPhotoCode: () => rZ,
-       reportBlankPhoto: () => NZ
+   44978: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => zb
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L9-L13` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/352.js#L8-L26) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/352.js#L9-L13)

```diff
-     var aZ = QZ(2379),
-       sZ = QZ(1614),
-       GZ = QZ(116),
-       pZ = QZ(977),
-       yZ = QZ(7320);
+     var xh = Bh(52),
+       Vh = Bh(66),
+       kh = Bh(1326),
+       Oh = Bh.n(kh),
+       vh = Bh(5052),
+       Zh = Bh(42566),
+       Rh = Bh(1467),
+       nh = Bh(39557),
+       oh = Bh(2260),
+       Wh = Bh(44987),
+       Th = Bh(44920),
+       Hh = Bh(1924),
+       th = Bh(1815),
+       fh = Bh(1835),
+       Xh = Bh(44996),
+       Kh = Bh(44911),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L15-L16` → after: `L28-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L28-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/352.js#L28-L113) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/352.js#L15-L16)

```diff
-     function rZ(ZZ, fZ, QZ, aZ, sZ) {
-       return `${ZZ}-${fZ}-${null===QZ?"noloss":QZ>=aZ?"loss_photo":`loss_${(0,yZ.g)(aZ-QZ)}`}-${sZ}`
+     function Ch(hh, bh) {
+       return null !== bh && hh.achName.toLowerCase() === bh.toLowerCase()
+     }
+     var ih = Bh(3812),
+       Yh = Bh(3651),
+       Qh = Bh(1388),
+       Lh = Bh(2150),
+       ph = Bh(45002),
+       dh = Bh(1364);
+ 
+     function Ih(hh) {
+       let {
+         friends: bh,
+         achievementKey: Bh,
+         companion: Vh
+       } = hh;
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L20-L24` → after: `L117-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L117-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/352.js#L117-L2202) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/352.js#L20-L24)

```diff
-       var NZ, gZ;
-       const IZ = (0, GZ.getOperatingSystem)(),
-         CZ = "ios" === IZ ? `ios_${(0,pZ.e)()}` : IZ,
-         KZ = rZ(null !== (NZ = null === (gZ = (0, sZ.ub)().gameRender()) || void 0 === gZ ? void 0 : gZ.renderer) && void 0 !== NZ ? NZ : "unknown", CZ, yZ, QZ, fZ);
-       (0, aZ.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ZZ} times on ${(0,GZ.getBrowserName)()}, then ${fZ}`), KZ)
+       return xh ? Bh ? hh("achievements:otherFriendsHaveOne") : hh("achievements:otherFriendsHaveMany", {
+         count: bh
+       }) : Bh ? hh("achievements:friendsHaveOne") : hh("achievements:friendsHaveMany", {
+         count: bh
+       })
+     }
+ 
+     function Sh(hh) {
+       let {
+         friend: bh
+       } = hh;
+       const Bh = (0, xh.useRef)(null);
+       return (0, xh.useEffect)((() => () => {
+         Yh.e.release(Bh)
+       }), []), (0, dh.jsx)("button", {
+         ref: Bh,
+ ... (2070 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L4)

```diff
-   45787: (ZZ, fZ, QZ) => {
+   45020: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L12` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L6-L9) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => cZ,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => uZ,
-       chromiumMajorOf: () => hZ,
-       pageGpuClass: () => oZ,
-       resetStaleWebGpuOff: () => JZ,
-       scheduleWebGpuOffReset: () => AZ,
-       webGpuOffResetSkip: () => zZ
+       AchievementsMenuBody: () => ph,
+       AchievementsTabCount: () => lh,
+       AchievementsTabShown: () => Qh,
+       default: () => ih
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L14-L25` → after: `L11-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L11-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L11-L47) · [Before (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L14-L25)

```diff
-     var aZ = QZ(481),
-       sZ = QZ(2232),
-       GZ = QZ(957),
-       pZ = QZ(116),
-       yZ = QZ(826),
-       rZ = QZ(796),
-       NZ = QZ(801),
-       gZ = QZ(34),
-       IZ = QZ(781),
-       CZ = QZ(1053),
-       KZ = QZ(1045),
-       vZ = QZ(42254);
+     Bh(42515);
+     var xh = Bh(52),
+       Vh = Bh(429),
+       kh = Bh(1334),
+       Oh = Bh(1467),
+       vh = Bh(1950),
+       Zh = Bh(44890),
+       Rh = Bh(44888),
+       nh = Bh(44978),
+       oh = Bh(44996),
+       Wh = Bh(44951),
+       Th = Bh(45002),
+       Hh = Bh(44958),
+       th = Bh(42568),
+       fh = Bh(45023),
+       Xh = Bh(39554),
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L27-L39` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L49-L51) · [Before (L27-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L27-L39)

```diff
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
-         win_old_chromium: "skip:win_old_chromium",
-         intel_gen9: "skip:intel_gen9",
-         old_intel: "skip:old_intel",
-         gpu_class_verdict: "skip:gpu_class_verdict",
-         webgl_family: "skip:webgl_family",
-         vN: "skip:gpu_class",
-         windows_intel_unprobed: "skip:windows_intel_unprobed",
-         windows_qualcomm: "skip:windows_qualcomm",
-         vega_igpu: "skip:vega_igpu",
-         unread: "skip:unread"
+       claim: async hh => {
+         if (!Zh.achievementClientState.claim(hh)) throw new Error("The claim request wasn't sent");
+         (0, th.invalidatePlayerAchievements)()
```

#### 5. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L41` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L53-L57) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L41)

```diff
-       qZ = 134;
+       claimAll: async () => {
+         if (!Zh.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
+         (0, th.invalidatePlayerAchievements)()
+       }
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L43-L85` → after: `L59-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L59-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L59-L82) · [Before (L43-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L43-L85)

```diff
-     function zZ(ZZ) {
-       if (ZZ.override()) return "override";
-       if (ZZ.heldBack()) return "webgl_holdback";
-       const fZ = ZZ.os();
-       if ("ios" === fZ) return "ios";
-       if ("windows" === fZ) {
-         const fZ = ZZ.chromiumMajor();
-         if (null !== fZ && fZ <= qZ) return "win_old_chromium"
-       }
-       if (!0 === ZZ.stored(IZ.K)) return "intel_gen9";
-       const QZ = ZZ.stored(IZ.N);
-       if (!0 === QZ || ZZ.oldIntelSeen()) return "old_intel";
-       const aZ = ZZ.stored(IZ.I);
-       if ("string" === typeof aZ || !0 === aZ) return "gpu_class_verdict";
-       if (!0 === ZZ.stored(IZ.Q)) return "webgl_family";
-       const sZ = ZZ.gpuClass();
- ... (27 more removed lines; see GitHub link above)
+     function ih() {
+       const hh = (0, Rh.d)(),
+         bh = !0 === hh.hidden;
+       (0, xh.useEffect)((() => {
+         bh && kh.f.openPage(Vh.o.SETTINGS)
+       }), [bh]);
+       const Bh = (0, Rh.g)(),
+         Oh = (0, Th.f)(),
+         [Zh] = (0, xh.useState)(fh.g);
+       (0, xh.useEffect)((() => {
+         (0, vh.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, fh.e)()
+       }), []);
+       const nh = (0, th.usePlayerAchievements)(Bh ? null : Hh.d),
+         oh = (0, Hh.g)("loaded" === nh.status ? nh.response : null, Hh.b);
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L89-L91` → after: `L86-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L86-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L86-L101) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L89-L91)

```diff
-       var ZZ;
-       const fZ = (0, rZ.n)();
-       return "windows" === (0, pZ.getOperatingSystem)() ? null === fZ ? null : (0, GZ.m)(fZ) : (0, GZ.k)(null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.vendor) && void 0 !== ZZ ? ZZ : "")
+       const {
+         t: hh
+       } = (0, Oh.D)();
+       return (0, mh.jsx)(Xh.d, {
+         className: "AchievementsMenu",
+         children: (0, mh.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, mh.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: (0, mh.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: hh("achievements:loadFailed")
+             })
+           })
+         })
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L93` → after: `L103-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L103-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L103-L182) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L93)

```diff
-     const nZ = 2592e6;
+ 
+     function Qh(hh) {
+       let {
+         children: bh
+       } = hh;
+       const {
+         hidden: Bh
+       } = (0, Rh.d)();
+       return !0 === Bh ? null : (0, mh.jsx)(mh.Fragment, {
+         children: bh
+       })
+     }
+     async function Lh(hh) {
+       if (!Zh.achievementClientState.setShowcase(hh)) throw new Error("The showcase request wasn't sent")
+     }
+ 
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L96-L138` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L185) · [Before (L96-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L96-L138)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, vZ.X)(),
-           heldBack: () => CZ.g,
-           os: pZ.getOperatingSystem,
-           chromiumMajor: () => {
-             var ZZ;
-             const fZ = null === (ZZ = navigator.userAgentData) || void 0 === ZZ ? void 0 : ZZ.brands;
-             return hZ(navigator.userAgent, fZ)
-           },
-           stored: ZZ => gZ.j.getItem(ZZ),
-           oldIntelSeen: NZ.n,
-           gpuClass: oZ,
-           androidApp: () => "mobileAndroid" === yZ.siteUsed,
-           gpuNames: rZ.n
-         },
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
- ... (27 more removed lines; see GitHub link above)
+       return Vh && performance.now() - Vh.atMs < xh ? Vh.key : null
```

#### 10. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L144-L154` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/353.js#L189) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/353.js#L144-L154)

```diff
-       bZ || (bZ = !0, setTimeout((() => {
-         try {
-           const ZZ = JZ();
-           null !== ZZ && (0, sZ.g)({
-             id: "device.webgpu_off_reset",
-             value: ZZ
-           })
-         } catch (ZZ) {
-           console.error("The WebGPU setting's off reset failed", ZZ)
-         }
-       }), cZ))
+       Vh = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/354.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/354.js#L4-L6)

```diff
-   45857: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       reportOffGameLoss: () => KZ
+   45031: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       BloxdInformation: () => Hh
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L21` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/354.js#L8-L17) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/354.js#L8-L21)

```diff
-     var aZ = QZ(2409),
-       sZ = QZ(7333),
-       GZ = QZ(7320),
-       pZ = QZ(34),
-       yZ = QZ(1230),
-       rZ = QZ(2379),
-       NZ = QZ(965);
-     const gZ = 5,
-       IZ = "offGameLosses";
-     const CZ = {
-       rust_webgpu: "WebGPU",
-       rust_webgl2: "WebGL",
-       rust_webgl1: "older WebGL"
-     };
+     var xh = Bh(7724),
+       Vh = Bh(1467),
+       kh = Bh(52),
+       Oh = Bh(87),
+       vh = Bh(1924),
+       Zh = Bh(810),
+       Rh = Bh(1835),
+       nh = Bh(1364);
+     const oh = (0, kh.lazy)((() => Promise.all([Bh.e(192), Bh.e(712)]).then((() => Bh(10785))))),
+       Wh = (0, kh.lazy)((() => Bh.e(195).then((() => Bh(10803)))));
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L23-L58` → after: `L19-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L19-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/354.js#L19-L81) · [Before (L23-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/354.js#L23-L58)

```diff
-     function KZ(ZZ) {
-       var fZ;
-       const QZ = (0, yZ.peekVisitSessionId)(),
-         GZ = function() {
-           const ZZ = pZ.m.getItem(IZ);
-           return "string" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.visit) && "number" === typeof ZZ.losses ? {
-             visit: ZZ.visit,
-             losses: ZZ.losses
-           } : null
-         }(),
-         KZ = "lost" === ZZ.what,
-         uZ = KZ ? QZ : null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.visit) && void 0 !== fZ ? fZ : null;
-       if (null === uZ) return;
-       const qZ = ((null === GZ || void 0 === GZ ? void 0 : GZ.visit) === uZ ? GZ.losses : 0) + (KZ ? 1 : 0);
-       if (KZ && pZ.m.setItem(IZ, {
-           visit: uZ,
- ... (20 more removed lines; see GitHub link above)
+     function Th() {
+       return (0, nh.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, nh.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, nh.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, nh.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, nh.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, nh.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L61-L62` → after: `L84-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L84-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/354.js#L84-L152) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/354.js#L61-L62)

```diff
-     function vZ(ZZ) {
-       return "lost" === ZZ.what && void 0 !== ZZ.browserMessage ? (0, GZ.o)(!1, ZZ.browserMessage, "destroyed" === ZZ.reason) : ""
+     function Hh() {
+       const {
+         t: hh
+       } = (0, Vh.D)(), [bh, Bh] = (0, kh.useState)("partnersAndCredits"), Hh = {
+         partnersAndCredits: {
+           title: Oh.featureFlags.usePartnerLinks ? hh("homePage:partnersAndCredits") : hh("homePage:credits"),
+           content: (0, nh.jsxs)(nh.Fragment, {
+             children: [(0, nh.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: Oh.featureFlags.usePartnerLinks ? hh("homePage:partnersAndCredits") : hh("homePage:credits")
+             }), Oh.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: hh("homePage:bloxdIngameRules"),
+           content: (0, nh.jsxs)(nh.Fragment, {
+ ... (53 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/355.js#L4)

```diff
-   54719: (ZZ, fZ, QZ) => {
+   45035: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/355.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/355.js#L6)

```diff
-       default: () => aZ
+       blankPhotoCode: () => Zh,
+       reportBlankPhoto: () => Rh
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L8-L63` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/355.js#L9-L24) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/355.js#L8-L63)

```diff
-     const aZ = {
-       welcome: QZ.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: QZ.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: QZ.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: QZ.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: QZ.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: QZ.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: QZ.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: QZ.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: QZ.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: QZ.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: QZ.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: QZ.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: QZ.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: QZ.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: QZ.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var xh = Bh(2419),
+       Vh = Bh(1594),
+       kh = Bh(87),
+       Oh = Bh(944),
+       vh = Bh(7361);
+ 
+     function Zh(hh, bh, Bh, xh, Vh) {
+       return `${hh}-${bh}-${null===Bh?"noloss":Bh>=xh?"loss_photo":`loss_${(0,vh.g)(xh-Bh)}`}-${Vh}`
+     }
+ 
+     function Rh(hh, bh, Bh, vh) {
+       var Rh, nh;
+       const oh = (0, kh.getOperatingSystem)(),
+         Wh = "ios" === oh ? `ios_${(0,Oh.e)()}` : oh,
+         Th = Zh(null !== (Rh = null === (nh = (0, Vh.Jb)().gameRender()) || void 0 === nh ? void 0 : nh.renderer) && void 0 !== Rh ? Rh : "unknown", Wh, vh, Bh, bh);
+       (0, xh.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${hh} times on ${(0,kh.getBrowserName)()}, then ${bh}`), Th)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   55035: (ZZ, fZ, QZ) => {
+   45694: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/356.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/356.js#L6-L7)

```diff
-       harnessPackFiles: () => pZ,
-       harnessPresetPack: () => yZ
+       RESET_AFTER_PICK_MS: () => ih,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => fh,
+       chromiumMajorOf: () => mh,
+       pageGpuClass: () => wh,
+       resetStaleWebGpuOff: () => Ch,
+       scheduleWebGpuOffReset: () => Qh,
+       webGpuOffResetSkip: () => Kh
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L9-L15` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/356.js#L14-L26) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/356.js#L9-L15)

```diff
-     const aZ = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function sZ(ZZ) {
-       return [{
-         path: "pack.wgsl",
-         source: (await ZZ).default
-       }]
-     }
+     var xh = Bh(429),
+       Vh = Bh(2218),
+       kh = Bh(925),
+       Oh = Bh(87),
+       vh = Bh(810),
+       Zh = Bh(777),
+       Rh = Bh(785),
+       nh = Bh(34),
+       oh = Bh(765),
+       Wh = Bh(6528),
+       Th = Bh(1020),
+       Hh = Bh(1018),
+       th = Bh(42209);
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L17-L52` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/356.js#L28-L42) · [Before (L17-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/356.js#L17-L52)

```diff
-       water: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       sway: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       crack: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       vivid: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
- ... (20 more removed lines; see GitHub link above)
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+         win_old_chromium: "skip:win_old_chromium",
+         intel_gen9: "skip:intel_gen9",
+         old_intel: "skip:old_intel",
+         gpu_class_verdict: "skip:gpu_class_verdict",
+         webgl_family: "skip:webgl_family",
+         Ro: "skip:gpu_class",
+         windows_intel_unprobed: "skip:windows_intel_unprobed",
+         windows_qualcomm: "skip:windows_qualcomm",
+         vega_igpu: "skip:vega_igpu",
+         unread: "skip:unread"
+       },
+       Xh = 134;
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L55-L58` → after: `L45-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L45-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/356.js#L45-L70) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/356.js#L55-L58)

```diff
-       return "swizzle" === ZZ ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: aZ
-       }]) : GZ[ZZ]()
+       if (hh.override()) return "override";
+       if (hh.heldBack()) return "webgl_holdback";
+       const bh = hh.os();
+       if ("ios" === bh) return "ios";
+       if ("windows" === bh) {
+         const bh = hh.chromiumMajor();
+         if (null !== bh && bh <= Xh) return "win_old_chromium"
+       }
+       if (!0 === hh.stored(oh.S)) return "intel_gen9";
+       const Bh = hh.stored(oh.U);
+       if (!0 === Bh || hh.oldIntelSeen()) return "old_intel";
+       const xh = hh.stored(oh.P);
+       if ("string" === typeof xh || !0 === xh) return "gpu_class_verdict";
+       if (!0 === hh.stored(oh._)) return "webgl_family";
+       const Vh = hh.gpuClass();
+       if (null === Vh) return "unknown";
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L60-L67` → after: `L72-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L72-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/356.js#L72-L155) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/356.js#L60-L67)

```diff
-     async function yZ() {
-       const [{
-         checkShaderPackPreset: ZZ
-       }, {
-         loadShaderPackPreset: fZ,
-         toStoredPreset: aZ
-       }] = await Promise.all([QZ.e(357).then((() => QZ(55040))), QZ.e(201).then((() => QZ(10884)))]);
-       return ZZ(new URLSearchParams(location.search)), aZ(await fZ("low"), null, "low")
+ 
+     function mh(hh, bh) {
+       const Bh = null === bh || void 0 === bh ? void 0 : bh.find((hh => {
+         let {
+           brand: bh
+         } = hh;
+         return "Chromium" === bh
+       }));
+       if (void 0 !== Bh) {
+         const hh = Number.parseInt(Bh.version, 10);
+         return Number.isFinite(hh) ? hh : null
+       }
+       if (/\b(Firefox|FxiOS|Edge)\//.test(hh)) return null;
+       const xh = /\bChrome\/(\d+)/.exec(hh);
+       return null === xh ? null : Number.parseInt(xh[1], 10)
+     }
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/357.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/357.js#L4-L7)

```diff
-   55040: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       checkShaderPackPreset: () => sZ,
-       parseShaderPack: () => GZ
+   45762: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       reportOffGameLoss: () => Hh
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L9` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/357.js#L8-L22) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/357.js#L9)

```diff
-     var aZ = QZ(6246);
+     var xh = Bh(2450),
+       Vh = Bh(7378),
+       kh = Bh(7361),
+       Oh = Bh(34),
+       vh = Bh(1189),
+       Zh = Bh(6785),
+       Rh = Bh(2419),
+       nh = Bh(933);
+     const oh = 5,
+       Wh = "offGameLosses";
+     const Th = {
+       rust_webgpu: "WebGPU",
+       rust_webgl2: "WebGL",
+       rust_webgl1: "older WebGL"
+     };
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L12-L15` → after: `L25-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L25-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/357.js#L25-L59) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/357.js#L12-L15)

```diff
-       if (!ZZ.has("shaderPackPreset")) return;
-       if (null === (0, aZ.o)(ZZ)) throw new Error(`Unknown shaderPackPreset "${ZZ.get("shaderPackPreset")}" - use ${aZ.c.join(", ")}`);
-       const fZ = (0, aZ.j)(ZZ);
-       if (void 0 !== fZ) throw new Error(`shaderPackPreset= runs its own pack: drop ${fZ}`)
+       var bh;
+       const Bh = (0, vh.B)(),
+         kh = function() {
+           const hh = Oh.g.getItem(Wh);
+           return "string" === typeof(null === hh || void 0 === hh ? void 0 : hh.visit) && "number" === typeof hh.losses ? {
+             visit: hh.visit,
+             losses: hh.losses
+           } : null
+         }(),
+         Hh = "lost" === hh.what,
+         fh = Hh ? Bh : null !== (bh = null === kh || void 0 === kh ? void 0 : kh.visit) && void 0 !== bh ? bh : null;
+       if (null === fh) return;
+       const Xh = ((null === kh || void 0 === kh ? void 0 : kh.visit) === fh ? kh.losses : 0) + (Hh ? 1 : 0);
+       if (Hh && Oh.g.setItem(Wh, {
+           visit: fh,
+           losses: Xh
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L19-L35` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/357.js#L63) · [Before (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/357.js#L19-L35)

```diff
-       var fZ;
-       const QZ = ZZ.get("shaderPackUrl"),
-         sZ = null !== (fZ = ZZ.get("shaderPackMode")) && void 0 !== fZ ? fZ : "strict";
-       if (null === QZ) {
-         if (ZZ.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== ZZ.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
-       if (! function(ZZ) {
-           return "strict" === ZZ || "allow" === ZZ
-         }(sZ)) throw new Error(`Unknown shaderPackMode "${sZ}" - use strict or allow`);
-       const GZ = (0, aZ.m)(ZZ);
-       if (void 0 !== GZ) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${GZ.trim()}`);
-       return {
-         url: QZ,
-         mode: sZ
- ... (1 more removed lines; see GitHub link above)
+       return "lost" === hh.what && void 0 !== hh.browserMessage ? (0, kh.q)(!1, hh.browserMessage, "destroyed" === hh.reason) : ""
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/358.js#L4)

```diff
-   55093: (ZZ, fZ, QZ) => {
+   54835: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1622-L2088` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/358.js#L9-L63) · [Before (L1622-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/358.js#L1622-L2088)

```diff
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
-       insertSpaceAfterSemicolonInForStatements: !0,
-       insertSpaceBeforeAndAfterBinaryOperators: !0,
-       insertSpaceAfterKeywordsInControlFlowStatements: !0,
-       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
-       insertSpaceBeforeFunctionParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
-       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
-       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
-       insertSpaceAfterTypeAssertion: !1,
- ... (451 more removed lines; see GitHub link above)
+       welcome: Bh.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Bh.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Bh.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Bh.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Bh.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Bh.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Bh.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Bh.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Bh.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Bh.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Bh.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Bh.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Bh.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Bh.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Bh.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: Bh.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L15053` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/359.js#L4-L14) · [Before (L4-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/359.js#L4-L15053)

```diff
-   55095: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => tf,
-       i: () => Wf,
-       l: () => hf,
-       m: () => rZ,
-       o: () => Hf,
-       s: () => NZ,
-       w: () => Cf
-     });
-     var aZ = QZ(55100),
-       sZ = QZ(55104),
-       GZ = QZ(55130);
-     class pZ {
-       constructor(ZZ, fZ, QZ, aZ) {
-         this.state = ZZ, this.pos = fZ, this.explicit = QZ, this.view = aZ, this.abortListeners = [], this.abortOnDocChange = !1
- ... (15034 more removed lines; see GitHub link above)
+   55170: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       harnessPackFiles: () => Oh,
+       harnessPresetPack: () => vh
+     });
+     const xh = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function Vh(hh) {
+       return [{
+         path: "pack.wgsl",
+         source: (await hh).default
+       }]
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L15055-L15416` → after: `L16-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L16-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/359.js#L16-L43) · [Before (L15055-L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/359.js#L15055-L15416)

```diff
- 
-     function CZ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZZ.length,
-         GZ = new KZ(aZ, Array.isArray(fZ) ? fZ : [fZ], QZ);
-       GZ.highlightRange(ZZ.cursor(), aZ, sZ, "", GZ.highlighters), GZ.flush(sZ)
-     }
-     gZ.empty = new gZ([], 2, null);
-     class KZ {
-       constructor(ZZ, fZ, QZ) {
-         this.at = ZZ, this.highlighters = fZ, this.span = QZ, this.class = ""
-       }
-       startSpan(ZZ, fZ) {
-         fZ != this.class && (this.flush(ZZ), ZZ > this.at && (this.at = ZZ), this.class = fZ)
-       }
-       flush(ZZ) {
- ... (346 more removed lines; see GitHub link above)
+     const kh = {
+       water: () => Vh(Promise.resolve().then((function() {
+         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw hh.code = "MODULE_NOT_FOUND", hh
+       }))),
+       sway: () => Vh(Promise.resolve().then((function() {
+         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw hh.code = "MODULE_NOT_FOUND", hh
+       }))),
+       crack: () => Vh(Promise.resolve().then((function() {
+         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw hh.code = "MODULE_NOT_FOUND", hh
+       }))),
+       vivid: () => Vh(Promise.resolve().then((function() {
+         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw hh.code = "MODULE_NOT_FOUND", hh
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L15418-L15526` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/359.js#L45-L46) · [Before (L15418-L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/359.js#L15418-L15526)

```diff
-           from: ZZ.to,
-           insert: " " + aZ[fZ].close
-         }])))
-       };
-       if (1 != ZZ && sZ.some((ZZ => ZZ))) {
-         let ZZ = [];
-         for (let fZ, QZ = 0; QZ < sZ.length; QZ++)
-           if (fZ = sZ[QZ]) {
-             let sZ = aZ[QZ],
-               {
-                 open: GZ,
-                 close: pZ
-               } = fZ;
-             ZZ.push({
-               from: GZ.pos - sZ.open.length,
-               to: GZ.pos + GZ.margin
- ... (93 more removed lines; see GitHub link above)
+           path: "pack.wgsl",
+           source: hh.default
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L15528-L16059` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/359.js#L48-L50) · [Before (L15528-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/359.js#L15528-L16059)

```diff
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (ZZ, fZ) => (QZ, aZ) => ZZ(QZ, aZ) || fZ(QZ, aZ)
-         })
-       }),
-       cZ = pZ.G.define({
-         create: () => kZ.empty,
-         update(ZZ, fZ) {
-           let QZ = fZ.state.facet(JZ),
-             aZ = fZ.annotation(hZ);
-           if (aZ) {
-             let sZ = eZ.fromTransaction(fZ, aZ.selection),
-               GZ = aZ.side,
-               pZ = 0 == GZ ? ZZ.undone : ZZ.done;
-             return pZ = sZ ? MZ(pZ, pZ.length, QZ.minDepth, sZ) : tZ(pZ, fZ.startState.selection), new kZ(0 == GZ ? aZ.rest : pZ, 0 == GZ ? pZ : aZ.rest)
-           }
- ... (516 more removed lines; see GitHub link above)
+           path: "water.wgsl",
+           source: "#define WATER_CLOUDS\n"
+         }]
```

#### 5. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L16061-L16118` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/359.js#L52) · [Before (L16061-L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/359.js#L16061-L16118)

```diff
-       return fZ
-     }
- 
-     function tf(ZZ, fZ, QZ) {
-       if (ZZ.readOnly) return !1;
-       let aZ = [],
-         sZ = [];
-       for (let GZ of Ef(ZZ)) {
-         if (QZ ? GZ.to == ZZ.doc.length : 0 == GZ.from) continue;
-         let fZ = ZZ.doc.lineAt(QZ ? GZ.to + 1 : GZ.from - 1),
-           yZ = fZ.length + 1;
-         if (QZ) {
-           aZ.push({
-             from: GZ.to,
-             to: fZ.to
-           }, {
- ... (42 more removed lines; see GitHub link above)
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L16121-L16185` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/359.js#L55-L58) · [Before (L16121-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/359.js#L16121-L16185)

```diff
-       return fZ => {
-         let {
-           state: QZ,
-           dispatch: aZ
-         } = fZ;
-         if (QZ.readOnly) return !1;
-         let sZ = QZ.changeByRange((fZ => {
-           let {
-             from: aZ,
-             to: sZ
-           } = fZ, GZ = QZ.doc.lineAt(aZ), yZ = !ZZ && aZ == sZ && function(ZZ, fZ) {
-             if (/\(\)|\[\]|\{\}/.test(ZZ.sliceDoc(fZ - 1, fZ + 1))) return {
-               from: fZ,
-               to: fZ
-             };
-             let QZ, aZ = (0, rZ.gb)(ZZ).resolveInner(fZ),
- ... (49 more removed lines; see GitHub link above)
+       return "swizzle" === hh ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: xh
+       }]) : kh[hh]()
```

#### 7. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L16187-L16537` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/359.js#L60-L62) · [Before (L16187-L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/359.js#L16187-L16537)

```diff
-     const Vf = ZZ => {
-         let {
-           state: fZ,
-           dispatch: QZ
-         } = ZZ;
-         return !fZ.readOnly && (QZ(fZ.update(kf(fZ, ((ZZ, QZ) => {
-           QZ.push({
-             from: ZZ.from,
-             insert: fZ.facet(rZ.Z)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       Df = ZZ => {
-         let {
- ... (335 more removed lines; see GitHub link above)
+     async function vh() {
+       const [{
+         checkShaderPackPreset: hh
```

#### 8. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L16539-L17227` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/359.js#L64-L67) · [Before (L16539-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/359.js#L16539-L17227)

```diff
-         key: "Mod-Delete",
-         mac: "Alt-Delete",
-         run: ZZ => Xf(ZZ, !0),
-         preventDefault: !0
-       }, {
-         mac: "Mod-Backspace",
-         run: ZZ => Wf(ZZ, (fZ => {
-           let QZ = ZZ.moveToLineBoundary(fZ, !1).head;
-           return fZ.head > QZ ? QZ : Math.max(0, fZ.head - 1)
-         })),
-         preventDefault: !0
-       }, {
-         mac: "Mod-Delete",
-         run: ZZ => Wf(ZZ, (fZ => {
-           let QZ = ZZ.moveToLineBoundary(fZ, !0).head;
-           return fZ.head < QZ ? QZ : Math.min(ZZ.state.doc.length, fZ.head + 1)
- ... (673 more removed lines; see GitHub link above)
+         loadShaderPackPreset: bh,
+         toStoredPreset: xh
+       }] = await Promise.all([Bh.e(360).then((() => Bh(55173))), Bh.e(202).then((() => Bh(10911)))]);
+       return hh(new URLSearchParams(location.search)), xh(await bh("low"), null, "low")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L28` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/360.js#L4-L7) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/360.js#L4-L28)

```diff
-   55100: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => hf,
-       g: () => dZ,
-       ChangeSet: () => EZ,
-       h: () => Xf,
-       k: () => DZ,
-       n: () => Hf,
-       q: () => FZ,
-       u: () => XZ,
-       w: () => sf,
-       B: () => Of,
-       A: () => Ff,
-       C: () => Uf,
-       E: () => Jf,
-       G: () => jZ,
- ... (9 more removed lines; see GitHub link above)
+   55173: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       checkShaderPackPreset: () => Vh,
+       parseShaderPack: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L30-L31` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/360.js#L9) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/360.js#L30-L31)

```diff
-     let aZ = [],
-       sZ = [];
+     var xh = Bh(6290);
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L34-L100` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/360.js#L12-L15) · [Before (L34-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/360.js#L34-L100)

```diff
-       if (ZZ < 768) return !1;
-       for (let fZ = 0, QZ = aZ.length;;) {
-         let GZ = fZ + QZ >> 1;
-         if (ZZ < aZ[GZ]) QZ = GZ;
-         else {
-           if (!(ZZ >= sZ[GZ])) return !0;
-           fZ = GZ + 1
-         }
-         if (fZ == QZ) return !1
-       }
-     }
- 
-     function pZ(ZZ) {
-       return ZZ >= 127462 && ZZ <= 127487
-     }(() => {
-       let ZZ = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
- ... (51 more removed lines; see GitHub link above)
+       if (!hh.has("shaderPackPreset")) return;
+       if (null === (0, xh.p)(hh)) throw new Error(`Unknown shaderPackPreset "${hh.get("shaderPackPreset")}" - use ${xh.c.join(", ")}`);
+       const bh = (0, xh.i)(hh);
+       if (void 0 !== bh) throw new Error(`shaderPackPreset= runs its own pack: drop ${bh}`)
```

#### 4. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L453-L1067` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/360.js#L20-L24) · [Before (L453-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/360.js#L453-L1067)

```diff
-       let sZ = ZZ.charCodeAt(fZ + 1);
-       return function(ZZ) {
-         return ZZ >= 56320 && ZZ < 57344
-       }(sZ) ? sZ - 56320 + (QZ - 55296 << 10) + 65536 : QZ
-     }
- 
-     function LZ(ZZ) {
-       return ZZ <= 65535 ? String.fromCharCode(ZZ) : (ZZ -= 65536, String.fromCharCode(55296 + (ZZ >> 10), 56320 + (1023 & ZZ)))
-     }
- 
-     function eZ(ZZ) {
-       return ZZ < 65536 ? 1 : 2
-     }
-     const MZ = /\r\n?|\n/;
-     var XZ = function(ZZ) {
-       return ZZ[ZZ.Simple = 0] = "Simple", ZZ[ZZ.TrackDel = 1] = "TrackDel", ZZ[ZZ.TrackBefore = 2] = "TrackBefore", ZZ[ZZ.TrackAfter = 3] = "TrackAfter", ZZ
- ... (599 more removed lines; see GitHub link above)
+       const Bh = hh.get("shaderPackUrl"),
+         Vh = null !== (bh = hh.get("shaderPackMode")) && void 0 !== bh ? bh : "strict";
+       if (null === Bh) {
+         if (hh.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 5. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1070-L2143` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/360.js#L33-L34) · [Before (L1070-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/360.js#L1070-L2143)

```diff
-         create(ZZ) {
-           for (let fZ of aZ) Nf(ZZ, fZ);
-           return ZZ.values[pZ] = yZ(ZZ), 1
-         },
-         update(ZZ, QZ) {
-           if (!lZ(ZZ, GZ)) return 0;
-           let aZ = yZ(ZZ);
-           return fZ.compare(aZ, ZZ.values[pZ]) ? 0 : (ZZ.values[pZ] = aZ, 1)
-         },
-         reconfigure(ZZ, sZ) {
-           let GZ = lZ(ZZ, aZ),
-             rZ = sZ.config.facets[fZ.id],
-             NZ = sZ.facet(fZ);
-           if (rZ && !GZ && TZ(QZ, rZ)) return ZZ.values[pZ] = NZ, 0;
-           let gZ = yZ(ZZ);
-           return fZ.compare(gZ, NZ) ? (ZZ.values[pZ] = NZ, 0) : (ZZ.values[pZ] = gZ, 1)
- ... (1058 more removed lines; see GitHub link above)
+         url: Bh,
+         mode: Vh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/361.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/361.js#L4-L6)

```diff
-   55178: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ
+   55206: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       fetchAndDecode: () => vh,
+       gunzipped: () => Oh,
+       moduleBuild: () => kh,
+       reportDataLoadFailureLater: () => Zh
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L7472` → after: `L11-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L11-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/361.js#L11-L68) · [Before (L8-L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/361.js#L8-L7472)

```diff
-     const aZ = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7449 more removed lines; see GitHub link above)
+     var xh = Bh(423);
+     const Vh = "[bloxd-wasm-client]";
+ 
+     function kh(hh) {
+       const bh = {
+         wasm: "unknown",
+         client: String(xh.c)
+       };
+       try {
+         var Bh;
+         bh.wasm = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.nT()) && void 0 !== Bh ? Bh : bh.wasm
+       } catch {}
+       return bh
+     }
+     async function Oh(hh) {
+       if (hh.length < 2 || 31 !== hh[0] || 139 !== hh[1]) return hh;
+ ... (42 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L9` → after: `L4-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L4-L59) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L4-L9)

```diff
-   55184: (ZZ, fZ, QZ) => {
-     function aZ() {
-       return aZ = Object.assign ? Object.assign.bind() : function(ZZ) {
-         for (var fZ = 1; fZ < arguments.length; fZ++) {
-           var QZ = arguments[fZ];
-           for (var aZ in QZ)({}).hasOwnProperty.call(QZ, aZ) && (ZZ[aZ] = QZ[aZ])
+   55235: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => xx
+     });
+     var xh = Bh(55242),
+       Vh = Bh(55287),
+       kh = Bh(55290),
+       Oh = Bh(52),
+       vh = Bh(66),
+       Zh = Bh(55300),
+       Rh = Bh(55304),
+       nh = Bh(8351),
+       oh = Bh(55311),
+       Wh = Bh(2601),
+       Th = Bh(55318),
+       Hh = Bh(55328),
+ ... (40 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L62-L71) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L12)

```diff
-       }, aZ.apply(null, arguments)
+       }
+       eq(hh) {
+         return this.colour === hh.colour && this.playerName === hh.playerName && this.showName === hh.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14-L16` → after: `L73-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L73-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L73-L154) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L14-L16)

```diff
-     QZ.d(fZ, {
-       e: () => CZ,
-       f: () => yZ
+ 
+     function Ph(hh, bh) {
+       const Bh = [],
+         xh = [];
+       for (const [, Oh] of hh) {
+         const hh = bh - Oh.lastMoved < Dh;
+         if (Bh.push({
+             pos: Oh.head,
+             decoration: dh.e.widget({
+               widget: new yh(Oh.colour, Oh.playerName, hh),
+               side: 1
+             })
+           }), Oh.anchor !== Oh.head) {
+           const hh = Math.min(Oh.anchor, Oh.head),
+             bh = Math.max(Oh.anchor, Oh.head);
+           xh.push({
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18-L32` → after: `L156-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L156-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L156-L257) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L18-L32)

```diff
-     var sZ = !1;
-     try {
-       sZ = "undefined" !== typeof localStorage
-     } catch (vZ) {}
-     var GZ = "undefined" !== typeof process,
-       pZ = sZ && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || GZ && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(ZZ) {
-         return ""
+     const Uh = ph.z.define(),
+       Ah = dh.e.mark({
+         class: "CodeInsertFlash"
+       }),
+       Mh = ph.B.define({
+         create: () => dh.e.none,
+         update(hh, bh) {
+           let Bh = hh.map(bh.changes);
+           for (const xh of bh.effects) xh.is(Uh) && (Bh = xh.value ? dh.e.set(Ah.range(xh.value.from, xh.value.to)) : dh.e.none);
+           return Bh
+         },
+         provide: hh => dh.j.Cb.from(hh)
+       }),
+       Eh = ph.B.define({
+         create: () => !1,
+         update: (hh, bh) => hh || void 0 !== bh.annotation(ph.F.userEvent) && !bh.annotation(ph.F.remote)
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35-L61` → after: `L290-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L290-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L290-L310) · [Before (L35-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L35-L61)

```diff
-     function yZ(ZZ, fZ, QZ, sZ, GZ) {
-       void 0 === sZ && (sZ = {});
-       var pZ = aZ({}, gZ(QZ), sZ),
-         yZ = function(ZZ, fZ, QZ, sZ, GZ) {
-           var pZ = [].concat(fZ),
-             yZ = KZ(ZZ, QZ, sZ),
-             rZ = yZ.compilerHost,
-             NZ = yZ.updateFile,
-             gZ = yZ.deleteFile,
-             IZ = new Map,
-             CZ = 0,
-             vZ = aZ({}, rZ, {
-               getProjectVersion: function() {
-                 return CZ.toString()
-               },
-               getCompilationSettings: function() {
- ... (11 more removed lines; see GitHub link above)
+     function Zb(hh, bh) {
+       const {
+         t: Bh
+       } = (0, vb.D)();
+       (0, ih.h)("CodeEditorInsertText", (xh => {
+         let {
+           text: Vh,
+           focus: kh
+         } = xh;
+         const Oh = hh.current,
+           vh = null !== Oh && void 0 !== Oh && Oh.dom.isConnected ? function(hh, bh) {
+             if (!hb(hh)) return null;
+             const {
+               from: Bh,
+               to: xh
+             } = hh.selection.main, Vh = Bh + bh.length;
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L63-L64` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L312-L313) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L63-L64)

```diff
-               getScriptVersion: function(ZZ) {
-                 return IZ.get(ZZ) || "0"
+               selection: {
+                 anchor: Vh
```

#### 7. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L66` → after: `L315-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L315-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L315-L331) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L66)

```diff
-               writeFile: ZZ.writeFile
+               effects: [dh.j.scrollIntoView(Vh, {
+                 y: "center"
+               }), Uh.of({
+                 from: Bh,
+                 to: Vh
+               })],
+               userEvent: "input"
+             }
+           }(Oh.state, Vh) : null;
+         null !== Oh && null !== vh ? (Oh.dispatch(vh), kh && Oh.focus(), setTimeout((() => {
+           Oh.dom.isConnected && Oh.dispatch({
+             effects: Uh.of(null)
+           })
+         }), 1500)) : (0, Ob.j)(Vh).then((() => {
+           bh({
+             message: Bh("codeEditorWorld:pickCopied", {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L68-L87` → after: `L333-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L333-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L333-L352) · [Before (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L68-L87)

```diff
-             uZ = {
-               languageServiceHost: vZ,
-               updateFile: function(ZZ) {
-                 CZ++, IZ.set(ZZ.fileName, CZ.toString()), pZ.includes(ZZ.fileName) || pZ.push(ZZ.fileName), NZ(ZZ)
-               },
-               deleteFile: function(ZZ) {
-                 CZ++, IZ.set(ZZ.fileName, CZ.toString());
-                 var fZ = pZ.indexOf(ZZ.fileName); - 1 !== fZ && pZ.splice(fZ, 1), gZ(ZZ)
-               }
-             };
-           return uZ
-         }(ZZ, fZ, pZ, QZ, GZ),
-         rZ = yZ.languageServiceHost,
-         NZ = yZ.updateFile,
-         IZ = yZ.deleteFile,
-         CZ = QZ.createLanguageService(rZ),
- ... (4 more removed lines; see GitHub link above)
+             type: "success"
+           })
+         }), (hh => {
+           console.error("Pick could not copy the coordinates", hh), bh({
+             message: Bh("codeEditorWorld:pickPlaceCursor", {
+               coords: Vh
+             }),
+             type: "warning"
+           })
+         }))
+       }))
+     }
+     var Rb = Bh(43051);
+ 
+     function nb(hh, bh) {
+       var Bh;
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L89-L114` → after: `L354-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L354-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L354-L536) · [Before (L89-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: ZZ,
-         languageService: CZ,
-         getSourceFile: function(ZZ) {
-           var fZ;
-           return null == (fZ = CZ.getProgram()) ? void 0 : fZ.getSourceFile(ZZ)
-         },
-         createFile: function(ZZ, fZ) {
-           NZ(QZ.createSourceFile(ZZ, fZ, pZ.target, !1))
-         },
-         updateFile: function(ZZ, fZ, aZ) {
-           var sZ = CZ.getProgram().getSourceFile(ZZ);
-           if (!sZ) throw new Error("Did not find a source file for " + ZZ);
-           var GZ = sZ.text,
-             pZ = null != aZ ? aZ : QZ.createTextSpan(0, GZ.length),
- ... (10 more removed lines; see GitHub link above)
+       if ("FunctionDeclaration" === hh.name || "VariableDeclaration" === hh.name) return hh.getChildren("VariableDefinition");
+       const Vh = "ExpressionStatement" === hh.name ? null === (Bh = hh.getChild("AssignmentExpression")) || void 0 === Bh ? void 0 : Bh.firstChild : null;
+       return "VariableName" === (null === Vh || void 0 === Vh ? void 0 : Vh.name) ? [Vh] : "MemberExpression" === (null === Vh || void 0 === Vh ? void 0 : Vh.name) && "globalThis." === bh(Vh.from, Vh.from + 11) && Vh.lastChild ? [Vh.lastChild] : []
+     }
+     var ob = Bh(42957);
+     const Wb = 3e3;
+ 
+     function Tb(hh) {
+       return hh >= 10 ? 5 * Math.round(hh / 5) : Math.max(1, Math.round(hh))
+     }
+ 
+     function Hb(hh) {
+       return hh < 10 ? Math.round(10 * hh) / 10 : hh < 1e3 ? Math.round(hh) : 100 * Math.round(hh / 100)
+     }
+ 
+     function tb(hh) {
+ ... (167 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L120` → after: `L571-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L571-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L571-L576) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L120)

```diff
-       throw new Error("Method '" + ZZ + "' is not implemented.")
+       let {
+         state: bh,
+         fresh: Bh,
+         errors: xh
+       } = hh;
+       return `WhatRan-${bh}${Bh?" WhatRanFresh":""}${xh>0?" WhatRanErrors":""}`
```

#### 11. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L124-L128` → after: `L580-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L580-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L580-L628) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L124-L128)

```diff
-       return function() {
-         for (var QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
-         var GZ = fZ.apply(void 0, aZ),
-           yZ = "string" === typeof GZ ? GZ.slice(0, 80) + "..." : GZ;
-         return pZ.apply(void 0, ["> " + ZZ].concat(aZ)), pZ("< " + yZ), GZ
+       let {
+         translate: Bh,
+         plainWords: xh
+       } = bh;
+       const Vh = hh.field(db);
+       if (null === Vh) return dh.e.none;
+       const kh = new Map(Vh.map((hh => [hh.callback, hh]))),
+         Oh = (bh, Bh) => hh.sliceDoc(bh, Bh),
+         vh = xh(),
+         Zh = [];
+       for (const {
+           callback: Rh,
+           from: nh,
+           to: oh
+         }
+         of
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L151-L154` → after: `L634-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L634-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L634-L652) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L151-L154)

```diff
-       return {
-         args: [],
-         createDirectory: function() {
-           return rZ("createDirectory")
+       return ph.B.define({
+         create: bh => Fb(bh, hh),
+         update: (bh, Bh) => Bh.state.field(db) !== Bh.startState.field(db, !1) || Bh.docChanged || (0, qh.qb)(Bh.state) !== (0, qh.qb)(Bh.startState) ? Fb(Bh.state, hh) : bh,
+         provide: hh => dh.j.Cb.from(hh)
+       })
+     }
+     var qb = Bh(55284);
+     const zb = "#e45649",
+       cb = "#383a42",
+       Db = "#696c77",
+       jb = "#986801",
+       eb = "#e5e5e6",
+       Gb = "#fafafa",
+       yb = "#eaeaeb",
+       Pb = "#526fff",
+       rb = dh.j.theme({
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L156-L184` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L654-L655) · [Before (L156-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L156-L184)

```diff
-         directoryExists: NZ("directoryExists", (function(fZ) {
-           return Array.from(ZZ.keys()).some((function(ZZ) {
-             return ZZ.startsWith(fZ)
-           }))
-         })),
-         exit: function() {
-           return rZ("exit")
-         },
-         fileExists: NZ("fileExists", (function(fZ) {
-           return ZZ.has(fZ) || ZZ.has(IZ(fZ))
-         })),
-         getCurrentDirectory: function() {
-           return "/"
-         },
-         getDirectories: function() {
-           return []
- ... (13 more removed lines; see GitHub link above)
+         ".cm-content": {
+           caretColor: Pb
```

#### 14. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L186-L189` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L657-L658) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L186-L189)

```diff
-         newLine: "\n",
-         useCaseSensitiveFileNames: !0,
-         write: function() {
-           return rZ("write")
+         ".cm-cursor, .cm-dropCursor": {
+           borderLeftColor: Pb
```

#### 15. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L191-L192` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L660-L661) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L191-L192)

```diff
-         writeFile: function(fZ, QZ) {
-           ZZ.set(fZ, QZ)
+         "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
+           backgroundColor: "#d7d8de"
```

#### 16. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L194-L195` → after: `L663-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L663-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L663-L918) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L194-L195)

```diff
-         deleteFile: function(fZ) {
-           ZZ.delete(fZ)
+         ".cm-panels": {
+           backgroundColor: "#f0f0f1",
+           color: cb
+         },
+         ".cm-panels.cm-panels-top": {
+           borderBottom: "2px solid #d4d4d6"
+         },
+         ".cm-panels.cm-panels-bottom": {
+           borderTop: "2px solid #d4d4d6"
+         },
+         ".cm-searchMatch": {
+           backgroundColor: "#72a1ff40",
+           outline: "1px solid #457dff"
+         },
+         ".cm-searchMatch.cm-searchMatch-selected": {
+           backgroundColor: "#6199ff2f"
+ ... (240 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L201` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L987) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L201)

```diff
-       var sZ = new Map;
+       const xh = (0, ob.k)(hh.kind);
```

#### 18. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L203-L211` → after: `L989-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L989-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L989-L1195) · [Before (L203-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L203-L211)

```diff
-         compilerHost: aZ({}, ZZ, {
-           getCanonicalFileName: function(ZZ) {
-             return ZZ
-           },
-           getDefaultLibFileName: function() {
-             return "/" + QZ.getDefaultLibFileName(fZ)
-           },
-           getNewLine: function() {
-             return ZZ.newLine
+         line: bh,
+         kind: xh ? "error" : "log",
+         anchor: Bh,
+         ...void 0 !== hh.callback ? {
+           callback: hh.callback
+         } : {},
+         text: xh ? (0, xB.e)(hh.text).text : hh.text,
+         raw: hh.text,
+         count: hh.count,
+         lastAt: hh.lastAt,
+         emptyValue: xh && /\b(?:undefined|null)\b/.test(hh.text),
+         entryIds: [hh.id]
+       }
+     }
+ 
+     function tB(hh) {
+ ... (191 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L213-L215` → after: `L1197-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1197-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L1197-L1227) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L213-L215)

```diff
-           getSourceFile: function(aZ, GZ) {
-             var pZ, yZ;
-             return sZ.get(aZ) || (yZ = QZ.createSourceFile(aZ, ZZ.readFile(aZ), null != (pZ = null != GZ ? GZ : fZ.target) ? pZ : gZ(QZ).target, !1), sZ.set(yZ.fileName, yZ), yZ)
+           update(bh, Bh) {
+             let xh = bh;
+             Bh.docChanged && (xh = {
+               ...xh,
+               changes: xh.changes.compose(Bh.changes)
+             });
+             for (const hh of Bh.effects)
+               if (hh.is(iB)) {
+                 const {
+                   runKey: bh,
+                   notes: Vh
+                 } = hh.value, kh = bh !== xh.runKey;
+                 kh && null !== xh.runKey && (xh = {
+                   ...xh,
+                   ran: Bh.state.doc,
+                   changes: ph.ChangeSet.empty(Bh.state.doc.length),
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L217-L219` → after: `L1229-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1229-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L1229-L1239) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L217-L219)

```diff
-           useCaseSensitiveFileNames: function() {
-             return ZZ.useCaseSensitiveFileNames
-           }
+           provide: hh => dh.ob.compute([hh], (bh => {
+             const {
+               openLine: Bh,
+               placed: xh
+             } = bh.field(hh), Vh = xh.find((hh => hh.line === Bh));
+             return Vh ? {
+               pos: bh.doc.line(Vh.lineNow).to,
+               above: !1,
+               create: vh(Vh.line)
+             } : null
+           }))
```

#### 21. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L221-L223` → after: `L1241-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1241-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L1241-L1330) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L221-L223)

```diff
-         updateFile: function(fZ) {
-           var QZ = sZ.has(fZ.fileName);
-           return ZZ.writeFile(fZ.fileName, fZ.text), sZ.set(fZ.fileName, fZ), QZ
+         Oh = new Map;
+ 
+       function vh(hh) {
+         let bh = Oh.get(hh);
+         return bh || (bh = bh => {
+           const Bh = new mB((() => {
+               bh.dispatch({
+                 effects: YB.of(null)
+               })
+             })),
+             xh = bh => {
+               const xh = bh.field(kh).placed.find((bh => bh.line === hh));
+               xh && Bh.show(xh)
+             };
+           return xh(bh.state), {
+             dom: Bh.dom,
+ ... (74 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L225-L227` → after: `L1332-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1332-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/362.js#L1332-L1529) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/362.js#L225-L227)

```diff
-         deleteFile: function(fZ) {
-           var QZ = sZ.has(fZ.fileName);
-           return sZ.delete(fZ.fileName), ZZ.deleteFile(fZ.fileName), QZ
+         initialSpacer: () => new dB(null),
+         domEventHandlers: {
+           mousedown: (hh, bh, Bh) => {
+             const xh = ((hh, bh) => {
+               const {
+                 placed: Bh,
+                 openLine: xh
+               } = hh.state.field(kh), Vh = Bh.find((hh => hh.lineNow === bh));
+               return !!Vh && (hh.dispatch({
+                 effects: YB.of(xh === Vh.line ? null : Vh.line)
+               }), !0)
+             })(hh, hh.state.doc.lineAt(bh.from).number);
+             return xh && Bh.preventDefault(), xh
+           }
+         }
+       })]
+ ... (182 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (733 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L2269` → after: `L4-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L4-L79) · [Before (L4-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L4-L2269)

```diff
-   55206: (ZZ, fZ, QZ) => {
-     var aZ = "/index.js",
-       sZ = {};
-     (ZZ => {
-       var fZ = Object.defineProperty,
-         sZ = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ZZ, QZ) => {
-           for (var aZ in QZ) fZ(ZZ, aZ, {
-             get: QZ[aZ],
-             enumerable: !0
-           })
-         }),
-         GZ = {};
-       sZ(GZ, {
-         ANONYMOUS: () => l8,
-         AccessFlags: () => IG,
-         AssertionLevel: () => JQ,
- ... (2250 more removed lines; see GitHub link above)
+   55242: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => ab,
+       c: () => Yb,
+       e: () => Kb,
+       i: () => Zh,
+       k: () => Nb,
+       l: () => Rh,
+       m: () => Wb
+     });
+     var xh = Bh(55245),
+       Vh = Bh(55253),
+       kh = Bh(55272);
+     class Oh {
+       constructor(hh, bh, Bh, xh) {
+         this.state = hh, this.pos = bh, this.explicit = Bh, this.view = xh, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (60 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2272-L2277` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L83-L89) · [Before (L2272-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2272-L2277)

```diff
-       function CZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (aZ) return aZ
-           }
+     function Rh(hh, bh) {
+       return Bh => {
+         for (let bh = (0, kh.qb)(Bh.state).resolveInner(Bh.pos, -1); bh; bh = bh.parent) {
+           if (hh.indexOf(bh.name) > -1) return null;
+           if (bh.type.isTop) break
+         }
+         return bh(Bh)
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2279-L2284` → after: `L91-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L91-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L91-L127) · [Before (L2279-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2279-L2284)

```diff
- 
-       function KZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = ZZ.length - 1; QZ >= 0; QZ--) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (aZ) return aZ
+     }
+     class nh {
+       constructor(hh, bh, Bh, xh) {
+         this.completion = hh, this.source = bh, this.match = Bh, this.score = xh
+       }
+     }
+ 
+     function oh(hh) {
+       return hh.selection.main.from
+     }
+ 
+     function Wh(hh, bh) {
+       var Bh;
+       let {
+         source: xh
+       } = hh, Vh = bh && "^" != xh[0], kh = "$" != xh[xh.length - 1];
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2286-L2292` → after: `L129-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L129-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L129-L176) · [Before (L2286-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2286-L2292)

```diff
-       }
- 
-       function vZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (void 0 !== aZ) return aZ
+         })),
+         scrollIntoView: !0,
+         userEvent: "input.complete"
+       }
+     }
+     const th = new WeakMap;
+ 
+     function fh(hh) {
+       if (!Array.isArray(hh)) return hh;
+       let bh = th.get(hh);
+       return bh || th.set(hh, bh = Zh(hh)), bh
+     }
+     const Xh = xh.z.define(),
+       Kh = xh.z.define();
+     class mh {
+       constructor(hh) {
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2294-L2299` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L178) · [Before (L2294-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2294-L2299)

```diff
-       }
- 
-       function uZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           if (void 0 !== ZZ) return ZZ
+           return this.ret(Oh, [0, kh])
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2301-L2345` → after: `L180-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L180-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L180-L187) · [Before (L2301-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2301-L2345)

```diff
-       }
- 
-       function qZ(ZZ, fZ, QZ) {
-         let aZ = QZ;
-         if (ZZ) {
-           let QZ = 0;
-           for (const sZ of ZZ) aZ = fZ(aZ, sZ, QZ), QZ++
-         }
-         return aZ
-       }
- 
-       function zZ(ZZ, fZ, QZ) {
-         const aZ = [];
-         oa.assertEqual(ZZ.length, fZ.length);
-         for (let sZ = 0; sZ < ZZ.length; sZ++) aZ.push(QZ(ZZ[sZ], fZ[sZ], sZ));
-         return aZ
- ... (29 more removed lines; see GitHub link above)
+         let vh = hh.indexOf(this.pattern);
+         if (0 == vh) return this.ret(hh.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
+         let Zh = bh.length,
+           Rh = 0;
+         if (vh < 0) {
+           for (let kh = 0, Oh = Math.min(hh.length, 200); kh < Oh && Rh < Zh;) {
+             let Oh = (0, xh.H)(hh, kh);
+             Oh != bh[Rh] && Oh != Bh[Rh] || (Vh[Rh++] = kh), kh += (0, xh.K)(Oh)
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2349-L2361` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L259-L261) · [Before (L2349-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2349-L2361)

```diff
-       function cZ(ZZ, fZ, QZ) {
-         if (void 0 === ZZ) return -1;
-         for (let aZ = QZ ?? 0; aZ < ZZ.length; aZ++)
-           if (fZ(ZZ[aZ], aZ)) return aZ;
-         return -1
-       }
- 
-       function bZ(ZZ, fZ, QZ) {
-         if (void 0 === ZZ) return -1;
-         for (let aZ = QZ ?? ZZ.length - 1; aZ >= 0; aZ--)
-           if (fZ(ZZ[aZ], aZ)) return aZ;
-         return -1
-       }
+     function Ch(hh, bh) {
+       return hh ? bh ? hh + " " + bh : hh : bh
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2363-L2368` → after: `L263-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L263-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L263-L365) · [Before (L2363-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2363-L2368)

```diff
-       function AZ(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++)
-             if (QZ(ZZ[aZ], fZ)) return !0;
-         return !1
+     function ih(hh, bh, Bh, xh, kh, Oh) {
+       let vh, Zh, Rh = hh.textDirection == Vh.h.RTL,
+         nh = Rh,
+         oh = !1,
+         Wh = "top",
+         Th = bh.left - kh.left,
+         Hh = kh.right - bh.right,
+         th = xh.right - xh.left,
+         fh = xh.bottom - xh.top;
+       if (nh && Th < Math.min(th, Hh) ? nh = !1 : !nh && Hh < Math.min(th, Th) && (nh = !0), th <= (nh ? Th : Hh)) vh = Math.max(kh.top, Math.min(Bh.top, kh.bottom - fh)) - bh.top, Zh = Math.min(400, nh ? Th : Hh);
+       else {
+         oh = !0, Zh = Math.min(400, (Rh ? bh.right : kh.right - bh.left) - 30);
+         let hh = kh.bottom - bh.bottom;
+         hh >= fh || hh > bh.top ? vh = Bh.bottom - bh.top : (Wh = "bottom", vh = bh.bottom - Bh.top)
+       }
+       return {
+ ... (87 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2370-L2374` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L367-L368) · [Before (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2370-L2374)

```diff
- 
-       function WZ(ZZ, fZ, QZ) {
-         for (let aZ = QZ ?? 0; aZ < ZZ.length; aZ++)
-           if (AZ(fZ, ZZ.charCodeAt(aZ))) return aZ;
-         return -1
+       mount() {
+         this.updateSel()
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2376-L2383` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L370-L373) · [Before (L2376-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2376-L2383)

```diff
- 
-       function SZ(ZZ, fZ) {
-         let QZ = 0;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             fZ(ZZ[aZ], aZ) && QZ++
-           }
-         return QZ
+       showOptions(hh, bh) {
+         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(hh, bh, this.range)), this.list.addEventListener("scroll", (() => {
+           this.info && this.view.requestMeasure(this.placeInfoReq)
+         }))
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2385-L2398` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L375-L385) · [Before (L2385-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2385-L2398)

```diff
- 
-       function LZ(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           const QZ = ZZ.length;
-           let aZ = 0;
-           for (; aZ < QZ && fZ(ZZ[aZ]);) aZ++;
-           if (aZ < QZ) {
-             const sZ = ZZ.slice(0, aZ);
-             for (aZ++; aZ < QZ;) {
-               const QZ = ZZ[aZ];
-               fZ(QZ) && sZ.push(QZ), aZ++
-             }
-             return sZ
-           }
+       update(hh) {
+         var bh;
+         let Bh = hh.state.field(this.stateField),
+           xh = hh.startState.field(this.stateField);
+         if (this.updateTooltipClass(hh.state), Bh != xh) {
+           let {
+             options: Vh,
+             selected: kh,
+             disabled: Oh
+           } = Bh.open;
+           xh.open && xh.open.options == Vh || (this.range = Qh(Vh.length, kh, hh.state.facet(lh).maxRenderedOptions), this.showOptions(Vh, Bh.id)), this.updateSel(), Oh != (null === (bh = xh.open) || void 0 === bh ? void 0 : bh.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2402-L2406` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L388-L394) · [Before (L2402-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2402-L2406)

```diff
- 
-       function eZ(ZZ, fZ) {
-         let QZ = 0;
-         for (let aZ = 0; aZ < ZZ.length; aZ++) fZ(ZZ[aZ], aZ, ZZ) && (ZZ[QZ] = ZZ[aZ], QZ++);
-         ZZ.length = QZ
+       updateTooltipClass(hh) {
+         let bh = this.tooltipClass(hh);
+         if (bh != this.currentClass) {
+           for (let hh of this.currentClass.split(" ")) hh && this.dom.classList.remove(hh);
+           for (let hh of bh.split(" ")) hh && this.dom.classList.add(hh);
+           this.currentClass = bh
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2408-L2410` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L396-L397) · [Before (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2408-L2410)

```diff
- 
-       function MZ(ZZ) {
-         ZZ.length = 0
+       positioned(hh) {
+         this.space = hh, this.info && this.view.requestMeasure(this.placeInfoReq)
```

#### 14. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2412-L2417` → after: `L399-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L399-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L399-L416) · [Before (L2412-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2412-L2417)

```diff
- 
-       function XZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ) {
-           QZ = [];
-           for (let aZ = 0; aZ < ZZ.length; aZ++) QZ.push(fZ(ZZ[aZ], aZ))
+       updateSel() {
+         let hh = this.view.state.field(this.stateField),
+           bh = hh.open;
+         (bh.selected > -1 && bh.selected < this.range.from || bh.selected >= this.range.to) && (this.range = Qh(bh.options.length, bh.selected, this.view.state.facet(lh).maxRenderedOptions), this.showOptions(bh.options, hh.id));
+         let Bh = this.updateSelectedOption(bh.selected);
+         if (Bh) {
+           this.destroyInfo();
+           let {
+             completion: xh
+           } = bh.options[bh.selected], {
+             info: kh
+           } = xh;
+           if (!kh) return;
+           let Oh = "string" === typeof kh ? document.createTextNode(kh) : kh(xh);
+           if (!Oh) return;
+           "then" in Oh ? Oh.then((bh => {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2421-L2435` → after: `L419-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L419-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L419-L455) · [Before (L2421-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2421-L2435)

```diff
- 
-       function* dZ(ZZ, fZ) {
-         for (const QZ of ZZ) yield fZ(QZ)
-       }
- 
-       function EZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = ZZ[QZ],
-               sZ = fZ(aZ, QZ);
-             if (aZ !== sZ) {
-               const aZ = ZZ.slice(0, QZ);
-               for (aZ.push(sZ), QZ++; QZ < ZZ.length; QZ++) aZ.push(fZ(ZZ[QZ], QZ));
-               return aZ
-             }
+       addInfoPane(hh, bh) {
+         this.destroyInfo();
+         let Bh = this.info = document.createElement("div");
+         if (Bh.className = "cm-tooltip cm-completionInfo", Bh.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != hh.nodeType) Bh.appendChild(hh), this.infoDestroy = null;
+         else {
+           let {
+             dom: bh,
+             destroy: xh
+           } = hh;
+           Bh.appendChild(bh), this.infoDestroy = xh || null
+         }
+         this.dom.appendChild(Bh), this.view.requestMeasure(this.placeInfoReq)
+       }
+       updateSelectedOption(hh) {
+         let bh = null;
+         for (let Bh = this.list.firstChild, xh = this.range.from; Bh; Bh = Bh.nextSibling, xh++) "LI" == Bh.nodeName && Bh.id ? xh == hh ? Bh.hasAttribute("aria-selected") || (Bh.setAttribute("aria-selected", "true"), bh = Bh) : Bh.hasAttribute("aria-selected") && (Bh.removeAttri … [truncated]
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2446` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L458) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2446)

```diff
-         return fZ
+         return xh.top > Math.min(Vh.bottom, bh.bottom) - 10 || xh.bottom < Math.max(Vh.top, bh.top) + 10 ? null : this.view.state.facet(lh).positionInfo(this.view, bh, xh, Bh, Vh, this.dom)
```

#### 17. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2448-L2456` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L460-L461) · [Before (L2448-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2448-L2456)

```diff
- 
-       function iZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             sZ && (QZ = sQ(sZ) ? gf(QZ, sZ) : yf(QZ, sZ))
-           }
-         return QZ ?? NZ
+       placeInfo(hh) {
+         this.info && (hh ? (hh.style && (this.info.style.cssText = hh.style), this.info.className = "cm-tooltip cm-completionInfo " + (hh.class || "")) : this.info.style.cssText = "top: -1e6px")
```

#### 18. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2458-L2464` → after: `L463-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L463-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L463-L482) · [Before (L2458-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2458-L2464)

```diff
- 
-       function HZ(ZZ, fZ) {
-         const QZ = [];
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             sZ && (sQ(sZ) ? gf(QZ, sZ) : QZ.push(sZ))
+       createListBox(hh, bh, Bh) {
+         const xh = document.createElement("ul");
+         xh.id = bh, xh.setAttribute("role", "listbox"), xh.setAttribute("aria-expanded", "true"), xh.setAttribute("aria-label", this.view.state.phrase("Completions")), xh.addEventListener("mousedown", (hh => {
+           hh.target == xh && hh.preventDefault()
+         }));
+         let Vh = null;
+         for (let kh = Bh.from; kh < Bh.to; kh++) {
+           let {
+             completion: Oh,
+             match: vh
+           } = hh[kh], {
+             section: Zh
+           } = Oh;
+           if (Zh) {
+             let hh = "string" == typeof Zh ? Zh : Zh.name;
+             if (hh != Vh && (kh > Bh.from || 0 == Bh.from))
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2466-L2482` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L484-L490) · [Before (L2466-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2466-L2482)

```diff
-         return QZ
-       }
- 
-       function* PZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           ZZ && (yield* ZZ)
-         }
-       }
- 
-       function UZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = ZZ[aZ],
-               GZ = fZ(sZ, aZ);
- ... (1 more removed lines; see GitHub link above)
+           const Rh = xh.appendChild(document.createElement("li"));
+           Rh.id = bh + "-" + kh, Rh.setAttribute("role", "option");
+           let nh = this.optionClass(Oh);
+           nh && (Rh.className = nh);
+           for (let hh of this.optionContent) {
+             let bh = hh(Oh, this.view.state, this.view, vh);
+             bh && Rh.appendChild(bh)
```

#### 20. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2494` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L493) · [Before (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2494)

```diff
-         return QZ
+         return Bh.from && xh.classList.add("cm-completionListIncompleteTop"), Bh.to < hh.length && xh.classList.add("cm-completionListIncompleteBottom"), xh
```

#### 21. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2496-L2504` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L495-L496) · [Before (L2496-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2496-L2504)

```diff
- 
-       function VZ(ZZ, fZ) {
-         const QZ = [];
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             void 0 !== sZ && QZ.push(sZ)
-           }
-         return QZ
+       destroyInfo() {
+         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
```

#### 22. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2506-L2511` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L498-L499) · [Before (L2506-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2506-L2511)

```diff
- 
-       function* DZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           void 0 !== ZZ && (yield ZZ)
-         }
+       destroy() {
+         this.destroyInfo()
```

#### 23. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2514-L2518` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L503-L505) · [Before (L2514-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2514-L2518)

```diff
-       function YZ(ZZ, fZ, QZ) {
-         if (ZZ.has(fZ)) return ZZ.get(fZ);
-         const aZ = QZ();
-         return ZZ.set(fZ, aZ), aZ
-       }
+     function ph(hh, bh) {
+       return Bh => new Lh(Bh, hh, bh)
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2520-L2521` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L507-L512) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2520-L2521)

```diff
-       function OZ(ZZ, fZ) {
-         return !ZZ.has(fZ) && (ZZ.add(fZ), !0)
+     function dh(hh) {
+       return 100 * (hh.boost || 0) + (hh.apply ? 10 : 0) + (hh.info ? 5 : 0) + (hh.type ? 1 : 0)
+     }
+     class Ih {
+       constructor(hh, bh, Bh, xh, Vh, kh) {
+         this.options = hh, this.attrs = bh, this.tooltip = Bh, this.timestamp = xh, this.selected = Vh, this.disabled = kh
```

#### 25. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2523-L2525` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L514-L515) · [Before (L2523-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2523-L2525)

```diff
- 
-       function* FZ(ZZ) {
-         yield ZZ
+       setSelected(hh, bh) {
+         return hh == this.selected || hh >= this.options.length ? this : new Ih(this.options, Nh(bh, hh), this.tooltip, this.timestamp, hh, this.disabled)
```

#### 26. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2527-L2543` → after: `L517-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L517-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L517-L566) · [Before (L2527-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2527-L2543)

```diff
- 
-       function TZ(ZZ, fZ, QZ) {
-         let aZ;
-         if (void 0 !== ZZ) {
-           aZ = [];
-           const sZ = ZZ.length;
-           let GZ, pZ, yZ = 0,
-             rZ = 0;
-           for (; yZ < sZ;) {
-             for (; rZ < sZ;) {
-               if (pZ = fZ(ZZ[rZ], rZ), 0 === rZ) GZ = pZ;
-               else if (pZ !== GZ) break;
-               rZ++
-             }
-             if (yZ < rZ) {
-               const fZ = QZ(ZZ.slice(yZ, rZ), GZ, yZ, rZ);
- ... (1 more removed lines; see GitHub link above)
+       static build(hh, bh, Bh, xh, Vh, kh) {
+         if (xh && !kh && hh.some((hh => hh.isPending))) return xh.setDisabled();
+         let Oh = function(hh, bh) {
+           let Bh = [],
+             xh = null,
+             Vh = null,
+             kh = hh => {
+               Bh.push(hh);
+               let {
+                 section: bh
+               } = hh.completion;
+               if (bh) {
+                 xh || (xh = []);
+                 let hh = "string" == typeof bh ? bh : bh.name;
+                 xh.some((bh => bh.name == hh)) || xh.push("string" == typeof bh ? {
+                   name: hh
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2548` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L588-L592) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2548)

```diff
-         return aZ
+         return new Ih(Oh, Nh(Bh, vh), {
+           pos: hh.reduce(((hh, bh) => bh.hasResult() ? Math.min(hh, bh.from) : hh), 1e8),
+           create: jh,
+           above: Vh.aboveCursor
+         }, xh ? xh.timestamp : Date.now(), vh, !1)
```

#### 28. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2550-L2557` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L594-L598) · [Before (L2550-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2550-L2557)

```diff
- 
-       function RZ(ZZ, fZ) {
-         if (void 0 === ZZ) return;
-         const QZ = new Map;
-         return ZZ.forEach(((ZZ, aZ) => {
-           const [sZ, GZ] = fZ(aZ, ZZ);
-           QZ.set(sZ, GZ)
-         })), QZ
+       map(hh) {
+         return new Ih(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: hh.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
```

#### 29. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2559-L2566` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L600-L601) · [Before (L2559-L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2559-L2566)

```diff
- 
-       function mZ(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           if (void 0 === fZ) return ZZ.length > 0;
-           for (let QZ = 0; QZ < ZZ.length; QZ++)
-             if (fZ(ZZ[QZ])) return !0
-         }
-         return !1
+       setDisabled() {
+         return new Ih(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
```

#### 30. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2568-L2572` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L603-L606) · [Before (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2568-L2572)

```diff
- 
-       function lZ(ZZ, fZ, QZ) {
-         let aZ;
-         for (let sZ = 0; sZ < ZZ.length; sZ++) fZ(ZZ[sZ]) ? aZ = void 0 === aZ ? sZ : aZ : void 0 !== aZ && (QZ(aZ, sZ), aZ = void 0);
-         void 0 !== aZ && QZ(aZ, ZZ.length)
+     }
+     class Jh {
+       constructor(hh, bh, Bh) {
+         this.active = hh, this.id = bh, this.open = Bh
```

#### 31. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2574-L2576` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L608-L609) · [Before (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2574-L2576)

```diff
- 
-       function xZ(ZZ, fZ) {
-         return void 0 === fZ || 0 === fZ.length ? ZZ : void 0 === ZZ || 0 === ZZ.length ? fZ : [...ZZ, ...fZ]
+       static start() {
+         return new Jh(gh, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
```

#### 32. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2579` → after: `L644-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L644-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L644-L681) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2579)

```diff
-       function wZ(ZZ, fZ) {
+     function Nh(hh, bh) {
+       let Bh = {
+         "aria-autocomplete": "list",
+         "aria-haspopup": "listbox",
+         "aria-controls": hh
+       };
+       return bh > -1 && (Bh["aria-activedescendant"] = hh + "-" + bh), Bh
+     }
+     const gh = [];
+ 
+     function Fh(hh, bh) {
+       if (hh.isUserEvent("input.complete")) {
+         let Bh = hh.annotation(Th);
+         if (Bh && bh.activateOnCompletion(Bh)) return 12
+       }
+       let Bh = hh.isUserEvent("input.type");
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2582-L2584` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L684-L685) · [Before (L2582-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2582-L2584)

```diff
- 
-       function jZ(ZZ) {
-         return ZZ.map(wZ)
+       updateFor(hh, bh) {
+         return this.map(hh.changes)
```

#### 34. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2586-L2599` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L687-L688) · [Before (L2586-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2586-L2599)

```diff
- 
-       function BZ(ZZ, fZ, QZ) {
-         const aZ = jZ(ZZ);
-         ! function(ZZ, fZ, QZ) {
-           fZ.sort(((fZ, aZ) => QZ(ZZ[fZ], ZZ[aZ]) || SQ(fZ, aZ)))
-         }(ZZ, aZ, QZ);
-         let sZ = ZZ[aZ[0]];
-         const GZ = [aZ[0]];
-         for (let pZ = 1; pZ < aZ.length; pZ++) {
-           const QZ = aZ[pZ],
-             yZ = ZZ[QZ];
-           fZ(sZ, yZ) || (GZ.push(QZ), sZ = yZ)
-         }
-         return GZ.sort(), GZ.map((fZ => ZZ[fZ]))
+       map(hh) {
+         return this
```

#### 35. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2601-L2607` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L690-L691) · [Before (L2601-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2601-L2607)

```diff
- 
-       function Zf(ZZ, fZ, QZ) {
-         return 0 === ZZ.length ? [] : 1 === ZZ.length ? ZZ.slice() : QZ ? BZ(ZZ, fZ, QZ) : function(ZZ, fZ) {
-           const QZ = [];
-           for (let aZ = 0; aZ < ZZ.length; aZ++) If(QZ, ZZ[aZ], fZ);
-           return QZ
-         }(ZZ, fZ)
+       touches(hh) {
+         return hh.changes.touchesRange(oh(hh.state))
```

#### 36. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2609-L2611` → after: `L693-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L693-L696) · [Before (L2609-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2609-L2611)

```diff
- 
-       function ff() {
-         return []
+     }
+     class qh extends sh {
+       constructor(hh, bh, Bh, xh, Vh, kh) {
+         super(hh, 3, bh), this.limit = Bh, this.result = xh, this.from = Vh, this.to = kh
```

#### 37. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2613-L2625` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L698-L699) · [Before (L2613-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2613-L2625)

```diff
- 
-       function Qf(ZZ, fZ, QZ, aZ, sZ) {
-         if (0 === ZZ.length) return ZZ.push(fZ), !0;
-         const GZ = ef(ZZ, fZ, vQ, QZ);
-         if (GZ < 0) {
-           if (aZ && !sZ) {
-             const QZ = ~GZ;
-             if (QZ > 0 && aZ(fZ, ZZ[QZ - 1])) return !1;
-             if (QZ < ZZ.length && aZ(fZ, ZZ[QZ])) return ZZ.splice(QZ, 1, fZ), !0
-           }
-           return ZZ.splice(~GZ, 0, fZ), !0
-         }
-         return !!sZ && (ZZ.splice(GZ, 0, fZ), !0)
+       hasResult() {
+         return !0
```

#### 38. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2628-L2640` → after: `L734-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L734-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L734-L836) · [Before (L2628-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2628-L2640)

```diff
-       function af(ZZ, fZ, QZ) {
-         return function(ZZ, fZ) {
-           if (0 === ZZ.length) return NZ;
-           let QZ = ZZ[0];
-           const aZ = [QZ];
-           for (let sZ = 1; sZ < ZZ.length; sZ++) {
-             const GZ = ZZ[sZ];
-             switch (fZ(GZ, QZ)) {
-               case !0:
-               case 0:
-                 continue;
-               case -1:
-                 return oa.fail("Array is unsorted.")
+     function Dh(hh, bh) {
+       const Bh = bh.completion.apply || bh.completion.label;
+       let xh = hh.state.field(ch).active.find((hh => hh.source == bh.source));
+       return xh instanceof qh && ("string" == typeof Bh ? hh.dispatch({
+         ...Hh(hh.state, Bh, xh.from, xh.to),
+         annotations: Th.of(bh.completion)
+       }) : Bh(hh, bh.completion, xh.from, xh.to), !0)
+     }
+     const jh = ph(ch, Dh);
+ 
+     function eh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
+       return Bh => {
+         let xh = Bh.state.field(ch, !1);
+         if (!xh || !xh.open || xh.open.disabled || Date.now() - xh.open.timestamp < Bh.state.facet(lh).interactionDelay) return !1;
+         let kh, Oh = 1;
+ ... (87 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2642` → after: `L838-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L838-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L838-L984) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2642)

```diff
-             aZ.push(QZ = GZ)
+             let Oh = xh.active.find((hh => hh.source == kh.active.source));
+             if (Oh && Oh.isPending)
+               if (null == kh.done) {
+                 let hh = new sh(kh.active.source, 0);
+                 for (let bh of kh.updates) hh = hh.update(bh, Bh);
+                 hh.isPending || bh.push(hh)
+               } else this.startQuery(Oh)
+           }(bh.length || xh.open && xh.open.disabled) && this.view.dispatch({
+             effects: zh.of(bh)
+           })
+         }
+       }, {
+         eventHandlers: {
+           blur(hh) {
+             let bh = this.view.state.field(ch, !1);
+             if (bh && bh.tooltip && this.view.state.facet(lh).closeOnBlur) {
+ ... (131 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2644-L2654` → after: `L986-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L986-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L986-L1077) · [Before (L2644-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2644-L2654)

```diff
-           return aZ
-         }(Kf(ZZ, fZ), QZ ?? fZ ?? EQ)
-       }
- 
-       function sf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (void 0 === ZZ || void 0 === fZ) return ZZ === fZ;
-         if (ZZ.length !== fZ.length) return !1;
-         for (let aZ = 0; aZ < ZZ.length; aZ++)
-           if (!QZ(ZZ[aZ], fZ[aZ], aZ)) return !1;
-         return !0
+         },
+         ".cm-completionIcon-class": {
+           "&:after": {
+             content: "'\u25cb'"
+           }
+         },
+         ".cm-completionIcon-interface": {
+           "&:after": {
+             content: "'\u25cc'"
+           }
+         },
+         ".cm-completionIcon-variable": {
+           "&:after": {
+             content: "'\ud835\udc65'"
+           }
+         },
+ ... (76 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2656-L2662` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1079-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1079-L1103) · [Before (L2656-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2656-L2662)

```diff
- 
-       function Gf(ZZ) {
-         let fZ;
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = ZZ[QZ];
-             (fZ ?? !aZ) && (fZ ?? (fZ = ZZ.slice(0, QZ)), aZ && fZ.push(aZ))
+       static parse(hh) {
+         let bh, Bh = [],
+           xh = [],
+           Vh = [];
+         for (let kh of hh.split(/\r\n?|\n/)) {
+           for (; bh = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(kh);) {
+             let hh = bh[1] ? +bh[1] : null,
+               Oh = bh[2] || bh[3] || "",
+               vh = -1,
+               Zh = Oh.replace(/\\[{}]/g, (hh => hh[1]));
+             for (let bh = 0; bh < Bh.length; bh++)(null != hh ? Bh[bh].seq == hh : Zh && Bh[bh].name == Zh) && (vh = bh);
+             if (vh < 0) {
+               let bh = 0;
+               for (; bh < Bh.length && (null == hh || null != Bh[bh].seq && Bh[bh].seq < hh);) bh++;
+               Bh.splice(bh, 0, {
+                 seq: hh,
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2664` → after: `L1105-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1105-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1105-L1110) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2664)

```diff
-         return fZ ?? ZZ
+           kh = kh.replace(/\\([{}])/g, ((hh, bh, Bh) => {
+             for (let kh of Vh) kh.line == xh.length && kh.from > Bh && (kh.from--, kh.to--);
+             return bh
+           })), xh.push(kh)
+         }
+         return new uh(xh, Vh)
```

#### 43. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2666-L2679` → after: `L1112-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1112-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1112-L1120) · [Before (L2666-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2666-L2679)

```diff
- 
-       function pf(ZZ, fZ, QZ) {
-         if (!fZ || !ZZ || 0 === fZ.length || 0 === ZZ.length) return fZ;
-         const aZ = [];
-         ZZ: for (let sZ = 0, GZ = 0; GZ < fZ.length; GZ++) {
-           GZ > 0 && oa.assertGreaterThanOrEqual(QZ(fZ[GZ], fZ[GZ - 1]), 0);
-           fZ: for (const pZ = sZ; sZ < ZZ.length; sZ++) switch (sZ > pZ && oa.assertGreaterThanOrEqual(QZ(ZZ[sZ], ZZ[sZ - 1]), 0), QZ(fZ[GZ], ZZ[sZ])) {
-             case -1:
-               aZ.push(fZ[GZ]);
-               continue ZZ;
-             case 0:
-               continue ZZ;
-             case 1:
-               continue fZ
+     }
+     let hb = Vh.e.widget({
+         widget: new class extends Vh.t {
+           toDOM() {
+             let hh = document.createElement("span");
+             return hh.className = "cm-snippetFieldPosition", hh
+           }
+           ignoreEvent() {
+             return !1
```

#### 44. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2682` → after: `L1123-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1123-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1123-L1129) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2682)

```diff
-         return aZ
+       }),
+       bb = Vh.e.mark({
+         class: "cm-snippetField"
+       });
+     class Bb {
+       constructor(hh, bh) {
+         this.eW = hh, this.active = bh, this.deco = Vh.e.set(hh.map((hh => (hh.from == hh.to ? hb : bb).range(hh.from, hh.to))), !0)
```

#### 45. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2684-L2686` → after: `L1131-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1131-L1138) · [Before (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2684-L2686)

```diff
- 
-       function yf(ZZ, fZ) {
-         return void 0 === fZ ? ZZ : void 0 === ZZ ? [fZ] : (ZZ.push(fZ), ZZ)
+       map(hh) {
+         let bh = [];
+         for (let Bh of this.eW) {
+           let xh = Bh.map(hh);
+           if (!xh) return null;
+           bh.push(xh)
+         }
+         return new Bb(bh, this.active)
```

#### 46. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2688-L2690` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1140-L1141) · [Before (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2688-L2690)

```diff
- 
-       function rf(ZZ, fZ) {
-         return void 0 === ZZ ? fZ : void 0 === fZ ? ZZ : sQ(ZZ) ? sQ(fZ) ? xZ(ZZ, fZ) : yf(ZZ, fZ) : sQ(fZ) ? yf(fZ, ZZ) : [ZZ, fZ]
+       selectionInsideField(hh) {
+         return hh.eW.every((hh => this.eW.some((bh => bh.field == this.active && bh.from <= hh.from && bh.to >= hh.to))))
```

#### 47. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2693-L2694` → after: `L1160-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1160-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1160-L1186) · [Before (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2693-L2694)

```diff
-       function Nf(ZZ, fZ) {
-         return fZ < 0 ? ZZ.length + fZ : fZ
+     function Ob(hh, bh) {
+       return xh.j.create(hh.filter((hh => hh.field == bh)).map((hh => xh.j.range(hh.from, hh.to))))
+     }
+ 
+     function vb(hh) {
+       let bh = uh.parse(hh);
+       return (hh, Bh, Vh, kh) => {
+         let {
+           text: Oh,
+           eW: vh
+         } = bh.instantiate(hh.state, Vh), {
+           main: Zh
+         } = hh.state.selection, Rh = {
+           changes: {
+             from: Vh,
+             to: kh == Zh.from ? Zh.to : kh,
+ ... (11 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2697-L2701` → after: `L1190-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1190-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1190-L1272) · [Before (L2697-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2697-L2701)

```diff
-       function gf(ZZ, fZ, QZ, aZ) {
-         if (void 0 === fZ || 0 === fZ.length) return ZZ;
-         if (void 0 === ZZ) return fZ.slice(QZ, aZ);
-         QZ = void 0 === QZ ? 0 : Nf(fZ, QZ), aZ = void 0 === aZ ? fZ.length : Nf(fZ, aZ);
-         for (let sZ = QZ; sZ < aZ && sZ < fZ.length; sZ++) void 0 !== fZ[sZ] && ZZ.push(fZ[sZ]);
+     function Zb(hh) {
+       return bh => {
+         let {
+           state: Bh,
+           dispatch: xh
+         } = bh, Vh = Bh.field(kb, !1);
+         if (!Vh || hh < 0 && 0 == Vh.active) return !1;
+         let kh = Vh.active + hh,
+           Oh = hh > 0 && !Vh.eW.some((bh => bh.field == kh + hh));
+         return xh(Bh.update({
+           selection: Ob(Vh.eW, kh),
+           effects: xb.of(Oh ? null : new Bb(Vh.eW, kh)),
+           scrollIntoView: !0
+         })), !0
+       }
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2705-L2706` → after: `L1591-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1591-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1591-L1655) · [Before (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2705-L2706)

```diff
-       function If(ZZ, fZ, QZ) {
-         return !AZ(ZZ, fZ, QZ) && (ZZ.push(fZ), !0)
+     function Rh() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Zh, Oh.of(Object.assign({
+         generatedID: Math.floor(1e9 * Math.random()).toString(36)
+       }, hh))]
+     }
+ 
+     function nh(hh, bh) {
+       let {
+         version: Bh,
+         unconfirmed: Rh
+       } = hh.field(Zh), {
+         clientID: nh
+       } = hh.facet(Oh);
+       Bh += bh.length;
+       let oh = [],
+ ... (49 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2708-L2710` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1657-L1658) · [Before (L2708-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2708-L2710)

```diff
- 
-       function Cf(ZZ, fZ, QZ) {
-         return void 0 !== ZZ ? (If(ZZ, fZ, QZ), ZZ) : [fZ]
+       get context() {
+         return this.curContext ? this.curContext.context : null
```

#### 51. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2712-L2714` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1660-L1661) · [Before (L2712-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2712-L2714)

```diff
- 
-       function Kf(ZZ, fZ) {
-         return 0 === ZZ.length ? NZ : ZZ.slice().sort(fZ)
+       pushState(hh, bh) {
+         this.stack.push(this.state, bh, this.bufferBase + this.buffer.length), this.state = hh
```

#### 52. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2716-L2718` → after: `L1663-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1663-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1663-L1714) · [Before (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2716-L2718)

```diff
- 
-       function* vf(ZZ) {
-         for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) yield ZZ[fZ]
+       reduce(hh) {
+         var bh;
+         let Bh = hh >> 19,
+           xh = 65535 & hh,
+           {
+             parser: Vh
+           } = this.p,
+           kh = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
+           Oh = Vh.dynamicPrecedence(xh);
+         if (Oh && (this.score += Oh), 0 == Bh) return this.pushState(Vh.getGoto(this.state, xh, !0), this.reducePos), xh < Vh.minRepeatTerm && this.storeNode(xh, this.reducePos, this.reducePos, kh ? 8 : 4, !0), void this.reduceContext(xh, this.reducePos);
+         let vh = this.stack.length - 3 * (Bh - 1) - (262144 & hh ? 6 : 0),
+           Zh = vh ? this.stack[vh - 2] : this.p.eW[0].from,
+           Rh = this.reducePos - Zh;
+         Rh >= 2e3 && !(null === (bh = this.p.parser.nodeSet.types[xh]) || void 0 === bh ? void 0 : bh.isAnonymous) && (Zh == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Rh) : this.p.lastBigReductionSize < Rh && (this.p.bigReductionCou … [truncated]
+         let nh = vh ? this.stack[vh - 1] : 0,
+           oh = this.bufferBase + this.buffer.length - nh;
+ ... (36 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2720-L2724` → after: `L1716-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1716-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1716-L1769) · [Before (L2720-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2720-L2724)

```diff
- 
-       function uf(ZZ, fZ, QZ, aZ) {
-         for (; QZ < aZ;) {
-           if (ZZ[QZ] !== fZ[QZ]) return !1;
-           QZ++
+       shift(hh, bh, Bh, xh) {
+         if (131072 & hh) this.pushState(65535 & hh, this.pos);
+         else if (0 == (262144 & hh)) {
+           let Vh = hh,
+             {
+               parser: kh
+             } = this.p;
+           this.pos = xh;
+           let Oh = kh.stateFlag(Vh, 1);
+           !Oh && (xh > Bh || bh <= kh.maxNode) && (this.reducePos = xh), this.pushState(Vh, Oh ? Bh : Math.min(Bh, this.reducePos)), this.shiftContext(bh, Bh), bh <= kh.maxNode && this.buffer.push(bh, Bh, xh, 4)
+         } else this.pos = xh, this.shiftContext(bh, Bh), bh <= this.p.parser.maxNode && this.buffer.push(bh, Bh, xh, 4)
+       }
+       apply(hh, bh, Bh, xh) {
+         65536 & hh ? this.reduce(hh) : this.shift(hh, bh, Bh, xh)
+       }
+       useNode(hh, bh) {
+ ... (38 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2726` → after: `L1771-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1771-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1771-L1778) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2726)

```diff
-         return !0
+         let Bh = [];
+         for (let xh = 0; xh < bh.length && Bh.length < 4; xh += 2) {
+           let hh = bh[xh + 1];
+           if (hh == this.state) continue;
+           let Vh = this.split();
+           Vh.pushState(hh, this.pos), Vh.storeNode(0, Vh.pos, Vh.pos, 4, !0), Vh.shiftContext(bh[xh], this.pos), Vh.reducePos = this.pos, Vh.score -= 200, Bh.push(Vh)
+         }
+         return Bh
```

#### 55. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2728-L2733` → after: `L1780-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1780-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1780-L1796) · [Before (L2728-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2728-L2733)

```diff
-       var qf = Array.prototype.at ? (ZZ, fZ) => null == ZZ ? void 0 : ZZ.at(fZ) : (ZZ, fZ) => {
-         if (void 0 !== ZZ && (fZ = Nf(ZZ, fZ)) < ZZ.length) return ZZ[fZ]
-       };
- 
-       function zf(ZZ) {
-         return void 0 === ZZ || 0 === ZZ.length ? void 0 : ZZ[0]
+       forceReduce() {
+         let {
+           parser: hh
+         } = this.p, bh = hh.stateSlot(this.state, 5);
+         if (0 == (65536 & bh)) return !1;
+         if (!hh.validAction(this.state, bh)) {
+           let Bh = bh >> 19,
+             xh = 65535 & bh,
+             Vh = this.stack.length - 3 * Bh;
+           if (Vh < 0 || hh.getGoto(this.stack[Vh], xh, !1) < 0) {
+             let hh = this.findForcedReduction();
+             if (null == hh) return !1;
+             bh = hh
+           }
+           this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2735-L2738` → after: `L1798-L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1798-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1798-L1817) · [Before (L2735-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2735-L2738)

```diff
- 
-       function hf(ZZ) {
-         if (void 0 !== ZZ)
-           for (const fZ of ZZ) return fZ
+       findForcedReduction() {
+         let {
+           parser: hh
+         } = this.p, bh = [], Bh = (xh, Vh) => {
+           if (!bh.includes(xh)) return bh.push(xh), hh.allActions(xh, (bh => {
+             if (393216 & bh);
+             else if (65536 & bh) {
+               let Bh = (bh >> 19) - Vh;
+               if (Bh > 1) {
+                 let xh = 65535 & bh,
+                   Vh = this.stack.length - 3 * Bh;
+                 if (Vh >= 0 && hh.getGoto(this.stack[Vh], xh, !1) >= 0) return Bh << 19 | 65536 | xh
+               }
+             } else {
+               let hh = Bh(bh, Vh + 1);
+               if (null != hh) return hh
+ ... (4 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2740-L2742` → after: `L1819-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1819-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1819-L1824) · [Before (L2740-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2740-L2742)

```diff
- 
-       function of(ZZ) {
-         return oa.assert(0 !== ZZ.length), ZZ[0]
+       forceAll() {
+         for (; !this.p.parser.stateFlag(this.state, 2);)
+           if (!this.forceReduce()) {
+             this.storeNode(0, this.pos, this.pos, 4, !0);
+             break
+           } return this
```

#### 58. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2744-L2747` → after: `L1826-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1826-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1826-L1831) · [Before (L2744-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2744-L2747)

```diff
- 
-       function nf(ZZ) {
-         for (const fZ of ZZ) return fZ;
-         oa.fail("iterator is empty")
+       get deadEnd() {
+         if (3 != this.stack.length) return !1;
+         let {
+           parser: hh
+         } = this.p;
+         return 65535 == hh.data[hh.stateSlot(this.state, 1)] && !hh.stateSlot(this.state, 4)
```

#### 59. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2749-L2751` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1833-L1834) · [Before (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2749-L2751)

```diff
- 
-       function Jf(ZZ) {
-         return void 0 === ZZ || 0 === ZZ.length ? void 0 : ZZ[ZZ.length - 1]
+       restart() {
+         this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
```

#### 60. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2753-L2755` → after: `L1836-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1836-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1836-L1840) · [Before (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2753-L2755)

```diff
- 
-       function bf(ZZ) {
-         return oa.assert(0 !== ZZ.length), ZZ[ZZ.length - 1]
+       sameState(hh) {
+         if (this.state != hh.state || this.stack.length != hh.stack.length) return !1;
+         for (let bh = 0; bh < this.stack.length; bh += 3)
+           if (this.stack[bh] != hh.stack[bh]) return !1;
+         return !0
```

#### 61. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2757-L2759` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1842-L1843) · [Before (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2757-L2759)

```diff
- 
-       function Af(ZZ) {
-         return void 0 !== ZZ && 1 === ZZ.length ? ZZ[0] : void 0
+       get parser() {
+         return this.p.parser
```

#### 62. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2761-L2763` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1845-L1846) · [Before (L2761-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2761-L2763)

```diff
- 
-       function Wf(ZZ) {
-         return oa.checkDefined(Af(ZZ))
+       dialectEnabled(hh) {
+         return this.p.parser.dialect.flags[hh]
```

#### 63. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2765-L2767` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1848-L1849) · [Before (L2765-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2765-L2767)

```diff
- 
-       function Sf(ZZ) {
-         return void 0 !== ZZ && 1 === ZZ.length ? ZZ[0] : ZZ
+       shiftContext(hh, bh) {
+         this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, hh, this, this.p.stream.reset(bh)))
```

#### 64. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2769-L2772` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1851-L1852) · [Before (L2769-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2769-L2772)

```diff
- 
-       function Lf(ZZ, fZ, QZ) {
-         const aZ = ZZ.slice(0);
-         return aZ[fZ] = QZ, aZ
+       reduceContext(hh, bh) {
+         this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, hh, this, this.p.stream.reset(bh)))
```

#### 65. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2774-L2776` → after: `L1854-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1854-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1854-L1856) · [Before (L2774-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2774-L2776)

```diff
- 
-       function ef(ZZ, fZ, QZ, aZ, sZ) {
-         return Mf(ZZ, QZ(fZ), QZ, aZ, sZ)
+       emitContext() {
+         let hh = this.buffer.length - 1;
+         (hh < 0 || -3 != this.buffer[hh]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
```

#### 66. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2778-L2795` → after: `L1858-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1858-L1860) · [Before (L2778-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2778-L2795)

```diff
- 
-       function Mf(ZZ, fZ, QZ, aZ, sZ) {
-         if (!mZ(ZZ)) return -1;
-         let GZ = sZ ?? 0,
-           pZ = ZZ.length - 1;
-         for (; GZ <= pZ;) {
-           const sZ = GZ + (pZ - GZ >> 1);
-           switch (aZ(QZ(ZZ[sZ], sZ), fZ)) {
-             case -1:
-               GZ = sZ + 1;
-               break;
-             case 0:
-               return sZ;
-             case 1:
-               pZ = sZ - 1
-           }
- ... (2 more removed lines; see GitHub link above)
+       emitLookAhead() {
+         let hh = this.buffer.length - 1;
+         (hh < 0 || -4 != this.buffer[hh]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
```

#### 67. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2797-L2807` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1862-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1862-L1865) · [Before (L2797-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2797-L2807)

```diff
- 
-       function Xf(ZZ, fZ, QZ, aZ, sZ) {
-         if (ZZ && ZZ.length > 0) {
-           const GZ = ZZ.length;
-           if (GZ > 0) {
-             let pZ = void 0 === aZ || aZ < 0 ? 0 : aZ;
-             const yZ = void 0 === sZ || pZ + sZ > GZ - 1 ? GZ - 1 : pZ + sZ;
-             let rZ;
-             for (arguments.length <= 2 ? (rZ = ZZ[pZ], pZ++) : rZ = QZ; pZ <= yZ;) rZ = fZ(rZ, ZZ[pZ], pZ), pZ++;
-             return rZ
-           }
+       updateContext(hh) {
+         if (hh != this.curContext.context) {
+           let bh = new kh(this.curContext.tracker, hh);
+           bh.hash != this.curContext.hash && this.emitContext(), this.curContext = bh
```

#### 68. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2811-L2814` → after: `L1868-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1868-L1869) · [Before (L2811-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2811-L2814)

```diff
-       var df = Object.prototype.hasOwnProperty;
- 
-       function Ef(ZZ, fZ) {
-         return df.call(ZZ, fZ)
+       setLookAhead(hh) {
+         return !(hh <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = hh, !0)
```

#### 69. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2816-L2818` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1871-L1872) · [Before (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2816-L2818)

```diff
- 
-       function tf(ZZ, fZ) {
-         return df.call(ZZ, fZ) ? ZZ[fZ] : void 0
+       close() {
+         this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
```

#### 70. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2820-L2824` → after: `L1874-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1874-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1874-L1877) · [Before (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2820-L2824)

```diff
- 
-       function Hf(ZZ) {
-         const fZ = [];
-         for (const QZ in ZZ) df.call(ZZ, QZ) && fZ.push(QZ);
-         return fZ
+     }
+     class kh {
+       constructor(hh, bh) {
+         this.tracker = hh, this.context = bh, this.hash = hh.strict ? hh.hash(bh) : 0
```

#### 71. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2826-L2833` → after: `L1879-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1879-L1882) · [Before (L2826-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2826-L2833)

```diff
- 
-       function Pf(ZZ) {
-         const fZ = [];
-         do {
-           const QZ = Object.getOwnPropertyNames(ZZ);
-           for (const ZZ of QZ) If(fZ, ZZ)
-         } while (ZZ = Object.getPrototypeOf(ZZ));
-         return fZ
+     }
+     class Oh {
+       constructor(hh) {
+         this.start = hh, this.state = hh.state, this.stack = hh.stack, this.base = this.stack.length
```

#### 72. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2835-L2839` → after: `L1884-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1884-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1884-L1889) · [Before (L2835-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2835-L2839)

```diff
- 
-       function Uf(ZZ) {
-         const fZ = [];
-         for (const QZ in ZZ) df.call(ZZ, QZ) && fZ.push(ZZ[QZ]);
-         return fZ
+       reduce(hh) {
+         let bh = 65535 & hh,
+           Bh = hh >> 19;
+         0 == Bh ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Bh - 1);
+         let xh = this.start.p.parser.getGoto(this.stack[this.base - 3], bh, !0);
+         this.state = xh
```

#### 73. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2841-L2845` → after: `L1891-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1891-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1891-L1894) · [Before (L2841-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2841-L2845)

```diff
- 
-       function kf(ZZ, fZ) {
-         const QZ = new Array(ZZ);
-         for (let aZ = 0; aZ < ZZ; aZ++) QZ[aZ] = fZ(aZ);
-         return QZ
+     }
+     class vh {
+       constructor(hh, bh, Bh) {
+         this.stack = hh, this.pos = bh, this.index = Bh, this.buffer = hh.buffer, 0 == this.index && this.maybeNext()
```

#### 74. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2847-L2851` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1896-L1898) · [Before (L2847-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2847-L2851)

```diff
- 
-       function Vf(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of ZZ) QZ.push(fZ ? fZ(aZ) : aZ);
-         return QZ
+       static create(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.bufferBase + hh.buffer.length;
+         return new vh(hh, bh, bh - hh.bufferBase)
```

#### 75. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2853-L2859` → after: `L1900-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1900-L1902) · [Before (L2853-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2853-L2859)

```diff
- 
-       function Df(ZZ) {
-         for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
-         for (const sZ of QZ)
-           if (void 0 !== sZ)
-             for (const fZ in sZ) Ef(sZ, fZ) && (ZZ[fZ] = sZ[fZ]);
-         return ZZ
+       maybeNext() {
+         let hh = this.stack.parent;
+         null != hh && (this.index = this.stack.bufferBase - hh.bufferBase, this.stack = hh, this.buffer = hh.buffer)
```

#### 76. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2861-L2872` → after: `L1904-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1904-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1904-L1914) · [Before (L2861-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2861-L2872)

```diff
- 
-       function Yf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (ZZ === fZ) return !0;
-         if (!ZZ || !fZ) return !1;
-         for (const aZ in ZZ)
-           if (df.call(ZZ, aZ)) {
-             if (!df.call(fZ, aZ)) return !1;
-             if (!QZ(ZZ[aZ], fZ[aZ])) return !1
-           } for (const aZ in fZ)
-           if (df.call(fZ, aZ) && !df.call(ZZ, aZ)) return !1;
-         return !0
+       get id() {
+         return this.buffer[this.index - 4]
+       }
+       get start() {
+         return this.buffer[this.index - 3]
+       }
+       get end() {
+         return this.buffer[this.index - 2]
+       }
+       get size() {
+         return this.buffer[this.index - 1]
```

#### 77. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2875-L2881` → after: `L1924-L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1924-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1924-L1968) · [Before (L2875-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2875-L2881)

```diff
-       function Of(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = new Map;
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ],
-             pZ = fZ(GZ);
-           void 0 !== pZ && aZ.set(pZ, QZ(GZ))
+     function Zh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
+       if ("string" != typeof hh) return hh;
+       let Bh = null;
+       for (let xh = 0, Vh = 0; xh < hh.length;) {
+         let kh = 0;
+         for (;;) {
+           let bh = hh.charCodeAt(xh++),
+             Bh = !1;
+           if (126 == bh) {
+             kh = 65535;
+             break
+           }
+           bh >= 92 && bh--, bh >= 34 && bh--;
+           let Vh = bh - 32;
+           if (Vh >= 46 && (Vh -= 46, Bh = !0), kh += Vh, Bh) break;
+ ... (29 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2885-L2891` → after: `L1972-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1972-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1972-L1990) · [Before (L2885-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2885-L2891)

```diff
- 
-       function Ff(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = [];
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ];
-           aZ[fZ(GZ)] = QZ(GZ)
+       clipPos(hh) {
+         if (hh >= this.range.from && hh < this.range.to) return hh;
+         for (let bh of this.eW)
+           if (bh.to > hh) return Math.max(hh, bh.from);
+         return this.end
+       }
+       peek(hh) {
+         let bh, Bh, xh = this.chunkOff + hh;
+         if (xh >= 0 && xh < this.chunk.length) bh = this.pos + hh, Bh = this.chunk.charCodeAt(xh);
+         else {
+           let xh = this.resolveOffset(hh, 1);
+           if (null == xh) return -1;
+           if (bh = xh, bh >= this.chunk2Pos && bh < this.chunk2Pos + this.chunk2.length) Bh = this.chunk2.charCodeAt(bh - this.chunk2Pos);
+           else {
+             let hh = this.rangeIndex,
+               xh = this.range;
+ ... (3 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2893` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1992) · [Before (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2893)

```diff
-         return aZ
+         return bh >= this.token.lookAhead && (this.token.lookAhead = bh + 1), Bh
```

#### 80. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2895-L2901` → after: `L1994-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1994-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L1994-L2014) · [Before (L2895-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2895-L2901)

```diff
- 
-       function Tf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = Bf();
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ];
-           aZ.add(fZ(GZ), QZ(GZ))
+       acceptToken(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Bh = bh ? this.resolveOffset(bh, -1) : this.pos;
+         if (null == Bh || Bh < this.token.start) throw new RangeError("Token end out of bounds");
+         this.token.value = hh, this.token.end = Bh
+       }
+       acceptTokenTo(hh, bh) {
+         this.token.value = hh, this.token.end = bh
+       }
+       getChunk() {
+         if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
+           let {
+             chunk: hh,
+             chunkPos: bh
+           } = this;
+           this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = hh, this.chunk2Pos = bh, this.chunkOff = this.pos - this.chunkPos
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2905-L2908` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2017-L2018) · [Before (L2905-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2905-L2908)

```diff
- 
-       function Rf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         return Vf(Tf(ZZ, fZ).values(), QZ)
+       readNext() {
+         return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
```

#### 82. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2910-L2919` → after: `L2020-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2020-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2020-L2026) · [Before (L2910-L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2910-L2919)

```diff
- 
-       function mf(ZZ, fZ) {
-         const QZ = {};
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = ZZ[aZ],
-               GZ = `${fZ(sZ)}`;
-             (QZ[GZ] ?? (QZ[GZ] = [])).push(sZ)
-           }
-         return QZ
+       advance() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         for (this.chunkOff += hh; this.pos + hh >= this.range.to;) {
+           if (this.rangeIndex == this.eW.length - 1) return this.setDone();
+           hh -= this.range.to - this.pos, this.range = this.eW[++this.rangeIndex], this.pos = this.range.from
+         }
+         return this.pos += hh, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
```

#### 83. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2921-L2925` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2028-L2029) · [Before (L2921-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2921-L2925)

```diff
- 
-       function lf(ZZ) {
-         const fZ = {};
-         for (const QZ in ZZ) df.call(ZZ, QZ) && (fZ[QZ] = ZZ[QZ]);
-         return fZ
+       setDone() {
+         return this.pos = this.chunkPos = this.end, this.range = this.eW[this.rangeIndex = this.eW.length - 1], this.chunk = "", this.next = -1
```

#### 84. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2927-L2931` → after: `L2031-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2031-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2031-L2048) · [Before (L2927-L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2927-L2931)

```diff
- 
-       function xf(ZZ, fZ) {
-         const QZ = {};
-         for (const aZ in fZ) df.call(fZ, aZ) && (QZ[aZ] = fZ[aZ]);
-         for (const aZ in ZZ) df.call(ZZ, aZ) && (QZ[aZ] = ZZ[aZ]);
+       reset(hh, bh) {
+         if (bh ? (this.token = bh, bh.start = hh, bh.lookAhead = hh + 1, bh.value = bh.extended = -1) : this.token = nh, this.pos != hh) {
+           if (this.pos = hh, hh == this.end) return this.setDone(), this;
+           for (; hh < this.range.from;) this.range = this.eW[--this.rangeIndex];
+           for (; hh >= this.range.to;) this.range = this.eW[++this.rangeIndex];
+           hh >= this.chunkPos && hh < this.chunkPos + this.chunk.length ? this.chunkOff = hh - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
+         }
+         return this
+       }
+       read(hh, bh) {
+         if (hh >= this.chunkPos && bh <= this.chunkPos + this.chunk.length) return this.chunk.slice(hh - this.chunkPos, bh - this.chunkPos);
+         if (hh >= this.chunk2Pos && bh <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(hh - this.chunk2Pos, bh - this.chunk2Pos);
+         if (hh >= this.range.from && bh <= this.range.to) return this.input.read(hh, bh);
+         let Bh = "";
+         for (let xh of this.eW) {
+           if (xh.from >= bh) break;
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2934-L2936` → after: `L2051-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2051-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2051-L2054) · [Before (L2934-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2934-L2936)

```diff
- 
-       function wf(ZZ, fZ) {
-         for (const QZ in fZ) df.call(fZ, QZ) && (ZZ[QZ] = fZ[QZ])
+     }
+     class Wh {
+       constructor(hh, bh) {
+         this.data = hh, this.id = bh
```

#### 86. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2938-L2940` → after: `L2056-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2056-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2056-L2086) · [Before (L2938-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2938-L2940)

```diff
- 
-       function jf(ZZ, fZ) {
-         return null == fZ ? void 0 : fZ.bind(ZZ)
+       token(hh, bh) {
+         let {
+           parser: Bh
+         } = bh.p;
+         th(this.data, hh, bh, this.id, Bh.data, Bh.tokenPrecTable)
+       }
+     }
+     Wh.prototype.contextual = Wh.prototype.fallback = Wh.prototype.extend = !1;
+     class Th {
+       constructor(hh, bh, Bh) {
+         this.precTable = bh, this.elseToken = Bh, this.data = "string" == typeof hh ? Zh(hh) : hh
+       }
+       token(hh, bh) {
+         let Bh = hh.pos,
+           xh = 0;
+         for (;;) {
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2943-L2945` → after: `L2090-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2090-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2090-L2170) · [Before (L2943-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2943-L2945)

```diff
-       function Bf() {
-         const ZZ = new Map;
-         return ZZ.add = ZQ, ZZ.remove = fQ, ZZ
+     function th(hh, bh, Bh, xh, Vh, kh) {
+       let Oh = 0,
+         vh = 1 << xh,
+         {
+           dialect: Zh
+         } = Bh.p.parser;
+       hh: for (; 0 != (vh & hh[Oh]);) {
+         let Bh = hh[Oh + 1];
+         for (let oh = Oh + 3; oh < Bh; oh += 2)
+           if ((hh[oh + 1] & vh) > 0) {
+             let Bh = hh[oh];
+             if (Zh.allows(Bh) && (-1 == bh.token.value || bh.token.value == Bh || Xh(Bh, bh.token.value, Vh, kh))) {
+               bh.acceptToken(Bh);
+               break
+             }
+           } let xh = bh.next,
+ ... (65 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2947-L2950` → after: `L2172-L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2172-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2172-L2206) · [Before (L2947-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2947-L2950)

```diff
- 
-       function ZQ(ZZ, fZ) {
-         let QZ = this.get(ZZ);
-         return void 0 !== QZ ? QZ.push(fZ) : this.set(ZZ, QZ = [fZ]), QZ
+       nextFragment() {
+         let hh = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
+         if (hh) {
+           for (this.safeFrom = hh.openStart ? wh(hh.tree, hh.from + hh.offset, 1) - hh.offset : hh.from, this.safeTo = hh.openEnd ? wh(hh.tree, hh.to + hh.offset, -1) - hh.offset : hh.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
+           this.trees.push(hh.tree), this.start.push(-hh.offset), this.index.push(0), this.nextStart = this.safeFrom
+         } else this.nextStart = 1e9
+       }
+       nodeAt(hh) {
+         if (hh < this.nextStart) return null;
+         for (; this.fragment && this.safeTo <= hh;) this.nextFragment();
+         if (!this.fragment) return null;
+         for (;;) {
+           let bh = this.trees.length - 1;
+           if (bh < 0) return this.nextFragment(), null;
+           let Bh = this.trees[bh],
+             Vh = this.index[bh];
+ ... (19 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2952-L2955` → after: `L2208-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2208-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2208-L2211) · [Before (L2952-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2952-L2955)

```diff
- 
-       function fQ(ZZ, fZ) {
-         const QZ = this.get(ZZ);
-         void 0 !== QZ && (BQ(QZ, fZ), QZ.length || this.delete(ZZ))
+     }
+     class Ch {
+       constructor(hh, bh) {
+         this.stream = bh, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = hh.tokenizers.map((hh => new Rh))
```

#### 90. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2957-L2963` → after: `L2213-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2213-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2213-L2232) · [Before (L2957-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2957-L2963)

```diff
- 
-       function QQ(ZZ) {
-         const fZ = (null == ZZ ? void 0 : ZZ.slice()) ?? [];
-         let QZ = 0;
- 
-         function aZ() {
-           return QZ === fZ.length
+       getActions(hh) {
+         let bh = 0,
+           Bh = null,
+           {
+             parser: xh
+           } = hh.p,
+           {
+             tokenizers: Vh
+           } = xh,
+           kh = xh.stateSlot(hh.state, 3),
+           Oh = hh.curContext ? hh.curContext.hash : 0,
+           vh = 0;
+         for (let Zh = 0; Zh < Vh.length; Zh++) {
+           if (0 == (1 << Zh & kh)) continue;
+           let xh = Vh[Zh],
+             Rh = this.tokens[Zh];
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2965-L2974` → after: `L2234-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2234-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2234-L2258) · [Before (L2965-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2965-L2974)

```diff
-         return {
-           enqueue: function() {
-             fZ.push(...arguments)
-           },
-           dequeue: function() {
-             if (aZ()) throw new Error("Queue is empty");
-             const ZZ = fZ[QZ];
-             if (fZ[QZ] = void 0, QZ++, QZ > 100 && QZ > fZ.length >> 1) {
-               const ZZ = fZ.length - QZ;
-               fZ.copyWithin(0, QZ), fZ.length = ZZ, QZ = 0
+         for (; this.actions.length > bh;) this.actions.pop();
+         return vh && hh.setLookAhead(vh), Bh || hh.pos != this.stream.end || (Bh = new Rh, Bh.value = hh.p.parser.eofTerm, Bh.start = Bh.end = hh.pos, bh = this.addActions(hh, Bh.value, Bh.end, bh)), this.mainToken = Bh, this.actions
+       }
+       getMainToken(hh) {
+         if (this.mainToken) return this.mainToken;
+         let bh = new Rh,
+           {
+             pos: Bh,
+             p: xh
+           } = hh;
+         return bh.start = Bh, bh.end = Math.min(Bh + 1, xh.stream.end), bh.value = Bh == xh.stream.end ? xh.parser.eofTerm : 0, bh
+       }
+       updateCachedToken(hh, bh, Bh) {
+         let xh = this.stream.clipPos(Bh.pos);
+         if (bh.token(this.stream.reset(xh, hh), Bh), hh.value > -1) {
+           let {
+ ... (9 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2976-L2979` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2260) · [Before (L2976-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2976-L2979)

```diff
-             return ZZ
-           },
-           isEmpty: aZ
-         }
+         } else hh.value = 0, hh.end = this.stream.clipPos(xh + 1)
```

#### 93. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2981-L2987` → after: `L2262-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2262-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2262-L2307) · [Before (L2981-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2981-L2987)

```diff
- 
-       function aQ(ZZ, fZ) {
-         const QZ = new Map;
-         let aZ = 0;
- 
-         function* sZ() {
-           for (const ZZ of QZ.values()) sQ(ZZ) ? yield* ZZ: yield ZZ
+       putAction(hh, bh, Bh, xh) {
+         for (let Vh = 0; Vh < xh; Vh += 3)
+           if (this.actions[Vh] == hh) return xh;
+         return this.actions[xh++] = hh, this.actions[xh++] = bh, this.actions[xh++] = Bh, xh
+       }
+       addActions(hh, bh, Bh, xh) {
+         let {
+           state: Vh
+         } = hh, {
+           parser: kh
+         } = hh.p, {
+           data: Oh
+         } = kh;
+         for (let vh = 0; vh < 2; vh++)
+           for (let hh = kh.stateSlot(Vh, vh ? 2 : 1);; hh += 3) {
+             if (65535 == Oh[hh]) {
+ ... (30 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2989-L3003` → after: `L2309-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2309-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2309-L2318) · [Before (L2989-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L2989-L3003)

```diff
-         const GZ = {
-           has(aZ) {
-             const sZ = ZZ(aZ);
-             if (!QZ.has(sZ)) return !1;
-             const GZ = QZ.get(sZ);
-             return sQ(GZ) ? AZ(GZ, aZ, fZ) : fZ(GZ, aZ)
-           },
-           add(sZ) {
-             const GZ = ZZ(sZ);
-             if (QZ.has(GZ)) {
-               const ZZ = QZ.get(GZ);
-               if (sQ(ZZ)) AZ(ZZ, sZ, fZ) || (ZZ.push(sZ), aZ++);
-               else {
-                 const pZ = ZZ;
-                 fZ(pZ, sZ) || (QZ.set(GZ, [pZ, sZ]), aZ++)
+         for (let kh = 0; kh < Bh.length; kh++) {
+           let Oh = Bh[kh];
+           for (;;) {
+             if (this.tokens.mainToken = null, Oh.pos > xh) Vh.push(Oh);
+             else {
+               if (this.advanceStack(Oh, Vh, Bh)) continue;
+               {
+                 hh || (hh = [], bh = []), hh.push(Oh);
+                 let Bh = this.tokens.getMainToken(Oh);
+                 bh.push(Bh.value, Bh.end)
```

#### 95. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3018-L3023` → after: `L2321-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2321-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2321-L2330) · [Before (L3018-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3018-L3023)

```diff
-             return !1
-           },
-           clear() {
-             QZ.clear(), aZ = 0
-           },
-           get size() {
+             break
+           }
+         }
+         if (!Vh.length) {
+           let bh = hh && function(hh) {
+             let bh = null;
+             for (let Bh of hh) {
+               let hh = Bh.p.stoppedAt;
+               (Bh.pos == Bh.p.stream.end || null != hh && Bh.pos > hh) && Bh.p.parser.stateFlag(Bh.state, 2) && (!bh || bh.score < Bh.score) && (bh = Bh)
+             }
```

#### 96. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3025-L3031` → after: `L2332-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2332-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2332-L2356) · [Before (L3025-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3025-L3031)

```diff
-           },
-           forEach(ZZ) {
-             for (const fZ of Vf(QZ.values()))
-               if (sQ(fZ))
-                 for (const QZ of fZ) ZZ(QZ, QZ, GZ);
-               else {
-                 ZZ(fZ, fZ, GZ)
+           }(hh);
+           if (bh) return Kh && console.log("Finish with " + this.stackID(bh)), this.stackToTree(bh);
+           if (this.parser.strict) throw Kh && hh && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + xh);
+           this.recovering || (this.recovering = 5)
+         }
+         if (this.recovering && hh) {
+           let Bh = null != this.stoppedAt && hh[0].pos > this.stoppedAt ? hh[0] : this.runRecovery(hh, bh, Vh);
+           if (Bh) return Kh && console.log("Force-finish " + this.stackID(Bh)), this.stackToTree(Bh.forceAll())
+         }
+         if (this.recovering) {
+           let hh = 1 == this.recovering ? 1 : 3 * this.recovering;
+           if (Vh.length > hh)
+             for (Vh.sort(((hh, bh) => bh.score - hh.score)); Vh.length > hh;) Vh.pop();
+           Vh.some((hh => hh.reducePos > xh)) && this.recovering--
+         } else if (Vh.length > 1) {
+           hh: for (let hh = 0; hh < Vh.length - 1; hh++) {
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3033-L3042` → after: `L2358-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2358-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2358-L2364) · [Before (L3033-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3033-L3042)

```diff
-           },
-           keys: () => sZ(),
-           values: () => sZ(),
-           * entries() {
-             for (const ZZ of sZ()) yield [ZZ, ZZ]
-           },
-           [Symbol.iterator]: () => sZ(),
-           [Symbol.toStringTag]: QZ[Symbol.toStringTag]
-         };
-         return GZ
+             }
+           }
+           Vh.length > 12 && (Vh.sort(((hh, bh) => bh.score - hh.score)), Vh.splice(12, Vh.length - 12))
+         }
+         this.minStackPos = Vh[0].pos;
+         for (let kh = 1; kh < Vh.length; kh++) Vh[kh].pos < this.minStackPos && (this.minStackPos = Vh[kh].pos);
+         return null
```

#### 98. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3044-L3046` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2366-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2366-L2368) · [Before (L3044-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3044-L3046)

```diff
- 
-       function sQ(ZZ) {
-         return Array.isArray(ZZ)
+       stopAt(hh) {
+         if (null != this.stoppedAt && this.stoppedAt < hh) throw new RangeError("Can't move stoppedAt forward");
+         this.stoppedAt = hh
```

#### 99. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3048-L3050` → after: `L2370-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2370-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2370-L2404) · [Before (L3048-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3048-L3050)

```diff
- 
-       function GQ(ZZ) {
-         return sQ(ZZ) ? ZZ : [ZZ]
+       advanceStack(hh, bh, Bh) {
+         let Vh = hh.pos,
+           {
+             parser: kh
+           } = this,
+           Oh = Kh ? this.stackID(hh) + " -> " : "";
+         if (null != this.stoppedAt && Vh > this.stoppedAt) return hh.forceReduce() ? hh : null;
+         if (this.fragments) {
+           let bh = hh.curContext && hh.curContext.tracker.strict,
+             Bh = bh ? hh.curContext.hash : 0;
+           for (let vh = this.fragments.nodeAt(Vh); vh;) {
+             let Vh = this.parser.nodeSet.types[vh.type.id] == vh.type ? kh.getGoto(hh.state, vh.type.id) : -1;
+             if (Vh > -1 && vh.length && (!bh || (vh.prop(xh.e.contextHash) || 0) == Bh)) return hh.useNode(vh, Vh), Kh && console.log(Oh + this.stackID(hh) + ` (via reuse of ${kh.getName(vh.type.id)})`), !0;
+             if (!(vh instanceof xh.v) || 0 == vh.children.length || vh.positions[0] > 0) break;
+             let Zh = vh.children[0];
+             if (!(Zh instanceof xh.v && 0 == vh.positions[0])) break;
+ ... (19 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3052-L3054` → after: `L2406-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2406-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2406-L2411) · [Before (L3052-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3052-L3054)

```diff
- 
-       function pQ(ZZ) {
-         return "string" === typeof ZZ
+       advanceFully(hh, bh) {
+         let Bh = hh.pos;
+         for (;;) {
+           if (!this.advanceStack(hh, null, null)) return !1;
+           if (hh.pos > Bh) return Yh(hh, bh), !0
+         }
```

#### 101. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3056-L3058` → after: `L2413-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2413-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2413-L2434) · [Before (L3056-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3056-L3058)

```diff
- 
-       function yQ(ZZ) {
-         return "number" === typeof ZZ
+       runRecovery(hh, bh, Bh) {
+         let xh = null,
+           Vh = !1;
+         for (let kh = 0; kh < hh.length; kh++) {
+           let Oh = hh[kh],
+             vh = bh[kh << 1],
+             Zh = bh[1 + (kh << 1)],
+             Rh = Kh ? this.stackID(Oh) + " -> " : "";
+           if (Oh.deadEnd) {
+             if (Vh) continue;
+             if (Vh = !0, Oh.restart(), Kh && console.log(Rh + this.stackID(Oh) + " (restarted)"), this.advanceFully(Oh, Bh)) continue
+           }
+           let nh = Oh.split(),
+             oh = Rh;
+           for (let hh = 0; hh < 10 && nh.forceReduce(); hh++) {
+             if (Kh && console.log(oh + this.stackID(nh) + " (via force-reduce)"), this.advanceFully(nh, Bh)) break;
+ ... (6 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3060-L3062` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2436-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2436-L2446) · [Before (L3060-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3060-L3062)

```diff
- 
-       function rQ(ZZ, fZ) {
-         return void 0 !== ZZ && fZ(ZZ) ? ZZ : void 0
+       stackToTree(hh) {
+         return hh.close(), xh.v.build({
+           buffer: vh.create(hh),
+           nodeSet: this.parser.nodeSet,
+           topID: this.topTerm,
+           maxBufferLength: this.parser.bufferLength,
+           reused: this.reused,
+           start: this.eW[0].from,
+           length: hh.pos - this.eW[0].from,
+           minRepeatType: this.parser.minRepeatTerm
+         })
```

#### 103. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3064-L3066` → after: `L2448-L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2448-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2448-L2450) · [Before (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3064-L3066)

```diff
- 
-       function NQ(ZZ, fZ) {
-         return void 0 !== ZZ && fZ(ZZ) ? ZZ : oa.fail(`Invalid cast. The supplied value ${ZZ} did not pass the test '${oa.getFunctionName(fZ)}'.`)
+       stackID(hh) {
+         let bh = (mh || (mh = new WeakMap)).get(hh);
+         return bh || mh.set(hh, bh = String.fromCodePoint(this.nextStackID++)), bh + hh
```

#### 104. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3069-L3073` → after: `L2454-L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2454-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2454-L2478) · [Before (L3069-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3069-L3073)

```diff
-       function gQ(ZZ) {}
- 
-       function IQ() {
-         return !1
-       }
+     function Yh(hh, bh) {
+       for (let Bh = 0; Bh < bh.length; Bh++) {
+         let xh = bh[Bh];
+         if (xh.pos == hh.pos && xh.sameState(hh)) return void(bh[Bh].score < hh.score && (bh[Bh] = hh))
+       }
+       bh.push(hh)
+     }
+     class Qh {
+       constructor(hh, bh, Bh) {
+         this.source = hh, this.flags = bh, this.disabled = Bh
+       }
+       allows(hh) {
+         return !this.disabled || 0 == this.disabled[hh]
+       }
+     }
+     const Lh = hh => hh;
+ ... (9 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3075-L3076` → after: `L2480-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2480-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2480-L2508) · [Before (L3075-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3075-L3076)

```diff
-       function CQ() {
-         return !0
+         function kh(hh, bh, Bh) {
+           Vh[hh].push([bh, bh.deserialize(String(Bh))])
+         }
+         if (hh.nodeProps)
+           for (let vh of hh.nodeProps) {
+             let hh = vh[0];
+             "string" == typeof hh && (hh = xh.e[hh]);
+             for (let bh = 1; bh < vh.length;) {
+               let Bh = vh[bh++];
+               if (Bh >= 0) kh(Bh, hh, vh[bh++]);
+               else {
+                 let xh = vh[bh + -Bh];
+                 for (let Vh = -Bh; Vh > 0; Vh--) kh(vh[bh++], hh, xh);
+                 bh++
+               }
+             }
+ ... (13 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3078-L3081` → after: `L2510-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2510-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2510-L2512) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3078-L3081)

```diff
- 
-       function KQ() {}
- 
-       function vQ(ZZ) {
+       createParse(hh, bh, Bh) {
+         let xh = new ih(this, hh, bh, Bh);
+         for (let Vh of this.wrappers) xh = Vh(xh, hh, bh, Bh);
```

#### 107. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3084-L3086` → after: `L2515-L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2515-L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2515-L2542) · [Before (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3084-L3086)

```diff
- 
-       function uQ(ZZ) {
-         return ZZ.toLowerCase()
+       getGoto(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           xh = this.goto;
+         if (bh >= xh[0]) return -1;
+         for (let Vh = xh[bh + 1];;) {
+           let bh = xh[Vh++],
+             kh = 1 & bh,
+             Oh = xh[Vh++];
+           if (kh && Bh) return Oh;
+           for (let Bh = Vh + (bh >> 1); Vh < Bh; Vh++)
+             if (xh[Vh] == hh) return Oh;
+           if (kh) return -1
+         }
+       }
+       hasAction(hh, bh) {
+         let Bh = this.data;
+ ... (12 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3088-L3091` → after: `L2544-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2544-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2544-L2545) · [Before (L3088-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3088-L3091)

```diff
-       var qQ = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
- 
-       function zQ(ZZ) {
-         return qQ.test(ZZ) ? ZZ.replace(qQ, uQ) : ZZ
+       stateSlot(hh, bh) {
+         return this.states[6 * hh + bh]
```

#### 109. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3093-L3095` → after: `L2547-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2547-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2547-L2548) · [Before (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3093-L3095)

```diff
- 
-       function hQ() {
-         throw new Error("Not implemented")
+       stateFlag(hh, bh) {
+         return (this.stateSlot(hh, 0) & bh) > 0
```

#### 110. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3097-L3100` → after: `L2550-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2550-L2551) · [Before (L3097-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3097-L3100)

```diff
- 
-       function oQ(ZZ) {
-         let fZ;
-         return () => (ZZ && (fZ = ZZ(), ZZ = void 0), fZ)
+       validAction(hh, bh) {
+         return !!this.allActions(hh, (hh => hh == bh || null))
```

#### 111. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3102-L3108` → after: `L2553-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2553-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2553-L2561) · [Before (L3102-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3102-L3108)

```diff
- 
-       function nQ(ZZ) {
-         const fZ = new Map;
-         return QZ => {
-           const aZ = `${typeof QZ}:${QZ}`;
-           let sZ = fZ.get(aZ);
-           return void 0 !== sZ || fZ.has(aZ) || (sZ = ZZ(QZ), fZ.set(aZ, sZ)), sZ
+       allActions(hh, bh) {
+         let Bh = this.stateSlot(hh, 4),
+           xh = Bh ? bh(Bh) : void 0;
+         for (let Vh = this.stateSlot(hh, 1); null == xh; Vh += 3) {
+           if (65535 == this.data[Vh]) {
+             if (1 != this.data[Vh + 1]) break;
+             Vh = dh(this.data, Vh + 2)
+           }
+           xh = bh(dh(this.data, Vh + 1))
```

#### 112. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3111-L3114` → after: `L2565-L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2565-L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2565-L2577) · [Before (L3111-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3111-L3114)

```diff
-       var JQ = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Normal = 1] = "Normal", ZZ[ZZ.Aggressive = 2] = "Aggressive", ZZ[ZZ.VeryAggressive = 3] = "VeryAggressive", ZZ))(JQ || {});
- 
-       function cQ(ZZ, fZ) {
-         return ZZ === fZ
+       nextStates(hh) {
+         let bh = [];
+         for (let Bh = this.stateSlot(hh, 1);; Bh += 3) {
+           if (65535 == this.data[Bh]) {
+             if (1 != this.data[Bh + 1]) break;
+             Bh = dh(this.data, Bh + 2)
+           }
+           if (0 == (1 & this.data[Bh + 2])) {
+             let hh = this.data[Bh + 1];
+             bh.some(((bh, Bh) => 1 & Bh && bh == hh)) || bh.push(this.data[Bh], hh)
+           }
+         }
+         return bh
```

#### 113. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3116-L3118` → after: `L2579-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2579-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2579-L2596) · [Before (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3116-L3118)

```diff
- 
-       function bQ(ZZ, fZ) {
-         return ZZ === fZ || void 0 !== ZZ && void 0 !== fZ && ZZ.toUpperCase() === fZ.toUpperCase()
+       configure(hh) {
+         let bh = Object.assign(Object.create(ph.prototype), this);
+         if (hh.props && (bh.nodeSet = this.nodeSet.extend(...hh.props)), hh.top) {
+           let Bh = this.topRules[hh.top];
+           if (!Bh) throw new RangeError(`Invalid top rule name ${hh.top}`);
+           bh.top = Bh
+         }
+         return hh.tokenizers && (bh.tokenizers = this.tokenizers.map((bh => {
+           let Bh = hh.tokenizers.find((hh => hh.from == bh));
+           return Bh ? Bh.to : bh
+         }))), hh.specializers && (bh.specializers = this.specializers.slice(), bh.specializerSpecs = this.specializerSpecs.map(((Bh, xh) => {
+           let Vh = hh.specializers.find((hh => hh.from == Bh.external));
+           if (!Vh) return Bh;
+           let kh = Object.assign(Object.assign({}, Bh), {
+             external: Vh.to
+           });
+ ... (2 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3120-L3122` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2598-L2599) · [Before (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3120-L3122)

```diff
- 
-       function AQ(ZZ, fZ) {
-         return cQ(ZZ, fZ)
+       hasWrappers() {
+         return this.wrappers.length > 0
```

#### 115. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3124-L3126` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2601-L2602) · [Before (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3124-L3126)

```diff
- 
-       function WQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : ZZ < fZ ? -1 : 1
+       getName(hh) {
+         return this.termNames ? this.termNames[hh] : String(hh <= this.maxNode && this.nodeSet.types[hh].name || hh)
```

#### 116. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3128-L3130` → after: `L2604-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2604-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2604-L2605) · [Before (L3128-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3128-L3130)

```diff
- 
-       function SQ(ZZ, fZ) {
-         return WQ(ZZ, fZ)
+       get eofTerm() {
+         return this.maxNode + 1
```

#### 117. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3132-L3134` → after: `L2607-L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2607-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2607-L2608) · [Before (L3132-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3132-L3134)

```diff
- 
-       function LQ(ZZ, fZ) {
-         return SQ(null == ZZ ? void 0 : ZZ.start, null == fZ ? void 0 : fZ.start) || SQ(null == ZZ ? void 0 : ZZ.length, null == fZ ? void 0 : fZ.length)
+       get topNode() {
+         return this.nodeSet.types[this.top[1]]
```

#### 118. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3136-L3139` → after: `L2610-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2610-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2610-L2612) · [Before (L3136-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3136-L3139)

```diff
- 
-       function eQ(ZZ, fZ, QZ) {
-         for (let aZ = 0; aZ < ZZ.length; aZ++) fZ = Math.max(fZ, QZ(ZZ[aZ]));
-         return fZ
+       dynamicPrecedence(hh) {
+         let bh = this.dynamicPrecedences;
+         return null == bh ? 0 : bh[hh] || 0
```

#### 119. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3141-L3143` → after: `L2614-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2614-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2614-L2629) · [Before (L3141-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3141-L3143)

```diff
- 
-       function MQ(ZZ, fZ) {
-         return Xf(ZZ, ((ZZ, QZ) => -1 === fZ(ZZ, QZ) ? ZZ : QZ))
+       parseDialect(hh) {
+         let bh = Object.keys(this.dialects),
+           Bh = bh.map((() => !1));
+         if (hh)
+           for (let Vh of hh.split(" ")) {
+             let hh = bh.indexOf(Vh);
+             hh >= 0 && (Bh[hh] = !0)
+           }
+         let xh = null;
+         for (let Vh = 0; Vh < bh.length; Vh++)
+           if (!Bh[Vh])
+             for (let hh, Bh = this.dialects[bh[Vh]]; 65535 != (hh = this.data[Bh++]);)(xh || (xh = new Uint8Array(this.maxTerm + 1)))[hh] = 1;
+         return new Qh(hh, Bh, xh)
+       }
+       static deserialize(hh) {
+         return new ph(hh)
```

#### 120. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3146-L3148` → after: `L2633-L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2633-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2633-L2635) · [Before (L3146-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3146-L3148)

```diff
-       function XQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : (ZZ = ZZ.toUpperCase()) < (fZ = fZ.toUpperCase()) ? -1 : ZZ > fZ ? 1 : 0
-       }
+     function dh(hh, bh) {
+       return hh[bh] | hh[bh + 1] << 16
+     }
```

#### 121. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3150-L3151` → after: `L2637-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2637-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2637-L2640) · [Before (L3150-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3150-L3151)

```diff
-       function dQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : (ZZ = ZZ.toLowerCase()) < (fZ = fZ.toLowerCase()) ? -1 : ZZ > fZ ? 1 : 0
+     function Ih(hh) {
+       if (hh.external) {
+         let bh = hh.extend ? 1 : 0;
+         return (Bh, xh) => hh.external(Bh, xh) << 1 | bh
```

#### 122. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3154-L3156` → after: `L2692-L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2692-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2692-L2993) · [Before (L3154-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3154-L3156)

```diff
-       function EQ(ZZ, fZ) {
-         return WQ(ZZ, fZ)
-       }
+     function qh(hh, bh) {
+       return hh >= 65 && hh <= 90 || hh >= 97 && hh <= 122 || 95 == hh || hh >= 192 || !bh && hh >= 48 && hh <= 57
+     }
+     const zh = new Hh(((hh, bh) => {
+         if (60 != hh.next || !bh.dialectEnabled(0)) return;
+         if (hh.advance(), 47 == hh.next) return;
+         let Bh = 0;
+         for (; Sh.indexOf(hh.next) > -1;) hh.advance(), Bh++;
+         if (qh(hh.next, !0)) {
+           for (hh.advance(), Bh++; qh(hh.next, !1);) hh.advance(), Bh++;
+           for (; Sh.indexOf(hh.next) > -1;) hh.advance(), Bh++;
+           if (44 == hh.next) return;
+           for (let bh = 0;; bh++) {
+             if (7 == bh) {
+               if (!qh(hh.next, !0)) return;
+               break
+ ... (286 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3158-L3174` → after: `L2995-L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2995-L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L2995-L2999) · [Before (L3158-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3158-L3174)

```diff
-       function tQ(ZZ) {
-         return ZZ ? XQ : EQ
-       }
-       var iQ, HQ, PQ = (() => function(ZZ) {
-         const fZ = new Intl.Collator(ZZ, {
-           usage: "sort",
-           sensitivity: "variant",
-           numeric: !0
-         }).compare;
-         return (ZZ, QZ) => function(ZZ, fZ, QZ) {
-           if (ZZ === fZ) return 0;
-           if (void 0 === ZZ) return -1;
-           if (void 0 === fZ) return 1;
-           const aZ = QZ(ZZ, fZ);
-           return aZ < 0 ? -1 : aZ > 0 ? 1 : 0
-         }(ZZ, QZ, fZ)
- ... (1 more removed lines; see GitHub link above)
+     function xb(hh, bh) {
+       let Bh = Eh.get(bh);
+       if (Bh) return Bh;
+       let Vh = [],
+         kh = !0;
```

#### 124. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3176-L3177` → after: `L3001-L3006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3001-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3001-L3006) · [Before (L3176-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3176-L3177)

```diff
-       function UQ() {
-         return HQ
+       function Oh(bh, Bh) {
+         let xh = hh.sliceString(bh.from, bh.to);
+         Vh.push({
+           label: xh,
+           type: Bh
+         })
```

#### 125. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3179-L3181` → after: `L3008-L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3008-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3008-L3283) · [Before (L3179-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3179-L3181)

```diff
- 
-       function kQ(ZZ) {
-         HQ !== ZZ && (HQ = ZZ, iQ = void 0)
+       return bh.cursor(xh.d.IncludeAnonymous).iterate((bh => {
+         if (kh) kh = !1;
+         else if (bh.name) {
+           let hh = Bb[bh.name];
+           if (hh && hh(bh, Oh) || uh.has(bh.name)) return !1
+         } else if (bh.to - bh.from > 8192) {
+           for (let Bh of xb(hh, bh.node)) Vh.push(Bh);
+           return !1
+         }
+       })), Eh.set(bh, Vh), Vh
+     }
+     const Vb = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
+       kb = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", … [truncated]
+ 
+     function Ob(hh) {
+       let bh = (0, yh.qb)(hh.state).resolveInner(hh.pos, -1);
+ ... (260 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3183-L3185` → after: `L3285-L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3285-L3286) · [Before (L3183-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3183-L3185)

```diff
- 
-       function VQ(ZZ, fZ) {
-         return iQ ?? (iQ = PQ(HQ)), iQ(ZZ, fZ)
+       isActiveAt(hh, bh) {
+         return Th(hh, bh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Rh) == this.data
```

#### 127. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3187-L3189` → after: `L3288-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3288-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3288-L3325) · [Before (L3187-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3187-L3189)

```diff
- 
-       function DQ(ZZ, fZ, QZ, aZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : aZ(ZZ[QZ], fZ[QZ])
+       findRegions(hh) {
+         let bh = hh.facet(Lh);
+         if ((null === bh || void 0 === bh ? void 0 : bh.data) == this.data) return [{
+           from: 0,
+           to: hh.doc.length
+         }];
+         if (!bh || !bh.allowsNesting) return [];
+         let Bh = [],
+           xh = (hh, bh) => {
+             if (hh.prop(Rh) == this.data) return void Bh.push({
+               from: bh,
+               to: bh + hh.length
+             });
+             let kh = hh.prop(Vh.e.mounted);
+             if (kh) {
+               if (kh.tree.prop(Rh) == this.data) {
+ ... (22 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3191-L3193` → after: `L3327-L3328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3327-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3327-L3328) · [Before (L3191-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3191-L3193)

```diff
- 
-       function YQ(ZZ, fZ) {
-         return SQ(ZZ ? 1 : 0, fZ ? 1 : 0)
+       get allowsNesting() {
+         return !0
```

#### 129. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3195-L3206` → after: `L3330-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3330-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3330-L3438) · [Before (L3195-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3195-L3206)

```diff
- 
-       function OQ(ZZ, fZ, QZ) {
-         const aZ = Math.max(2, Math.floor(.34 * ZZ.length));
-         let sZ, GZ = Math.floor(.4 * ZZ.length) + 1;
-         for (const pZ of fZ) {
-           const fZ = QZ(pZ);
-           if (void 0 !== fZ && Math.abs(fZ.length - ZZ.length) <= aZ) {
-             if (fZ === ZZ) continue;
-             if (fZ.length < 3 && fZ.toLowerCase() !== ZZ.toLowerCase()) continue;
-             const QZ = FQ(ZZ, fZ, GZ - .1);
-             if (void 0 === QZ) continue;
-             oa.assert(QZ < GZ), GZ = QZ, sZ = pZ
+     }
+ 
+     function Th(hh, bh, Bh) {
+       let xh = hh.facet(Lh),
+         kh = th(hh).topNode;
+       if (!xh || xh.allowsNesting)
+         for (let Oh = kh; Oh; Oh = Oh.enter(bh, Bh, Vh.d.ExcludeBuffers | Vh.d.EnterBracketed)) Oh.type.isTop && (kh = Oh);
+       return kh
+     }
+     Wh.setState = kh.z.define();
+     class Hh extends Wh {
+       constructor(hh, bh, Bh) {
+         super(hh, bh, [], Bh), this.parser = bh
+       }
+       static define(hh) {
+         let bh = nh(hh.languageData);
+ ... (93 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3211-L3227` → after: `L3461-L3488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3461-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3461-L3488) · [Before (L3211-L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3211-L3227)

```diff
- 
-       function FQ(ZZ, fZ, QZ) {
-         let aZ = new Array(fZ.length + 1),
-           sZ = new Array(fZ.length + 1);
-         const GZ = QZ + .01;
-         for (let yZ = 0; yZ <= fZ.length; yZ++) aZ[yZ] = yZ;
-         for (let yZ = 1; yZ <= ZZ.length; yZ++) {
-           const pZ = ZZ.charCodeAt(yZ - 1),
-             rZ = Math.ceil(yZ > QZ ? yZ - QZ : 1),
-             NZ = Math.floor(fZ.length > QZ + yZ ? QZ + yZ : fZ.length);
-           sZ[0] = yZ;
-           let gZ = yZ;
-           for (let ZZ = 1; ZZ < rZ; ZZ++) sZ[ZZ] = GZ;
-           for (let QZ = rZ; QZ <= NZ; QZ++) {
-             const GZ = ZZ[yZ - 1].toLowerCase() === fZ[QZ - 1].toLowerCase() ? aZ[QZ - 1] + .1 : aZ[QZ - 1] + 2,
-               rZ = pZ === fZ.charCodeAt(QZ - 1) ? aZ[QZ - 1] : Math.min(aZ[QZ] + 1, sZ[QZ - 1] + 1, GZ);
- ... (1 more removed lines; see GitHub link above)
+       changes(hh, bh) {
+         let {
+           fragments: Bh,
+           tree: xh,
+           treeLen: kh,
+           viewport: Oh,
+           skipped: vh
+         } = this;
+         if (this.takeTree(), !hh.empty) {
+           let bh = [];
+           if (hh.iterChangedRanges(((hh, Bh, xh, Vh) => bh.push({
+               fromA: hh,
+               toA: Bh,
+               fromB: xh,
+               toB: Vh
+             }))), Bh = Vh.t.applyChanges(Bh, bh), xh = Vh.v.empty, kh = 0, Oh = {
+ ... (12 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3234-L3235` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3491) · [Before (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3234-L3235)

```diff
-         const pZ = aZ[fZ.length];
-         return pZ > QZ ? void 0 : pZ
+         return new wh(this.parser, bh, Bh, xh, kh, Oh, vh, this.scheduleOn)
```

#### 132. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3237-L3240` → after: `L3493-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3493-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3493-L3504) · [Before (L3237-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3237-L3240)

```diff
- 
-       function TQ(ZZ, fZ, QZ) {
-         const aZ = ZZ.length - fZ.length;
-         return aZ >= 0 && (QZ ? bQ(ZZ.slice(aZ), fZ) : ZZ.indexOf(fZ, aZ) === aZ)
+       updateViewport(hh) {
+         if (this.viewport.from == hh.from && this.viewport.to == hh.to) return !1;
+         this.viewport = hh;
+         let bh = this.skipped.length;
+         for (let Bh = 0; Bh < this.skipped.length; Bh++) {
+           let {
+             from: bh,
+             to: xh
+           } = this.skipped[Bh];
+           bh < hh.to && xh > hh.from && (this.fragments = lh(this.fragments, bh, xh), this.skipped.splice(Bh--, 1))
+         }
+         return !(this.skipped.length >= bh) && (this.reset(), !0)
```

#### 133. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3242-L3244` → after: `L3506-L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3506-L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3506-L3507) · [Before (L3242-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3242-L3244)

```diff
- 
-       function RQ(ZZ, fZ) {
-         return TQ(ZZ, fZ) ? ZZ.slice(0, ZZ.length - fZ.length) : ZZ
+       reset() {
+         this.parse && (this.takeTree(), this.parse = null)
```

#### 134. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3246-L3248` → after: `L3509-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3509-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3509-L3513) · [Before (L3246-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3246-L3248)

```diff
- 
-       function mQ(ZZ, fZ) {
-         return TQ(ZZ, fZ) ? ZZ.slice(0, ZZ.length - fZ.length) : void 0
+       skipUntilInView(hh, bh) {
+         this.skipped.push({
+           from: hh,
+           to: bh
+         })
```

#### 135. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3250-L3263` → after: `L3515-L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3515-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3515-L3532) · [Before (L3250-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3250-L3263)

```diff
- 
-       function lQ(ZZ) {
-         let fZ = ZZ.length;
-         for (let QZ = fZ - 1; QZ > 0; QZ--) {
-           let aZ = ZZ.charCodeAt(QZ);
-           if (aZ >= 48 && aZ <= 57)
-             do {
-               --QZ, aZ = ZZ.charCodeAt(QZ)
-             } while (QZ > 0 && aZ >= 48 && aZ <= 57);
-           else {
-             if (!(QZ > 4) || 110 !== aZ && 78 !== aZ) break;
-             if (--QZ, aZ = ZZ.charCodeAt(QZ), 105 !== aZ && 73 !== aZ) break;
-             if (--QZ, aZ = ZZ.charCodeAt(QZ), 109 !== aZ && 77 !== aZ) break;
-             --QZ, aZ = ZZ.charCodeAt(QZ)
+       static getSkippingParser(hh) {
+         return new class extends Vh.r {
+           createParse(bh, Bh, xh) {
+             let kh = xh[0].from,
+               Oh = xh[xh.length - 1].to;
+             return {
+               parsedPos: kh,
+               advance() {
+                 let bh = mh;
+                 if (bh) {
+                   for (let hh of xh) bh.tempSkipped.push(hh);
+                   hh && (bh.scheduleOn = bh.scheduleOn ? Promise.all([bh.scheduleOn, hh]) : hh)
+                 }
+                 return this.parsedPos = Oh, new Vh.v(Vh.m.none, [], [], Oh - kh)
+               },
+               stoppedAt: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3270-L3274` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3536-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3536-L3539) · [Before (L3270-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3270-L3274)

```diff
- 
-       function xQ(ZZ, fZ) {
-         for (let QZ = 0; QZ < ZZ.length; QZ++)
-           if (ZZ[QZ] === fZ) return wQ(ZZ, QZ), !0;
-         return !1
+       isDone(hh) {
+         hh = Math.min(hh, this.state.doc.length);
+         let bh = this.fragments;
+         return this.treeLen >= hh && bh.length && 0 == bh[0].from && bh[0].to >= hh
```

#### 137. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3276-L3279` → after: `L3541-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3541-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3541-L3542) · [Before (L3276-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3276-L3279)

```diff
- 
-       function wQ(ZZ, fZ) {
-         for (let QZ = fZ; QZ < ZZ.length - 1; QZ++) ZZ[QZ] = ZZ[QZ + 1];
-         ZZ.pop()
+       static get() {
+         return mh
```

#### 138. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3282-L3283` → after: `L3669-L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3669-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3669-L3690) · [Before (L3282-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3282-L3283)

```diff
-       function jQ(ZZ, fZ) {
-         ZZ[fZ] = ZZ[ZZ.length - 1], ZZ.pop()
+     function Jh(hh) {
+       let bh = hh.facet(Ih);
+       return 9 == bh.charCodeAt(0) ? hh.tabSize * bh.length : bh.length
+     }
+ 
+     function Sh(hh, bh) {
+       let Bh = "",
+         xh = hh.tabSize,
+         Vh = hh.facet(Ih)[0];
+       if ("\t" == Vh) {
+         for (; bh >= xh;) Bh += "\t", bh -= xh;
+         Vh = " "
+       }
+       for (let kh = 0; kh < bh; kh++) Bh += Vh;
+       return Bh
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3285-L3291` → after: `L3692-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3692-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L3692-L3710) · [Before (L3285-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/363.js#L3285-L3291)

```diff
- 
-       function BQ(ZZ, fZ) {
-         return function(ZZ, fZ) {
-           for (let QZ = 0; QZ < ZZ.length; QZ++)
-             if (fZ(ZZ[QZ])) return jQ(ZZ, QZ), !0;
-           return !1
-         }(ZZ, (ZZ => ZZ === fZ))
+       let Bh = th(hh.state);
+       return Bh.length >= bh ? function(hh, bh, Bh) {
+         let xh = bh.resolveStack(Bh),
+           Vh = bh.resolveInner(Bh, -1).resolve(Bh, 0).enterUnfinishedNodesBefore(Bh);
+         if (Vh != xh.node) {
+           let hh = [];
+           for (let bh = Vh; bh && !(bh.from < xh.node.from || bh.to > xh.node.to || bh.from == xh.node.from && bh.type == xh.node.type); bh = bh.parent) hh.push(bh);
+           for (let bh = hh.length - 1; bh >= 0; bh--) xh = {
+             node: hh[bh],
+             next: xh
+           }
+         }
+         return Fh(xh, hh, Bh)
+       }(hh, Bh, bh) : null
+     }
+     class Nh {
+ ... (3 more added lines; see GitHub link above)
```
