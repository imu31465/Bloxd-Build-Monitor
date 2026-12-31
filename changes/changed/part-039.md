# Changed — Bundle Modifications Report (Part 039 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `39 / 104` (**269** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (551 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 400. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9105-L9106` → after: `L8411-L8454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8411-L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8411-L8454) · [Before (L9105-L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9105-L9106)

```diff
-       set comparisonFunction(mm) {
-         this._comparisonFunction = mm
+       reset() {
+         var UU, pU;
+         null === (UU = this._surveyManager) || void 0 === UU || null === (pU = UU.clearInMemoryInProgressSurveyState) || void 0 === pU || pU.call(UU);
+         try {
+           var aU;
+           null === (aU = this._surveyEventReceiver) || void 0 === aU || aU.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const UU = [];
+           for (let pU = 0; pU < localStorage.length; pU++) {
+             const aU = localStorage.key(pU);
+             ((null == aU ? void 0 : aU.startsWith("seenSurvey_")) || (null == aU ? void 0 : aU.startsWith("inProgressSurvey_"))) && UU.push(aU)
+           }
+           UU.forEach((UU => localStorage.removeItem(UU)))
+         } catch (UU) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9108-L9109` → after: `L8456-L8463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8456-L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8456-L8463) · [Before (L9108-L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9108-L9109)

```diff
-       get useMipMaps() {
-         return this._useMipMaps
+       _completeSurveyInitialization(UU, pU) {
+         var aU, EU;
+         if (this._disposed) return;
+         this._surveyManager = UU(pU), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const cU = null === (aU = null !== (EU = this._client) && void 0 !== EU ? EU : this._initialClientState) || void 0 === aU ? void 0 : aU.kv.get(dp);
+         cU && this._registerEventOrActionBasedSurveys(cU), bv.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9111-L9112` → after: `L8465-L8472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8465-L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8465-L8472) · [Before (L9111-L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9111-L9112)

```diff
-       set useMipMaps(mm) {
-         this._useMipMaps = mm
+       _handleSurveyLoadError(UU, pU) {
+         this._surveyInitializationFailed = !0, bv.error(UU, pU), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: UU
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: UU
+         })
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9114-L9115` → after: `L8474-L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8474-L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8474-L8479) · [Before (L9114-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9114-L9115)

```diff
-       constructor() {
-         this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
+       onSurveysLoaded(UU) {
+         return this._surveyCallbacks.push(UU), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((pU => pU !== UU))
+         }
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9117-L9124` → after: `L8481-L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8481-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8481-L8531) · [Before (L9117-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9117-L9124)

```diff
-       setParameters() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
-           Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return this._cachedWrapU = mm, this._cachedWrapV = xm, this._cachedWrapR = Qm, this._cachedAnisotropicFilteringLevel = am, this.samplingMode = Xm, this._comparisonFunction = Om, this
+       getSurveys(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var aU;
+         const EU = null !== (aU = this._client) && void 0 !== aU ? aU : this._initialClientState;
+         if (!EU || this._disposed) return;
+         if (this._config.disableSurveys) return bv.info(xA), UU([]);
+         const cU = EU.kv.get(dp);
+         if (cU && !pU) return UU(cU, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((pU => {
+           let {
+             surveys: aU,
+             context: EU
+           } = pU;
+           this._disposed || UU(aU, EU)
+ ... (35 more added lines; see GitHub link above)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9126-L9127` → after: `L8533-L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8533-L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8533-L8562) · [Before (L9126-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9126-L9127)

```diff
-       compareSampler(mm) {
-         return this._cachedWrapU === mm._cachedWrapU && this._cachedWrapV === mm._cachedWrapV && this._cachedWrapR === mm._cachedWrapR && this._cachedAnisotropicFilteringLevel === mm._cachedAnisotropicFilteringLevel && this.samplingMode === mm.samplingMode && this._comparisonFunc … [truncated]
+       _handleSurveyResponse(UU, pU) {
+         if (this._disposed) return {
+           surveys: [],
+           context: {
+             isLoaded: !1,
+             error: ZA
+           }
+         };
+         const aU = pU.statusCode;
+         if (200 !== aU || !pU.json) {
+           const UU = `Surveys API could not be loaded, status: ${aU}`;
+           return 0 !== aU ? bv.error(UU) : pU.error || bv.warn(UU), this._lastSurveyRefreshFailedAt = Date.now(), {
+             surveys: [],
+             context: {
+               isLoaded: !1,
+               error: UU
+ ... (14 more added lines; see GitHub link above)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9129-L9134` → after: `L8564-L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8564-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8564-L8572) · [Before (L9129-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9129-L9134)

```diff
-     }! function(mm) {
-       mm[mm.Unknown = 0] = "Unknown", mm[mm.Url = 1] = "Url", mm[mm.Temp = 2] = "Temp", mm[mm.Raw = 3] = "Raw", mm[mm.Dynamic = 4] = "Dynamic", mm[mm.RenderTarget = 5] = "RenderTarget", mm[mm.MultiRenderTarget = 6] = "MultiRenderTarget", mm[mm.Cube = 7] = "Cube", mm[mm.CubeRaw =  … [truncated]
-     }(am || (am = {}));
-     class nm extends Om {
-       get useMipMaps() {
-         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       _registerEventOrActionBasedSurveys(UU) {
+         var pU;
+         const aU = UU.filter((UU => function(UU) {
+           return !(!UU.start_date || UU.end_date)
+         }(UU) && (dv(UU) || function(UU) {
+           var pU;
+           return !!(null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length)
+         }(UU))));
+         null === (pU = this._surveyEventReceiver) || void 0 === pU || pU.replace(aU)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9136-L9137` → after: `L8574-L8575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8574-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8574-L8575) · [Before (L9136-L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9136-L9137)

```diff
-       set useMipMaps(mm) {
-         this._useMipMaps = mm
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9139-L9140` → after: `L8577-L8580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8577-L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8577-L8580) · [Before (L9139-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9139-L9140)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       _isSurveyCacheStale() {
+         var UU, pU;
+         const aU = null === (UU = null !== (pU = this._client) && void 0 !== pU ? pU : this._initialClientState) || void 0 === UU ? void 0 : UU.kv.get(Hp);
+         return Za(aU) && Date.now() - aU > 3e5
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9142-L9143` → after: `L8582-L8583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8582-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8582-L8583) · [Before (L9142-L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9142-L9143)

```diff
-       _setUniqueId(mm) {
-         this._uniqueId = mm
+       _isSurveyRefreshBackingOff() {
+         return Za(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9145-L9146` → after: `L8585-L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8585-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8585-L8595) · [Before (L9145-L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9145-L9146)

```diff
-       mD() {
-         return this._engine
+       markSurveyAsSeen(UU, pU) {
+         var aU;
+         const EU = {
+           id: UU,
+           current_iteration: null !== (aU = null == pU ? void 0 : pU.iteration) && void 0 !== aU ? aU : null
+         };
+         Cv(EU);
+         try {
+           localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
+         } catch (UU) {}
+         this._notifyActiveMatchingSurveyCallbacks()
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9148-L9149` → after: `L8597-L8603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8597-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8597-L8603) · [Before (L9148-L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9148-L9149)

```diff
-       get source() {
-         return this._source
+       _notifySurveyCallbacks(UU) {
+         for (const pU of this._surveyCallbacks) try {
+           if (!UU.isLoaded) return pU([], UU);
+           this.getSurveys(pU)
+         } catch (UU) {
+           bv.error("Error in survey callback", UU)
+         }
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9151-L9153` → after: `L8605-L8608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8605-L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8605-L8608) · [Before (L9151-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9151-L9153)

```diff
-       constructor(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+       getActiveMatchingSurveys(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!Ia(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(UU, pU);
+         bv.warn("init was not called")
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9155-L9156` → after: `L8610-L8625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8610-L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8610-L8625) · [Before (L9155-L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9155-L9156)

```diff
-       incrementReferences() {
-         this._references++
+       onActiveMatchingSurveysChanged(UU) {
+         var pU, aU;
+         if (this._disposed) return () => {};
+         const EU = {
+           callback: UU,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(EU), this._startActiveMatchingSurveyConditions();
+         const cU = null === (pU = null !== (aU = this._client) && void 0 !== aU ? aU : this._initialClientState) || void 0 === pU ? void 0 : pU.kv.get(dp);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !cU && !Ia(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(EU, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(EU), () => {
+           var UU;
+           EU.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((UU => UU !== EU)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (UU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === UU || UU.call(this), t … [truncated]
+         }
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9158-L9160` → after: `L8627-L8629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8627-L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8627-L8629) · [Before (L9158-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9158-L9160)

```diff
-       updateSize(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._engine.updateTextureDimensions(this, mm, xm, Qm), this.width = mm, this.height = xm, this.depth = Qm, this.baseWidth = mm, this.baseHeight = xm, this.baseDepth = Qm, this._size = mm * xm * Qm
+       _startActiveMatchingSurveyConditions() {
+         var UU, pU, aU;
+         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (UU = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== UU || (this._activeMatchingSurveyConditionsUnsubscribe = null === (pU = (aU = this._configSource).onMatchingConditionsCh … [truncated]
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9162-L9215` → after: `L8631-L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8631-L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8631-L8649) · [Before (L9162-L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9162-L9215)

```diff
-       _rebuild() {
-         if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
-           const mm = this.onRebuildCallback(this),
-             xm = xm => {
-               xm._swapAndDie(this, !1), this.isReady = mm.isReady
-             };
-           return void(mm.isAsync ? mm.proxy.then(xm) : xm(mm.proxy))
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
+       _notifyActiveMatchingSurveyCallback(UU, pU) {
+         if (this._disposed || !UU.active) return;
+         const aU = ++UU.revision,
+           EU = EU => {
+             if (!this._disposed && UU.active && aU === UU.revision) try {
+               const aU = null != pU ? pU : {
+                   isLoaded: !0
+                 },
+                 cU = JSON.stringify([EU, aU]);
+               if (cU === UU.lastResult) return;
+               UU.lastResult = cU, UU.callback(EU, aU)
+             } catch (UU) {
+               bv.error("Error in active matching surveys callback", UU)
+             }
+           };
+         try {
+ ... (3 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9218-L9323` → after: `L8652-L8657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8652-L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8652-L8657) · [Before (L9218-L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9218-L9323)

```diff
-       _swapAndDie(mm) {
-         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._hardwareTexture?.setUsage(mm._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), mm._hardwareTexture = this._hardwareTexture, mm._setUniqueId(nm._Counter++), xm && (mm._isRGBD = this._isRGBD), this._lodTexture … [truncated]
-         const Qm = this._engine.getLoadedTexturesCache();
-         let am = Qm.indexOf(this); - 1 !== am && Qm.splice(am, 1), am = Qm.indexOf(mm), -1 === am && Qm.push(mm)
-       }
-       dispose() {
-         this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
-       }
-     }
-     nm._Counter = 0
-   },
-   43846: (mm, xm, Qm) => {
-     function am(mm) {
-       return 13 === mm || 14 === mm || 15 === mm || 16 === mm || 17 === mm || 18 === mm || 19 === mm
-     }
- ... (90 more removed lines; see GitHub link above)
+       _getSurveyById(UU) {
+         let pU = null;
+         return this.getSurveys((aU => {
+           var EU;
+           pU = null !== (EU = aU.find((pU => pU.id === UU))) && void 0 !== EU ? EU : null
+         })), pU
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9325-L9333` → after: `L8659-L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8659-L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8659-L8667) · [Before (L9325-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9325-L9333)

```diff
-       dispose() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.effect) {
-           const xm = this.effect;
-           mm ? xm.dispose() : am.b.SetImmediate((() => {
-             xm.mD().onEndFrameObservable.addOnce((() => {
-               xm.dispose()
-             }))
-           })), this.effect = null
+       _checkSurveyEligibility(UU) {
+         if (Ia(this._surveyManager)) return {
+           eligible: !1,
+           reason: ZA
+         };
+         const pU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
+         return pU ? this._surveyManager.checkSurveyEligibility(pU) : {
+           eligible: !1,
+           reason: "Survey not found"
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9365-L9395` → after: `L8670-L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8670-L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8670-L8673) · [Before (L9365-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9365-L9395)

```diff
-     }
- 
-     function ym(mm, xm, Qm, Xm, Om, nm, Ym) {
-       let cm, Km;
-       const ym = (0, am.m)() ? nm?.getHostDocument() : null;
-       cm = "string" === typeof xm ? xm : "string" === typeof xm.vertexSource ? "source:" + xm.vertexSource : "string" === typeof xm.vertexElement ? ym?.getElementById(xm.vertexElement) || xm.vertexElement : xm.vertex || xm, Km = "string" === typeof xm ? xm : "string" === typeof x … [truncated]
-       const Fm = [void 0, void 0],
-         bm = () => {
-           if (Fm[0] && Fm[1]) {
-             const [am, cm] = Fm;
-             (0, gm.e)(mm), (0, gm.j)(am, mm, ((am, Km) => {
-               Ym && (Ym._vertexSourceCodeBeforeMigration = Km), Qm && (am = Qm("vertex", am)), mm.isFragment = !0, (0, gm.j)(cm, mm, ((nm, cm) => {
-                 Ym && (Ym._fragmentSourceCodeBeforeMigration = cm), Qm && (nm = Qm("fragment", nm));
-                 const Km = (0, gm.b)(am, nm, mm);
-                 mm = null;
-                 const ym = function(mm, xm, Qm, am) {
- ... (15 more removed lines; see GitHub link above)
+       _checkSurveyRenderability(UU) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9397-L9509` → after: `L8675-L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8675-L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8675-L8677) · [Before (L9397-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9397-L9509)

```diff
-       em(cm, "Vertex", "", (mm => {
-         Ym && (Ym._rawVertexSourceCode = mm), Fm[0] = mm, bm()
-       }), Om), em(Km, "Fragment", "Pixel", (mm => {
-         Ym && (Ym._rawFragmentSourceCode = mm), Fm[1] = mm, bm()
-       }), Om)
-     }
- 
-     function em(mm, xm, Qm, Xm, nm, gm) {
-       if ("undefined" !== typeof HTMLElement && mm instanceof HTMLElement) {
-         return void Xm((0, am.d)(mm))
-       }
-       if ("source:" === mm.substring(0, 7)) return void Xm(mm.substring(7));
-       if ("base64:" === mm.substring(0, 7)) {
-         return void Xm(window.atob(mm.substring(7)))
-       }
-       const cm = Om.d.GetShadersStore(nm);
- ... (97 more removed lines; see GitHub link above)
+         if (Ia(this._surveyManager)) return {
+           eligible: !1,
+           reason: ZA
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9511-L9522` → after: `L8679-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8679-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8679-L8682) · [Before (L9511-L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9511-L9522)

```diff
-         (0, nm.b)(Xm, this.name, this._processFinalCode, ((mm, Qm) => {
-           this._vertexSourceCode = mm, this._fragmentSourceCode = Qm, this._prepareEffect(xm)
-         }), this._shaderLanguage, this._engine, this)
-       }
-       get key() {
-         return this._key
-       }
-       isReady() {
-         try {
-           return this._isReadyInternal()
-         } catch {
-           return !1
+         const pU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
+         return pU ? this._surveyManager.checkSurveyRenderability(pU) : {
+           eligible: !1,
+           reason: "Survey not found"
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9525-L9568` → after: `L8685-L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8685-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8685-L8694) · [Before (L9525-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9525-L9568)

```diff
-       _isReadyInternal() {
-         return !!this._engine.Pxm || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
-       }
-       mD() {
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
-       getAttributeLocationByName(mm) {
- ... (28 more removed lines; see GitHub link above)
+       canRenderSurvey(UU) {
+         if (Ia(this._surveyManager)) return bv.warn("init was not called"), {
+           visible: !1,
+           disabledReason: ZA
+         };
+         const pU = this._checkSurveyRenderability(UU);
+         return {
+           visible: pU.eligible,
+           disabledReason: pU.reason
+         }
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9570-L9572` → after: `L8696-L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8696-L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8696-L8714) · [Before (L9570-L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9570-L9572)

```diff
-       async whenCompiledAsync() {
-         return await new Promise((mm => {
-           this.executeWhenCompiled(mm)
+       canRenderSurveyAsync(UU, pU) {
+         return Ia(this._surveyManager) ? (bv.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: ZA
+         })) : new Promise((aU => {
+           this.getSurveys((pU => {
+             var EU;
+             const cU = null !== (EU = pU.find((pU => pU.id === UU))) && void 0 !== EU ? EU : null;
+             if (cU) {
+               const UU = this._checkSurveyRenderability(cU);
+               aU({
+                 visible: UU.eligible,
+                 disabledReason: UU.reason
+               })
+             } else aU({
+               visible: !1,
+ ... (3 more added lines; see GitHub link above)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9575-L9595` → after: `L8717-L8752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8717-L8752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8717-L8752) · [Before (L9575-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9575-L9595)

```diff
-       executeWhenCompiled(mm) {
-         this.isReady() ? mm(this) : (this.onCompileObservable.add((xm => {
-           mm(xm)
-         })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
-       }
-       _checkIsReady(mm) {
-         (0, gm.e)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (xm => {
-           this._processCompilationErrors(xm, mm)
-         }), 16, 12e4, !0, ` - Effect: ${"string"===typeof this.name?this.name:this.key}`)
-       }
-       get vertexSourceCode() {
-         return this._vertexSourceCodeOverride && this._fragmentSourceCodeOverride ? this._vertexSourceCodeOverride : this._pipelineContext?._getVertexShaderCode() ?? this._vertexSourceCode
-       }
-       get fragmentSourceCode() {
-         return this._vertexSourceCodeOverride && this._fragmentSourceCodeOverride ? this._fragmentSourceCodeOverride : this._pipelineContext?._getFragmentShaderCode() ?? this._fragmentSourceCode
-       }
- ... (5 more removed lines; see GitHub link above)
+       renderSurvey(UU, pU, aU) {
+         var EU;
+         if (!this._configSource.isCapturing()) return;
+         if (Ia(this._surveyManager)) return void bv.warn("init was not called");
+         const cU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
+         if (!(null == cU ? void 0 : cU.id)) return void bv.warn("Survey not found");
+         if (!rv.includes(cU.type)) return void bv.warn(`Surveys of type ${cU.type} cannot be rendered in the app`);
+         const XU = null == Ua ? void 0 : Ua.querySelector(pU);
+         if (XU) {
+           if (null === (EU = cU.appearance) || void 0 === EU ? void 0 : EU.surveyPopupDelaySeconds) {
+             bv.info(`Rendering survey ${cU.id} with delay of ${cU.appearance.surveyPopupDelaySeconds} seconds`);
+             const UU = setTimeout((() => {
+               var pU, EU;
+               this._renderTimeouts.delete(UU), !this._disposed && this._configSource.isCapturing() && (bv.info(`Rendering survey ${cU.id} with delay of ${null===(pU=cU.appearance)||void 0===pU?void 0:pU.surveyPopupDelaySeconds} seconds`), null === (EU = this._surveyManager) || vo … [truncated]
+             }), 1e3 * cU.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(UU)
+ ... (20 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9597-L9598` → after: `L8754-L8755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8754-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8754-L8755) · [Before (L9597-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9597-L9598)

```diff
-       get rawVertexSourceCode() {
-         return this._rawVertexSourceCode
+       cancelPendingSurvey(UU) {
+         Ia(this._surveyManager) ? bv.warn("init was not called") : this._surveyManager.cancelSurvey(UU)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9600-L9601` → after: `L8757-L8759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8757-L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8757-L8759) · [Before (L9600-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9600-L9601)

```diff
-       get rawFragmentSourceCode() {
-         return this._rawFragmentSourceCode
+       handlePageUnload() {
+         var UU, pU;
+         null === (UU = this._surveyManager) || void 0 === UU || null === (pU = UU.handlePageUnload) || void 0 === pU || pU.call(UU)
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9603-L9620` → after: `L8761-L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8761-L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8761-L8770) · [Before (L9603-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9603-L9620)

```diff
-       getPipelineGenerationOptions() {
-         return {
-           platformName: this._engine.shaderPlatformName,
-           shaderLanguage: this._shaderLanguage,
-           shaderNameOrContent: this.name,
-           key: this._key,
-           defines: this.defines.split("\n"),
-           addGlobalDefines: !1,
-           extendedProcessingOptions: {
-             indexParameters: this._indexParameters,
-             isNDCHalfZRange: this._engine.isNDCHalfZRange,
-             useReverseDepthBuffer: this._engine.useReverseDepthBuffer,
-             supportsUniformBuffers: this._engine.supportsUniformBuffers
-           },
-           extendedCreatePipelineOptions: {
-             transformFeedbackVaryings: this._transformFeedbackVaryings,
- ... (2 more removed lines; see GitHub link above)
+     };
+ 
+     function BA(UU, pU, aU) {
+       if (Ia(UU)) return !1;
+       switch (aU) {
+         case "exact":
+           return UU === pU;
+         case "contains": {
+           const aU = pU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(aU, "i").test(UU)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9622-L9637` → after: `L8772-L8776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8772-L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8772-L8776) · [Before (L9622-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9622-L9637)

```diff
-       }
-       _rebuildProgram(mm, xm, Qm, am) {
-         this._isReady = !1, this._vertexSourceCodeOverride = mm, this._fragmentSourceCodeOverride = xm, this.onError = (mm, xm) => {
-           am && am(xm)
-         }, this.onCompiled = () => {
-           const mm = this.mD().scenes;
-           if (mm)
-             for (let xm = 0; xm < mm.length; xm++) mm[xm].markAllMaterialsAsDirty(127);
-           this._pipelineContext._handlesSpectorRebuildCallback?.(Qm)
-         }, this._fallbacks = null, this._prepareEffect()
-       }
-       _onRenderingStateCompiled(mm) {
-         if (this._pipelineContext = mm, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesName … [truncated]
-           for (let xm = 0; xm < this._attributesNames.length; xm++) {
-             const mm = this._attributesNames[xm];
-             this._attributeLocationByName[mm] = this._attributes[xm]
+         case "regex":
+           try {
+             return new RegExp(pU).test(UU)
+           } catch (UU) {
+             return !1
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9639` → after: `L8778-L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8778-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8778-L8779) · [Before (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9639)

```diff
-         this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Ym.AutomaticallyC … [truncated]
+         default:
+           return !1
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9641-L9668` → after: `L8781-L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8781-L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8781-L8784) · [Before (L9641-L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9641-L9668)

```diff
-       _prepareEffect() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const xm = this._pipelineContext;
-         this._isReady = !1;
-         try {
-           const Qm = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
-             am = Qm ? null : this.defines,
-             Xm = Qm ? this._vertexSourceCodeOverride : this._vertexSourceCode,
-             Om = Qm ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
-             gm = this._engine;
-           this._pipelineContext = (0, nm.e)({
-             existingPipelineContext: mm ? xm : null,
-             vertex: Xm,
-             fragment: Om,
-             context: "WEBGL2" === gm.shaderPlatformName || "WEBGL1" === gm.shaderPlatformName ? gm._gl : void 0,
-             rebuildRebind: (mm, xm, Qm, am) => this._rebuildProgram(mm, xm, Qm, am),
- ... (12 more removed lines; see GitHub link above)
+     }
+     var uA = class {
+         constructor(UU) {
+           this._instance = UU, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new OD, this._checkStep = (UU, pU) => this._checkStepEvent(UU, pU) && this._checkStepUrl(UU, pU) && this._checkStepElement(UU, pU) && this._checkStepProperties(U … [truncated]
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9670-L9680` → after: `L8786-L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8786-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8786-L8790) · [Before (L9670-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9670-L9680)

```diff
-       }
-       _getShaderCodeAndErrorLine(mm, xm, Qm) {
-         const am = Qm ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
-         let Xm = null;
-         if (xm && mm) {
-           const Om = xm.match(am);
-           if (Om && 2 === Om.length) {
-             const xm = parseInt(Om[1]),
-               am = mm.split("\n", -1);
-             am.length >= xm && (Xm = `Offending line [${xm}] in ${Qm?"fragment":"vertex"} code: ${am[xm-1]}`)
-           }
+         init() {
+           var UU, pU;
+           la(null === (UU = this._instance) || void 0 === UU ? void 0 : UU._addCaptureHook) || (this._captureHookUnsubscribe = null === (pU = this._instance) || void 0 === pU ? void 0 : pU._addCaptureHook(((UU, pU) => {
+             this.on(UU, pU)
+           })))
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9682-L9718` → after: `L8792-L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8792-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8792-L8810) · [Before (L9682-L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9682-L9718)

```diff
-         return [mm, Xm]
-       }
-       _processCompilationErrors(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this._compilationError = "string" === typeof mm?.stack ? mm.stack : mm?.message ?? String(mm);
-         const Qm = this._attributesNames,
-           am = this._fallbacks;
-         if (Xm.c.Error("Unable to compile effect:"), Xm.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Xm.c.Error(`Attributes: ${Qm.join(" ")}`), Xm.c.Error("Defines:\n" + this.defines), Ym.LogShaderCodeOnCompilationError) {
-           let mm, xm = null,
-             Qm = null;
-           this._pipelineContext?._getVertexShaderCode() && ([mm, xm] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), mm && (Xm.c.Error("Vertex code:"), Xm.c.Error(mm))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
-         }
-         Xm.c.Error("Error: " + this._compilationError);
-         const Om = () => {
-           this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
-             effect: this,
- ... (21 more removed lines; see GitHub link above)
+         dispose() {
+           var UU, pU;
+           null === (UU = this._captureHookUnsubscribe) || void 0 === UU || UU.call(this), this._captureHookUnsubscribe = void 0, null === (pU = this._instance) || void 0 === pU || null === (pU = pU.autocapture) || void 0 === pU || pU.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(UU) {
+           var pU, aU;
+           if (!la(null === (pU = this._instance) || void 0 === pU ? void 0 : pU._addCaptureHook) && (UU.forEach((UU => {
+               var pU;
+               this._actionRegistry.add(UU), null === (pU = UU.steps) || void 0 === pU || pU.forEach((UU => {
+                 this._actionEvents.add((null == UU ? void 0 : UU.event) || "")
+               }))
+             })), null === (aU = this._instance) || void 0 === aU ? void 0 : aU.autocapture)) {
+             const UU = new Set;
+             this._actionRegistry.forEach((pU => {
+               var aU;
+               null === (aU = pU.steps) || void 0 === aU || aU.forEach((pU => {
+ ... (3 more added lines; see GitHub link above)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9723-L9859` → after: `L8813-L8814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8813-L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8813-L8814) · [Before (L9723-L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9723-L9859)

```diff
-         this._engine.setTextureArray(this._samplers[mm], this._uniforms[mm], xm, mm)
-       }
-       bindUniformBuffer(mm, xm) {
-         const Qm = this._uniformBuffersNames[xm];
-         void 0 === Qm || Ym._BaseCache[Qm] === mm && this._engine._features.useUBOBindingCache || (Ym._BaseCache[Qm] = mm, this._engine.bindUniformBufferBase(mm, Qm, xm))
-       }
-       bindUniformBlock(mm, xm) {
-         this._engine.bindUniformBlock(this._pipelineContext, mm, xm)
-       }
-       setInt(mm, xm) {
-         return this._pipelineContext.setInt(mm, xm), this
-       }
-       setInt2(mm, xm, Qm) {
-         return this._pipelineContext.setInt2(mm, xm, Qm), this
-       }
-       setInt3(mm, xm, Qm, am) {
- ... (121 more removed lines; see GitHub link above)
+         replace(UU) {
+           this._actionRegistry.clear(), this._actionEvents.clear(), this.register(UU)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9861-L9915` → after: `L8816-L8819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8816-L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8816-L8819) · [Before (L9861-L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9861-L9915)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, nm.l)(this._pipelineContext), this._engine._r … [truncated]
-       }
-       static RegisterShader(mm, xm, Qm) {
-         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         xm && (Om.d.GetShadersStore(am)[`${mm}PixelShader`] = xm), Qm && (Om.d.GetShadersStore(am)[`${mm}VertexShader`] = Qm)
-       }
-       static ResetCache() {
-         Ym._BaseCache = {}
-       }
-     }
-     Ym.LogShaderCodeOnCompilationError = !0, Ym.PersistentMode = !1, Ym.AutomaticallyClearCodeCache = !1, Ym._UniqueIdSeed = 0, Ym._BaseCache = {}, Ym.ShadersStore = Om.d.ShadersStore, Ym.IncludesShadersStore = Om.d.IncludesShadersStore
-   },
-   44199: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => am
-     });
- ... (39 more removed lines; see GitHub link above)
+         on(UU, pU) {
+           null != pU && 0 != UU.length && (this._actionEvents.has(UU) || this._actionEvents.has(pU.event)) && this._actionRegistry.forEach((UU => {
+             this._checkAction(pU, UU) && this._debugEventEmitter.emit("actionCaptured", UU.name)
+           }))
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9917-L9993` → after: `L8821-L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8821-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8821-L8838) · [Before (L9917-L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9917-L9993)

```diff
-         return mm
-       }
-     }
-   },
-   44047: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Km,
-       g: () => km,
-       i: () => Zm
-     });
-     var am = Qm(43753),
-       Xm = Qm(43874),
-       Om = Qm(43896),
-       nm = Qm(44022);
-     const gm = new Xm.b,
-       Ym = new Xm.b,
- ... (61 more removed lines; see GitHub link above)
+         _addActionHook(UU) {
+           this.onAction("actionCaptured", (pU => UU(pU)))
+         }
+         _checkAction(UU, pU) {
+           if (null == (null == pU ? void 0 : pU.steps)) return !1;
+           for (const aU of pU.steps)
+             if (this._checkStep(UU, aU)) return !0;
+           return !1
+         }
+         onAction(UU, pU) {
+           return this._debugEventEmitter.on(UU, pU)
+         }
+         _checkStepUrl(UU, pU) {
+           if (null == pU ? void 0 : pU.url) {
+             var aU;
+             const EU = null == UU || null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$current_url;
+ ... (2 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9995-L10137` → after: `L8840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8840) · [Before (L9995-L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9995-L10137)

```diff
-           return xm
-       }
-     }
-     const Pm = nm.c,
-       tm = am.b,
-       Jm = Pm.prototype._updateMatrixForUniform,
-       Am = am.b.prototype.setMatrix;
- 
-     function Zm() {
-       am.b.prototype.setMatrix = Am, tm._setMatrixOverride = void 0, Pm.prototype._updateMatrixForUniform = Jm, Pm.prototype._updateMatrixForUniformOverride = void 0
-     }
- 
-     function km() {
-       tm.prototype._setMatrixOverride = Am, tm.prototype.setMatrix = function(mm, xm) {
-         return this._setMatrixOverride(mm, um(mm, xm)), this
-       }, Pm.prototype._updateMatrixForUniformOverride = Jm, Pm.prototype._updateMatrixForUniform = function(mm, xm) {
- ... (127 more removed lines; see GitHub link above)
+           return !0
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10139-L10140` → after: `L8842-L8843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8842-L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8842-L8843) · [Before (L10139-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10139-L10140)

```diff
-         get globalHue() {
-           return this._globalHue
+         _checkStepElement(UU, pU) {
+           return !!this._checkStepHref(UU, pU) && !!this._checkStepText(UU, pU) && !!this._checkStepSelector(UU, pU)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10142-L10143` → after: `L8845-L8882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8845-L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8845-L8882) · [Before (L10142-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10142-L10143)

```diff
-         set globalHue(mm) {
-           this._globalHue = mm, this._dirty = !0
+         _checkStepHref(UU, pU) {
+           var aU;
+           if (!(null == pU ? void 0 : pU.href)) return !0;
+           const EU = this._getElementsList(UU);
+           if (EU.length > 0) return EU.some((UU => BA(UU.href, pU.href, pU.href_matching || "exact")));
+           const cU = (null == UU || null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$elements_chain) || "";
+           return !!cU && BA(function(UU) {
+             const pU = UU.match(/(?::|")href="(.*?)"/);
+             return pU ? pU[1] : ""
+           }(cU), pU.href, pU.href_matching || "exact")
+         }
+         _checkStepText(UU, pU) {
+           var aU;
+           if (!(null == pU ? void 0 : pU.text)) return !0;
+           const EU = this._getElementsList(UU);
+           if (EU.length > 0) return EU.some((UU => BA(UU.text, pU.text, pU.text_matching || "exact") || BA(UU.$el_text, pU.text, pU.text_matching || "exact")));
+ ... (22 more added lines; see GitHub link above)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10145-L10146` → after: `L8884-L8886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8884-L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8884-L8886) · [Before (L10145-L10146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10145-L10146)

```diff
-         get globalDensity() {
-           return this._globalDensity
+         _getElementsList(UU) {
+           var pU;
+           return null == (null == UU || null === (pU = UU.properties) || void 0 === pU ? void 0 : pU.$elements) ? [] : null == UU ? void 0 : UU.properties.$elements
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10148-L10149` → after: `L8888-L8895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8888-L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8888-L8895) · [Before (L10148-L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10148-L10149)

```diff
-         set globalDensity(mm) {
-           this._globalDensity = mm, this._dirty = !0
+         _checkStepProperties(UU, pU) {
+           return !(null == pU ? void 0 : pU.properties) || 0 === pU.properties.length || Dv(pU.properties.reduce(((UU, pU) => {
+             const aU = Ta(pU.value) ? pU.value.map(String) : null != pU.value ? [String(pU.value)] : [];
+             return UU[pU.key] = {
+               values: aU,
+               operator: pU.operator || "exact"
+             }, UU
+           }), {}), null == UU ? void 0 : UU.properties)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10151-L10152` → after: `L8897-L8901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8897-L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8897-L8901) · [Before (L10151-L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10151-L10152)

```diff
-         get globalSaturation() {
-           return this._globalSaturation
+       },
+       YA = class {
+         constructor(UU, pU) {
+           var aU, EU;
+           this._pendingActivatedItems = [], this._instance = UU, this._onActivationChanged = pU, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (aU = this._instance) || void 0 === aU || null = … [truncated]
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10154-L10155` → after: `L8903-L8904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8903-L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8903-L8904) · [Before (L10154-L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10154-L10155)

```diff
-         set globalSaturation(mm) {
-           this._globalSaturation = mm, this._dirty = !0
+         _shouldPersistArmedActivation(UU) {
+           return !1
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10157-L10158` → after: `L8906-L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8906-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8906-L8907) · [Before (L10157-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10157-L10158)

```diff
-         get globalExposure() {
-           return this._globalExposure
+         _getActivationTimestampsKey() {
+           return null
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10160-L10161` → after: `L8909-L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8909-L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8909-L8912) · [Before (L10160-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10160-L10161)

```diff
-         set globalExposure(mm) {
-           this._globalExposure = mm, this._dirty = !0
+         _writeActivationTimestamps(UU) {}
+         _clearActivationTimestampsStore() {}
+         _doesEventMatchFilter(UU, pU) {
+           return !!UU && Dv(UU.propertyFilters, null == pU ? void 0 : pU.properties)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10163-L10164` → after: `L8914-L8924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8914-L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8914-L8924) · [Before (L10163-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10163-L10164)

```diff
-         get highlightsHue() {
-           return this._highlightsHue
+         _buildEventToItemMap(UU, pU) {
+           const aU = new Map;
+           return UU.forEach((UU => {
+             var EU;
+             null === (EU = UU.conditions) || void 0 === EU || null === (EU = EU[pU]) || void 0 === EU || null === (EU = EU.values) || void 0 === EU || EU.forEach((pU => {
+               if (null == pU ? void 0 : pU.name) {
+                 const EU = aU.get(pU.name) || [];
+                 EU.push(UU.id), aU.set(pU.name, EU)
+               }
+             }))
+           })), aU
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10166-L10167` → after: `L8926-L8935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8926-L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8926-L8935) · [Before (L10166-L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10166-L10167)

```diff
-         set highlightsHue(mm) {
-           this._highlightsHue = mm, this._dirty = !0
+         _getMatchingItems(UU, pU, aU) {
+           const EU = (aU === qh ? this._eventToItems : this._cancelEventToItems).get(UU);
+           let cU = [];
+           return this._getItems((UU => {
+             cU = UU.filter((UU => null == EU ? void 0 : EU.includes(UU.id)))
+           })), cU.filter((EU => {
+             var cU;
+             const XU = null === (cU = EU.conditions) || void 0 === cU || null === (cU = cU[aU]) || void 0 === cU || null === (cU = cU.values) || void 0 === cU ? void 0 : cU.find((pU => pU.name === UU));
+             return this._doesEventMatchFilter(XU, pU)
+           }))
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10169-L10170` → after: `L8937-L8938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8937-L8938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8937-L8938) · [Before (L10169-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10169-L10170)

```diff
-         get highlightsDensity() {
-           return this._highlightsDensity
+         register(UU) {
+           this._register(UU, !1)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10172-L10173` → after: `L8940-L8941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8940-L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8940-L8941) · [Before (L10172-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10172-L10173)

```diff
-         set highlightsDensity(mm) {
-           this._highlightsDensity = mm, this._dirty = !0
+         replace(UU) {
+           this._register(UU, !0)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10175-L10176` → after: `L8943-L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8943-L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8943-L8945) · [Before (L10175-L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10175-L10176)

```diff
-         get highlightsSaturation() {
-           return this._highlightsSaturation
+         _register(UU, pU) {
+           var aU;
+           la(null === (aU = this._instance) || void 0 === aU ? void 0 : aU._addCaptureHook) || (this._setupEventBasedItems(UU, pU), this._setupActionBasedItems(UU, pU))
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10178-L10179` → after: `L8947-L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8947-L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8947-L8965) · [Before (L10178-L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10178-L10179)

```diff
-         set highlightsSaturation(mm) {
-           this._highlightsSaturation = mm, this._dirty = !0
+         _setupActionBasedItems(UU, pU) {
+           const aU = UU.filter((UU => {
+             var pU;
+             return null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length
+           }));
+           var EU;
+           if (pU && this._actionToItems.clear(), 0 === aU.length) return void(pU && (null === (EU = this._actionMatcher) || void 0 === EU || EU.replace([])));
+           this._actionMatcher || (this._actionMatcher = new uA(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((UU => this.onAction(UU))));
+           const cU = [];
+           aU.forEach((UU => {
+             var pU;
+             null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || pU.values.forEach((pU => {
+               if (cU.push(pU), pU.name) {
+                 var aU;
+                 const EU = null !== (aU = this._actionToItems.get(pU.name)) && void 0 !== aU ? aU : [];
+                 EU.includes(UU.id) || EU.push(UU.id), this._actionToItems.set(pU.name, EU)
+ ... (3 more added lines; see GitHub link above)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10181-L10182` → after: `L8967-L8974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8967-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8967-L8974) · [Before (L10181-L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10181-L10182)

```diff
-         get highlightsExposure() {
-           return this._highlightsExposure
+         _mergeItemMaps(UU, pU) {
+           pU.forEach(((pU, aU) => {
+             var EU;
+             const cU = null !== (EU = UU.get(aU)) && void 0 !== EU ? EU : [];
+             pU.forEach((UU => {
+               cU.includes(UU) || cU.push(UU)
+             })), UU.set(aU, cU)
+           }))
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10184-L10185` → after: `L8976-L8993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8976-L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8976-L8993) · [Before (L10184-L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10184-L10185)

```diff
-         set highlightsExposure(mm) {
-           this._highlightsExposure = mm, this._dirty = !0
+         _setupEventBasedItems(UU, pU) {
+           var aU, EU;
+           const cU = UU.filter((UU => {
+               var pU, aU;
+               return (null === (pU = UU.conditions) || void 0 === pU ? void 0 : pU.events) && (null === (aU = UU.conditions) || void 0 === aU || null === (aU = aU.events) || void 0 === aU || null === (aU = aU.values) || void 0 === aU ? void 0 : aU.length) > 0
+             })),
+             XU = UU.filter((UU => {
+               var pU, aU;
+               return (null === (pU = UU.conditions) || void 0 === pU ? void 0 : pU.cancelEvents) && (null === (aU = UU.conditions) || void 0 === aU || null === (aU = aU.cancelEvents) || void 0 === aU || null === (aU = aU.values) || void 0 === aU ? void 0 : aU.length) > 0
+             })),
+             dU = this._buildEventToItemMap(UU, qh),
+             HU = this._buildEventToItemMap(UU, lh);
+           pU ? (this._eventToItems = dU, this._cancelEventToItems = HU) : (this._mergeItemMaps(this._eventToItems, dU), this._mergeItemMaps(this._cancelEventToItems, HU)), (0 !== cU.length || 0 !== XU.length || UU.some((UU => {
+             var pU;
+             return null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length
+           }))) && (null !== (aU = this._captureHookUnsubscribe) && void 0 !== aU || (this._captureHookUnsubscribe = null === (EU = this._instance) || void 0 === EU ? void 0 : EU._addCaptureHook(((UU, pU) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10187-L10188` → after: `L8995-L9024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8995-L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8995-L9024) · [Before (L10187-L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10187-L10188)

```diff
-         get midtonesHue() {
-           return this._midtonesHue
+         onEvent(UU, pU) {
+           var aU, EU;
+           const cU = this._getLogger(),
+             XU = (null == pU || null === (aU = pU.properties) || void 0 === aU ? void 0 : aU.$survey_id) || (null == pU || null === (EU = pU.properties) || void 0 === EU ? void 0 : EU.$product_tour_id);
+           if (XU && this.getActivatedIds().includes(XU)) {
+             const aU = this._activationOutcome(UU, XU, pU);
+             if ("consume" === aU) return cU.info("event consumed activated item, removing it", {
+               event: UU,
+               itemId: XU
+             }), void this._deactivateItems([XU]);
+             if ("persist" === aU) return cU.info("shown item promoted to persisted activation", {
+               event: UU,
+               itemId: XU
+             }), this._persistActivation(XU), void this._clearActivationTimestamps([XU])
+           }
+           if (this._cancelEventToItems.has(UU)) {
+ ... (14 more added lines; see GitHub link above)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10190-L10191` → after: `L9026-L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9026-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9026-L9027) · [Before (L10190-L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10190-L10191)

```diff
-         set midtonesHue(mm) {
-           this._midtonesHue = mm, this._dirty = !0
+         onAction(UU) {
+           this._actionToItems.has(UU) && this._activateItems(this._actionToItems.get(UU) || [])
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10193-L10194` → after: `L9029-L9057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9029-L9057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9029-L9057) · [Before (L10193-L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10193-L10194)

```diff
-         get midtonesDensity() {
-           return this._midtonesDensity
+         _activateItems(UU) {
+           var pU, aU;
+           if (0 === UU.length) return;
+           const EU = !!(null === (pU = this._instance) || void 0 === pU || null === (aU = pU.get_session_id) || void 0 === aU ? void 0 : aU.call(pU)),
+             cU = [];
+           for (const XU of UU) EU && this._shouldPersistArmedActivation(XU) ? this._persistActivation(XU) && this._recordActivationTimestamp(XU) : cU.push(XU);
+           cU.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...cU])]), this._getLogger().info("updating activated items", {
+             activatedItems: this.getActivatedIds()
+           }), this._notifyActivationChanged()
+         }
+         _persistActivation(UU) {
+           this._pendingActivatedItems = this._pendingActivatedItems.filter((pU => pU !== UU));
+           const pU = this._getPersistedActivatedIds();
+           return !pU.includes(UU) && (this._setActivatedItems([...pU, UU]), this._stampActivationSession(), !0)
+         }
+         _deactivateItems(UU) {
+ ... (13 more added lines; see GitHub link above)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10196-L10197` → after: `L9059-L9071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9059-L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9059-L9071) · [Before (L10196-L10197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10196-L10197)

```diff
-         set midtonesDensity(mm) {
-           this._midtonesDensity = mm, this._dirty = !0
+         _getRawActivationTimestamps() {
+           var UU;
+           const pU = this._getActivationTimestampsKey();
+           if (!pU) return {};
+           const aU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[pU];
+           return aU && "object" == typeof aU ? aU : {}
+         }
+         _recordActivationTimestamp(UU) {
+           if (!this._getActivationTimestampsKey()) return;
+           const pU = this._getRawActivationTimestamps();
+           this._writeActivationTimestamps(rc(rc({}, pU), {}, {
+             [UU]: Date.now()
+           }))
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10199-L10200` → after: `L9073-L9079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9073-L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9073-L9079) · [Before (L10199-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10199-L10200)

```diff
-         get midtonesSaturation() {
-           return this._midtonesSaturation
+         _clearActivationTimestamps(UU) {
+           if (!this._getActivationTimestampsKey()) return;
+           const pU = this._getRawActivationTimestamps(),
+             aU = {};
+           let EU = !1;
+           for (const [cU, XU] of Object.entries(pU)) UU.includes(cU) ? EU = !0 : aU[cU] = XU;
+           EU && (qa(aU) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(aU))
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10202-L10203` → after: `L9081-L9082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9081-L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9081-L9082) · [Before (L10202-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10202-L10203)

```diff
-         set midtonesSaturation(mm) {
-           this._midtonesSaturation = mm, this._dirty = !0
+         _clearAllActivationTimestamps() {
+           this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10205-L10206` → after: `L9084-L9087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9084-L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9084-L9087) · [Before (L10205-L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10205-L10206)

```diff
-         get midtonesExposure() {
-           return this._midtonesExposure
+         getActivationTimestamp(UU) {
+           if (!this._getPersistedActivatedIds().includes(UU)) return;
+           const pU = this._getRawActivationTimestamps()[UU];
+           return Za(pU) ? pU : void 0
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10208-L10209` → after: `L9089-L9117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9089-L9117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9089-L9117) · [Before (L10208-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10208-L10209)

```diff
-         set midtonesExposure(mm) {
-           this._midtonesExposure = mm, this._dirty = !0
+         _getRawPersistedActivatedIds() {
+           var UU;
+           const pU = this._getActivatedKey();
+           return (null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[pU]) || []
+         }
+         _getPersistedActivatedIds() {
+           var UU, pU, aU;
+           const EU = this._getRawPersistedActivatedIds();
+           if (0 === EU.length) return [];
+           const cU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[this._getActivatedSessionKey()],
+             XU = null === (pU = this._instance) || void 0 === pU || null === (aU = pU.get_session_id) || void 0 === aU ? void 0 : aU.call(pU);
+           return XU && cU === XU ? EU : []
+         }
+         _stampActivationSession() {
+           var UU, pU;
+           const aU = null === (UU = this._instance) || void 0 === UU || null === (pU = UU.get_session_id) || void 0 === pU ? void 0 : pU.call(UU);
+ ... (13 more added lines; see GitHub link above)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10211-L10212` → after: `L9119-L9120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9119-L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9119-L9120) · [Before (L10211-L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10211-L10212)

```diff
-         get shadowsHue() {
-           return this._shadowsHue
+         getActivatedIds() {
+           return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((UU => !this._isItemPermanentlyIneligible(UU)))
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10214-L10215` → after: `L9122-L9124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9122-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9122-L9124) · [Before (L10214-L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10214-L10215)

```diff
-         set shadowsHue(mm) {
-           this._shadowsHue = mm, this._dirty = !0
+         dispose() {
+           var UU, pU, aU;
+           null === (UU = this._sessionIdUnsubscribe) || void 0 === UU || UU.call(this), this._sessionIdUnsubscribe = void 0, null === (pU = this._captureHookUnsubscribe) || void 0 === pU || pU.call(this), this._captureHookUnsubscribe = void 0, null === (aU = this._actionMatcher)  … [truncated]
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10217-L10218` → after: `L9126-L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9126-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9126-L9127) · [Before (L10217-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10217-L10218)

```diff
-         get shadowsDensity() {
-           return this._shadowsDensity
+         reset() {
+           this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10220-L10221` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9129-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9129-L9130) · [Before (L10220-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10220-L10221)

```diff
-         set shadowsDensity(mm) {
-           this._shadowsDensity = mm, this._dirty = !0
+         getEventToItemsMap() {
+           return this._eventToItems
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10223-L10224` → after: `L9132-L9133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9132-L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9132-L9133) · [Before (L10223-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10223-L10224)

```diff
-         get shadowsSaturation() {
-           return this._shadowsSaturation
+         _getActionMatcher() {
+           return this._actionMatcher
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10226-L10227` → after: `L9135-L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9135-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9135-L9138) · [Before (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10226-L10227)

```diff
-         set shadowsSaturation(mm) {
-           this._shadowsSaturation = mm, this._dirty = !0
+       },
+       NA = class extends YA {
+         constructor(UU, pU) {
+           super(UU, pU)
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10229-L10230` → after: `L9140-L9141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9140-L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9140-L9141) · [Before (L10229-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10229-L10230)

```diff
-         get shadowsExposure() {
-           return this._shadowsExposure
+         _getActivatedKey() {
+           return sp
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10232-L10233` → after: `L9143-L9144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9143-L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9143-L9144) · [Before (L10232-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10232-L10233)

```diff
-         set shadowsExposure(mm) {
-           this._shadowsExposure = mm, this._dirty = !0
+         _getActivatedSessionKey() {
+           return hp
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10235-L10236` → after: `L9146-L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9146-L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9146-L9147) · [Before (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10235-L10236)

```diff
-         getClassName() {
-           return "ColorCurves"
+         _getActivationTimestampsKey() {
+           return Dp
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10238-L10239` → after: `L9149-L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9149-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9149-L9153) · [Before (L10238-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10238-L10239)

```diff
-         _getColorGradingDataToRef(xm, Qm, am, Xm, Om) {
-           null != xm && (xm = mm._Clamp(xm, 0, 360), Qm = mm._Clamp(Qm, -100, 100), am = mm._Clamp(am, -100, 100), Xm = mm._Clamp(Xm, -100, 100), Qm = mm._ApplyColorGradingSliderNonlinear(Qm), Qm *= .5, Xm = mm._ApplyColorGradingSliderNonlinear(Xm), Qm < 0 && (Qm *= -1, xm = (xm  … [truncated]
+         _writeActivationTimestamps(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU || pU.register({
+             $surveys_activated_timestamps: UU
+           })
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10241-L10244` → after: `L9155-L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9155-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9155-L9157) · [Before (L10241-L10244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10241-L10244)

```diff
-         static _ApplyColorGradingSliderNonlinear(mm) {
-           mm /= 100;
-           let xm = Math.abs(mm);
-           return xm = Math.pow(xm, 2), mm < 0 && (xm *= -1), xm *= 100, xm
+         _clearActivationTimestampsStore() {
+           var UU;
+           null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_timestamps")
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10246-L10278` → after: `L9159-L9166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9159-L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9159-L9166) · [Before (L10246-L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10246-L10278)

```diff
-         static _FromHSBToRef(xm, Qm, am, Xm) {
-           let Om = mm._Clamp(xm, 0, 360);
-           const nm = mm._Clamp(Qm / 100, 0, 1),
-             gm = mm._Clamp(am / 100, 0, 1);
-           if (0 === nm) Xm.r = gm, Xm.g = gm, Xm.b = gm;
-           else {
-             Om /= 60;
-             const mm = Math.floor(Om),
-               xm = Om - mm,
-               Qm = gm * (1 - nm),
-               am = gm * (1 - nm * xm),
-               Ym = gm * (1 - nm * (1 - xm));
-             switch (mm) {
-               case 0:
-                 Xm.r = gm, Xm.g = Ym, Xm.b = Qm;
-                 break;
- ... (17 more removed lines; see GitHub link above)
+         _shouldPersistArmedActivation(UU) {
+           var pU;
+           let aU;
+           this._getItems((pU => {
+             aU = pU.find((pU => pU.id === UU))
+           }));
+           const EU = null == aU || null === (pU = aU.appearance) || void 0 === pU ? void 0 : pU.surveyPopupDelaySeconds;
+           return Za(EU) && EU > 0
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10280-L10281` → after: `L9168-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9168-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9168-L9169) · [Before (L10280-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10280-L10281)

```diff
-         static _Clamp(mm, xm, Qm) {
-           return Math.min(Math.max(mm, xm), Qm)
+         _getShownEventName() {
+           return Ih
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10283-L10538` → after: `L9171-L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9171-L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9171-L9229) · [Before (L10283-L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10283-L10538)

```diff
-         clone() {
-           return Am.d.Clone((() => new mm), this)
-         }
-         serialize() {
-           return Am.d.Serialize(this)
-         }
-         _bind(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
-             Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
-             am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
-           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
-         }
-       }, (() => {
-         const nm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], Om = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], Fm = [(0, Xm.D)()], bm = [(0, Xm.D)()], Vm = [(0, Xm.D)()], (0, am.i)(null, null, xm, {
-           kind: "field",
- ... (240 more removed lines; see GitHub link above)
+         _getItems(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || pU.getSurveys(UU)
+         }
+         _cancelPendingItem(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || pU.cancelPendingSurvey(UU)
+         }
+         _getLogger() {
+           return bv
+         }
+         _setActivatedItems(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU || pU.register({
+             $surveys_activated: UU
+           })
+ ... (43 more added lines; see GitHub link above)
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10540-L10541` → after: `L9231-L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9231-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9231-L9252) · [Before (L10540-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10540-L10541)

```diff
-           get colorCurvesEnabled() {
-             return this._colorCurvesEnabled
+           return pU
+         }
+         set(UU, pU) {
+           this._instance.register("string" == typeof UU ? {
+             [UU]: pU
+           } : UU)
+         }
+         remove(UU) {
+           "string" != typeof UU ? UU.forEach((UU => this._instance.unregister(UU))) : this._instance.unregister(UU)
+         }
+       },
+       GA = class {
+         constructor(UU) {
+           this._instance = UU
+         }
+         get() {
+ ... (6 more added lines; see GitHub link above)
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10543-L10544` → after: `L9254-L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9254-L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9254-L9270) · [Before (L10543-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10543-L10544)

```diff
-           set colorCurvesEnabled(mm) {
-             this._colorCurvesEnabled !== mm && (this._colorCurvesEnabled = mm, this._updateParameters())
+         }
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
+         }
+         isCapturing() {
+           return this._instance.is_capturing()
+         }
+         getExtensions() {
+           const UU = null == sa ? void 0 : sa.__PosthogExtensions__;
+           if (!UU) return;
+           const {
+             generateSurveys: pU,
+             loadExternalDependency: aU
+           } = UU;
+           return {
+             generateSurveys: pU ? UU => pU(this._instance, UU) : void 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10546-L10635` → after: `L9272-L9287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9272-L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9272-L9287) · [Before (L10546-L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10546-L10635)

```diff
-           get colorGradingTexture() {
-             return this._colorGradingTexture
-           }
-           set colorGradingTexture(mm) {
-             this._colorGradingTexture !== mm && (this._colorGradingTexture = mm, this._updateParameters())
-           }
-           get colorGradingEnabled() {
-             return this._colorGradingEnabled
-           }
-           set colorGradingEnabled(mm) {
-             this._colorGradingEnabled !== mm && (this._colorGradingEnabled = mm, this._updateParameters())
-           }
-           get colorGradingWithGreenDepth() {
-             return this._colorGradingWithGreenDepth
-           }
-           set colorGradingWithGreenDepth(mm) {
- ... (74 more removed lines; see GitHub link above)
+         }
+         createEventReceiver(UU) {
+           return new NA(this._instance, UU)
+         }
+         onMatchingConditionsChanged(UU) {
+           const pU = this._instance._addCaptureHook((pU => {
+               "$pageview" !== pU && pU !== Ih && pU !== Zh && pU !== xh || UU()
+             })),
+             aU = () => UU();
+           wd(mp, "PHSurveyShown", aU);
+           let EU = !1;
+           const cU = this._instance.onFeatureFlags((() => {
+             EU && UU()
+           }));
+           return EU = !0, () => {
+             EU = !1, pU(), cU(), null == mp || mp.removeEventListener("PHSurveyShown", aU)
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10637-L10638` → after: `L9289-L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9289-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9289-L9515) · [Before (L10637-L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10637-L10638)

```diff
-           get vignetteEnabled() {
-             return this._vignetteEnabled
+         }
+       };
+     const SA = (null == mp ? void 0 : mp.location) ? ks(mp.location.hash, "__posthog") || ks(location.hash, "state") : null,
+       iA = "_postHogToolbarParams",
+       jA = jd("[Toolbar]"),
+       eA = jd("[FeatureFlags]"),
+       QA = jd("[FeatureFlags]", {
+         debugEnabled: !0
+       }),
+       tA = "\" failed. Feature flags didn't load in time.",
+       JA = [502, 504],
+       yA = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
+       kA = "connection_error",
+       oA = UU => {
+         const pU = {};
+         for (let aU = 0; UU.length > aU; aU++) pU[UU[aU]] = !0;
+ ... (211 more added lines; see GitHub link above)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10640-L10641` → after: `L9517-L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9517-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9517-L9566) · [Before (L10640-L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10640-L10641)

```diff
-           set vignetteEnabled(mm) {
-             this._vignetteEnabled !== mm && (this._vignetteEnabled = mm, this._updateParameters())
+         };
+         this._receivedFeatureFlags({
+           flags: hU
+         })
+       }
+       get hasLoadedFlags() {
+         return this._hasLoadedFlags
+       }
+       getFlags() {
+         return Object.keys(this.getFlagVariants())
+       }
+       getFlagsWithDetails() {
+         const UU = this._prop(sU),
+           pU = this._prop(rU),
+           aU = this._prop(TU);
+         if (!aU && !pU) return UU || {};
+ ... (34 more added lines; see GitHub link above)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10643-L10644` → after: `L9568-L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9568-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9568-L9601) · [Before (L10643-L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10643-L10644)

```diff
-           get ditheringEnabled() {
-             return this._ditheringEnabled
+         }))
+       }
+       getFlagVariants() {
+         const UU = this._prop(nU),
+           pU = this._prop(rU);
+         if (!pU) return UU || {};
+         const aU = td({}, UU || {}),
+           EU = Object.keys(pU);
+         for (let cU = 0; EU.length > cU; cU++) aU[EU[cU]] = pU[EU[cU]];
+         return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
+           enabledFlags: UU,
+           overriddenFlags: pU,
+           finalFlags: aU
+         }), this._override_warning = !0), aU
+       }
+       getFlagPayloads() {
+ ... (18 more added lines; see GitHub link above)
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10646-L10647` → after: `L9603-L9836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9603-L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9603-L9836) · [Before (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10646-L10647)

```diff
-           set ditheringEnabled(mm) {
-             this._ditheringEnabled !== mm && (this._ditheringEnabled = mm, this._updateParameters())
+         })), this._reloadDebouncer = setTimeout((() => {
+           this._callFlagsEndpoint()
+         }), 5)))
+       }
+       reloadFeatureFlagsAsync() {
+         return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
+           status: "skipped"
+         }) : new Promise((UU => {
+           this._pendingReloads.add(UU), this.reloadFeatureFlags()
+         }))
+       }
+       _settleReloads(UU, pU) {
+         UU.forEach((UU => UU({
+           status: pU
+         }))), UU.clear()
+       }
+ ... (218 more added lines; see GitHub link above)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10649-L10650` → after: `L9838-L9841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9838-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9838-L9841) · [Before (L10649-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10649-L10650)

```diff
-           get ditheringIntensity() {
-             return this._ditheringIntensity
+           try {
+             pU(HU)
+           } catch (UU) {
+             aU._logger.error("Remote config feature flag callback failed", UU)
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10652-L10653` → after: `L9843-L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9843-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9843-L9906) · [Before (L10652-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10652-L10653)

```diff
-           set ditheringIntensity(mm) {
-             this._ditheringIntensity !== mm && (this._ditheringIntensity = mm, this._updateParameters())
+         }))()
+       }
+       isFeatureEnabled(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (pU.fresh && !this._flagsLoadedFromRemote) return pU.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + UU + tA), pU.defaultValue;
+         const aU = this.getFeatureFlag(UU, pU);
+         return la(aU) ? pU.defaultValue : !!aU
+       }
+       addFeatureFlagsHandler(UU) {
+         this.featureFlagEventHandlers.push(UU)
+       }
+       removeFeatureFlagsHandler(UU) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((pU => pU !== UU))
+       }
+       receivedFeatureFlags(UU, pU, aU) {
+ ... (48 more added lines; see GitHub link above)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10655-L10656` → after: `L9908-L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9908-L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9908-L9987) · [Before (L10655-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10655-L10656)

```diff
-           get skipFinalColorClamp() {
-             return this._skipFinalColorClamp
+           let rU = MU,
+             TU = KU,
+             fU = hU;
+           if (null == cU ? void 0 : cU.partialResponse) {
+             const UU = Object.keys(rU),
+               cU = TU || {};
+             rU = rc(rc({}, pU), rU), TU = rc(rc({}, aU), cU), UU.forEach((UU => {
+               UU in cU || null == TU || delete TU[UU]
+             })), fU = rc(rc({}, EU), fU)
+           } else if (UU.errorsWhileComputingFlags)
+             if (hU) {
+               const UU = new Set(Object.keys(hU).filter((UU => {
+                 var pU;
+                 return !(null === (pU = hU[UU]) || void 0 === pU ? void 0 : pU.failed)
+               })));
+               rU = rc(rc({}, pU), Object.fromEntries(Object.entries(rU).filter((pU => {
+ ... (64 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10658-L10659` → after: `L9989-L10008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9989-L10008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9989-L10008) · [Before (L10658-L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10658-L10659)

```diff
-           set skipFinalColorClamp(mm) {
-             this._skipFinalColorClamp !== mm && (this._skipFinalColorClamp = mm, this._updateParameters())
+           if (UU && "object" == typeof UU) return this._set({
+             [rU]: UU
+           }), this._fireFeatureFlagsCallbacks(), void QA.info("Flag overrides set", {
+             flags: UU
+           });
+           this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
+             overrideOptions: UU
+           })
+         } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
+       }
+       onFeatureFlags(UU) {
+         if (this.addFeatureFlagsHandler(UU), this._hasLoadedFlags) {
+           const {
+             flags: pU,
+             flagVariants: aU
+           } = this._prepareFeatureFlagsForCallbacks();
+ ... (4 more added lines; see GitHub link above)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10661-L10662` → after: `L10010-L10068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10010-L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10010-L10068) · [Before (L10661-L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10661-L10662)

```diff
-           get applyByPostProcess() {
-             return this._applyByPostProcess
+         }
+         return () => this.removeFeatureFlagsHandler(UU)
+       }
+       updateEarlyAccessFeatureEnrollment(UU, pU, aU) {
+         var EU;
+         const cU = (this._prop("$early_access_features") || []).find((pU => pU.flagKey === UU)),
+           XU = {
+             [`$feature_enrollment/${UU}`]: pU
+           },
+           dU = {
+             $feature_flag: UU,
+             $feature_enrollment: pU,
+             $set: XU
+           };
+         cU && (dU.$early_access_feature_name = cU.name), aU && (dU.$feature_enrollment_stage = aU);
+         const sU = rc(rc({}, this.getFlagVariants()), {}, {
+ ... (43 more added lines; see GitHub link above)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10664-L10665` → after: `L10070-L10073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10070-L10073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10070-L10073) · [Before (L10664-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10664-L10665)

```diff
-           set applyByPostProcess(mm) {
-             this._applyByPostProcess !== mm && (this._applyByPostProcess = mm, this._updateParameters())
+           try {
+             UU(XU)
+           } catch (UU) {
+             aU._logger.error("Early access feature callback failed", UU)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10667-L10714` → after: `L10075-L10097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10075-L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10075-L10097) · [Before (L10667-L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10667-L10714)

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
-           prepareDefines(xm) {
-             if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return xm.WHITEBALANCE = !1, xm.VIGNETTE = !1, xm.TONEMAPPING = 0, xm.CONTRAST = !1, xm.EXPOSURE = !1, xm.COLORCURVES = !1, xm.COLORGRADING = !1, xm. … [truncated]
-             if (xm.WHITEBALANCE = this._whiteBalanceEnabled, xm.VIGNETTE = this.vignetteEnabled, xm.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === mm._VIGNETTEMODE_MULTIPLY, xm.VIGNETTEBLENDMODEOPAQUE = !xm.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this … [truncated]
-               case mm.TONEMAPPING_KHR_PBR_NEUTRAL:
- ... (32 more removed lines; see GitHub link above)
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const UU = this.getFlags(),
+           pU = this.getFlagVariants();
+         return {
+           flags: UU.filter((UU => pU[UU])),
+           flagVariants: Object.keys(pU).filter((UU => pU[UU])).reduce(((UU, aU) => (UU[aU] = pU[aU], UU)), {})
+         }
+       }
+       _fireFeatureFlagsCallbacks(UU) {
+         this._rebuildEventProperties();
+         const {
+           flags: pU,
+           flagVariants: aU
+         } = this._prepareFeatureFlagsForCallbacks();
+ ... (7 more added lines; see GitHub link above)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10716-L11098` → after: `L10099-L10145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10099-L10145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10099-L10145) · [Before (L10716-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10716-L11098)

```diff
-           clone() {
-             return Am.d.Clone((() => new mm), this)
-           }
-           serialize() {
-             return Am.d.Serialize(this)
-           }
-           static get VIGNETTEMODE_MULTIPLY() {
-             return this._VIGNETTEMODE_MULTIPLY
-           }
-           static get VIGNETTEMODE_OPAQUE() {
-             return this._VIGNETTEMODE_OPAQUE
-           }
-         }, (() => {
-           const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           xm = [(0, Xm.h)()], Qm = [(0, Xm.D)()], cm = [(0, Xm.z)("colorGradingTexture")], Fm = [(0, Xm.D)()], bm = [(0, Xm.D)()], Vm = [(0, Xm.D)()], um = [(0, Xm.D)()], Zm = [(0, Xm.D)()], dm = [(0, Xm.D)()], sm = [(0, Xm.D)()], Gm = [(0, Xm.D)()], fm = [(0, Xm.D)()], hm = [(0, … [truncated]
-             kind: "field",
- ... (367 more removed lines; see GitHub link above)
+         }))
+       }
+       setPersonPropertiesForFlags(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._setPersonPropertiesForFlags(UU, pU)
+       }
+       _setPersonPropertiesForFlags(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const aU = this._prop("$stored_person_properties") || {},
+           EU = (null == UU ? void 0 : UU.$set) || ((null == UU ? void 0 : UU.$set_once) ? {} : UU),
+           cU = null == UU ? void 0 : UU.$set_once,
+           XU = {};
+         if (cU)
+           for (const dU in cU)({}).hasOwnProperty.call(cU, dU) && (dU in aU || (XU[dU] = cU[dU]));
+         this._set({
+           [KU]: rc(rc(rc({}, aU), XU), EU)
+ ... (31 more added lines; see GitHub link above)
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11100-L11107` → after: `L10147-L10208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10147-L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10147-L10208) · [Before (L11100-L11107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11100-L11107)

```diff
-         })(), mm.TONEMAPPING_STANDARD = 0, mm.TONEMAPPING_ACES = 1, mm.TONEMAPPING_KHR_PBR_NEUTRAL = 2, mm.PrepareUniforms = Tm, mm.PrepareSamplers = rm, mm._VIGNETTEMODE_MULTIPLY = 0, mm._VIGNETTEMODE_OPAQUE = 1, mm
-       })(),
-       Gm = !1;
- 
-     function fm(mm) {
-       const xm = Am.d.Parse((() => new sm), mm, null, null);
-       return void 0 !== mm.vignetteCentreX && (xm.vignetteCenterX = mm.vignetteCentreX), void 0 !== mm.vignetteCentreY && (xm.vignetteCenterY = mm.vignetteCentreY), xm
-     }
+         } else this._remove(MU)
+       }
+       reset() {
+         this._requestGeneration++, this._settleReloads(this._pendingReloads, "Fp"), this._settleReloads(this._activeReloads, "Fp"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
+       }
+     };
+     const wA = jd("[FeatureFlags]");
+     var OA = class {
+       constructor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(UU, pU)
+       }
+       update(UU, pU) {
+         this._snapshot = ((UU, pU) => {
+           var aU, EU, cU, XU, dU, HU, sU, hU;
+           return {
+ ... (46 more added lines; see GitHub link above)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11109-L11217` → after: `L10210-L10292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10210-L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10210-L10292) · [Before (L11109-L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11109-L11217)

```diff
-     function hm() {
-       Gm || (Gm = !0, sm.Parse = fm, Am.d._ImageProcessingConfigurationParser = fm, (0, dm.g)("BABYLON.ImageProcessingConfiguration", sm))
-     }
-   },
-   44146: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Pm
-     });
-     var am = Qm(43914),
-       Xm = Qm(43921),
-       Om = Qm(44001),
-       nm = Qm(43736),
-       gm = Qm(43742),
-       Ym = Qm(44150),
-       cm = Qm(44022),
-       Km = Qm(43756),
- ... (93 more removed lines; see GitHub link above)
+     function Dn(UU, pU) {
+       var aU, EU, cU, XU, dU, HU, sU;
+       const hU = null !== (aU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== aU ? aU : 3e3,
+         DU = null !== (EU = null == UU ? void 0 : UU.maxBufferSize) && void 0 !== EU ? EU : 100,
+         vU = (null == pU ? void 0 : pU.consoleCapture) ? void 0 : null !== (cU = null == UU ? void 0 : UU.maxLogsPerInterval) && void 0 !== cU ? cU : 1e3,
+         AU = la(vU) ? Math.max(DU, 2048) : Math.max(DU, vU),
+         nU = rc(rc({}, function() {
+           let UU = "",
+             pU = "";
+           try {
+             var aU;
+             const EU = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
+               cU = null == EU || null === (aU = EU.navigator) || void 0 === aU ? void 0 : aU.userAgent;
+             cU && ([UU, pU] = mE(cU))
+           } catch (UU) {}
+           return function(UU, pU) {
+ ... (67 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11219-L11220` → after: `L10294-L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10294-L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10294-L10389) · [Before (L11219-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11219-L11220)

```diff
-         parse(mm, xm, Qm) {
-           Fm.d.Parse((() => this), mm, xm, Qm)
+       }
+       _buildCore(UU, pU, aU, EU) {
+         this._listenForReconnect();
+         const cU = Dn(this._configSource.get(), aU);
+         return [new Bd(this._createHost(UU, pU), cU, this._coreLogger, (() => this._getSdkContext()), (UU => UU()), void 0, EU), cU]
+       }
+       _getCore() {
+         const UU = this._configSource.get();
+         var pU;
+         return this._core && this._resolvedFrom === UU || (null === (pU = this._core) || void 0 === pU || pU.reset(), this._resolvedFrom = UU, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (UU => {
+           this._queue = UU
+         }))), this._core
+       }
+       _getConsoleCore() {
+         const UU = this._configSource.get();
+         var pU;
+ ... (80 more added lines; see GitHub link above)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11222-L11321` → after: `L10391-L10497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10391-L10497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10391-L10497) · [Before (L11222-L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11222-L11321)

```diff
-       }, (() => {
-         const Fm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], Om = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], bm = [(0, Xm.D)()], Vm = [(0, Xm.D)()], (0, am.i)(mm, null, xm, {
-           kind: "getter",
-           name: "func",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "func" in mm,
-             get: mm => mm.func
-           },
-           metadata: Fm
-         }, null, Dm), (0, am.i)(mm, null, Qm, {
-           kind: "getter",
-           name: "backFunc",
-           static: !1,
- ... (84 more removed lines; see GitHub link above)
+         this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
+           this._stopConsoleRecorder()
+         }), 3e4)
+       }
+       _recordConsoleEntry(UU, pU, aU) {
+         var EU;
+         if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== pU.length)
+           if (null === (EU = this._client) || void 0 === EU ? void 0 : EU.canCapture) {
+             if (aU > this._consoleBuffer.length) {
+               this._isRecordingConsoleEntry = !0;
+               try {
+                 this._consoleBuffer.push({
+                   level: UU,
+                   args: pU,
+                   occurredAtMs: Date.now(),
+                   context: this._getSdkContext()
+ ... (91 more added lines; see GitHub link above)
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11323-L11331` → after: `L10499-L10500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10499-L10500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10499-L10500) · [Before (L11323-L11331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11323-L11331)

```diff
-           metadata: Fm
-         }, null, Dm), (0, am.i)(mm, null, bm, {
-           kind: "getter",
-           name: "mask",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "mask" in mm,
-             get: mm => mm.mask
+           get optedOut() {
+             return !aU.canCapture
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11333-L11341` → after: `L10502-L10504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10502-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10502-L10504) · [Before (L11333-L11341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11333-L11341)

```diff
-           metadata: Fm
-         }, null, Dm), (0, am.i)(mm, null, Vm, {
-           kind: "getter",
-           name: "enabled",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "enabled" in mm,
-             get: mm => mm.enabled
+           getPersistedProperty: pU => pU === ha.LogsQueue ? UU() : void 0,
+           setPersistedProperty(UU, aU) {
+             UU === ha.LogsQueue && pU(null != aU ? aU : [])
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11343-L11431` → after: `L10506-L10508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10506-L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10506-L10508) · [Before (L11343-L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11343-L11431)

```diff
-           metadata: Fm
-         }, null, Dm), Fm && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Fm
-         })
-       })(), mm
-     })();
-     var Vm = Qm(44171),
-       Dm = Qm(43822),
-       um = Qm(43785);
-     let Pm = (() => {
-       var mm;
-       let xm, Qm, um, Pm, tm, Jm, Am, Zm, km, om, Sm, Tm, rm, dm, sm, Gm, fm, hm, Um, Nm, wm, Im, Em, Bm, pm, lm, Mm, im, Wm, jm = [],
-         qm = [],
- ... (73 more removed lines; see GitHub link above)
+           _sendLogsBatch: UU => this._sendLogsBatch(UU),
+           getLibraryId: () => aU.library.name,
+           getLibraryVersion: () => aU.library.version
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11433-L11434` → after: `L10510-L10603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10510-L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10510-L10603) · [Before (L11433-L11434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11433-L11434)

```diff
-         set backFaceCulling(xm) {
-           this._backFaceCulling !== xm && (this._backFaceCulling = xm, this.markAsDirty(mm.TextureDirtyFlag))
+       }
+       _sendLogsBatch(UU) {
+         return new Promise((pU => {
+           if (Gs(this._consecutiveStatusZeroFailures, 3)) return void pU({
+             kind: "fatal",
+             error: Kn(void 0, "logs endpoint is unreachable, dropping batch")
+           });
+           let aU = !1;
+           const EU = UU => {
+               aU || (aU = !0, clearTimeout(cU), pU(UU))
+             },
+             cU = setTimeout((() => {
+               this._logger.warn("Logs request timed out before receiving a response"), EU({
+                 kind: "retry-later",
+                 error: Kn(void 0, "logs request timed out")
+               })
+ ... (78 more added lines; see GitHub link above)
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11436-L11437` → after: `L10605-L10651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10605-L10651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10605-L10651) · [Before (L11436-L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11436-L11437)

```diff
-         get backFaceCulling() {
-           return this._backFaceCulling
+       },
+       qn = function(UU, pU, aU, EU, cU, XU) {
+         let dU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         try {
+           var HU, sU;
+           const hU = cU();
+           if (!hU) return;
+           const DU = aU || void 0,
+             vU = rn() - EU,
+             AU = Qs(pU.url);
+           if (AU && "http:" !== AU.protocol && "https:" !== AU.protocol) return;
+           const nU = {
+               url: (null == AU ? void 0 : AU.href) || pU.url,
+               method: pU.method
+             },
+             MU = fa(hU.name) ? hU.name(nU) : Ra(hU.name) ? hU.name : "http.client.request.duration";
+ ... (31 more added lines; see GitHub link above)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11439-L11441` → after: `L10653-L10667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10653-L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10653-L10667) · [Before (L11439-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11439-L11441)

```diff
-         set textureRepetitionMode(xm) {
-           const Qm = Math.max(0, Math.min(0 | xm, 4));
-           this._textureRepetitionMode !== Qm && (this._textureRepetitionMode = Qm, this.markAsDirty(mm.TextureDirtyFlag))
+       },
+       Rn = () => {},
+       Fn = (UU, pU) => fa(null == mp ? void 0 : mp.fetch) ? DA(mp, "fetch", (aU => function() {
+         for (var EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
+         const dU = rn(),
+           HU = aU.apply(this, cU);
+         if (!pU()) return HU;
+         try {
+           var sU, hU, DU;
+           const [aU, EU] = cU, XU = Wn(null !== (sU = null !== (hU = null == EU ? void 0 : EU.method) && void 0 !== hU ? hU : null == aU ? void 0 : aU.method) && void 0 !== sU ? sU : "GET", null !== (DU = null == aU ? void 0 : aU.url) && void 0 !== DU ? DU : aU);
+           return HU.then((aU => (qn(UU, XU, null == aU ? void 0 : aU.status, dU, pU, void 0, !0), aU)), (aU => {
+             throw qn(UU, XU, void 0, dU, pU, aU), aU
+           }))
+         } catch (UU) {
+           return Cn.error("Failed to observe fetch", UU), HU
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11443-L11456` → after: `L10669-L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10669-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10669-L10705) · [Before (L11443-L11456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11443-L11456)

```diff
-         get textureRepetitionMode() {
-           return this._textureRepetitionMode
-         }
-         set cullBackFaces(xm) {
-           this._cullBackFaces !== xm && (this._cullBackFaces = xm, this.markAsDirty(mm.TextureDirtyFlag))
-         }
-         get cullBackFaces() {
-           return this._cullBackFaces
-         }
-         get blockDirtyMechanism() {
-           return this._blockDirtyMechanism
-         }
-         set blockDirtyMechanism(mm) {
-           this._blockDirtyMechanism !== mm && (this._blockDirtyMechanism = mm, mm || this.markDirty())
+       })) : Rn,
+       Pn = (UU, pU) => {
+         var aU;
+         const EU = null == mp || null === (aU = mp.XMLHttpRequest) || void 0 === aU ? void 0 : aU.prototype;
+         if (!EU) return Rn;
+         const cU = new WeakMap,
+           XU = DA(EU, "open", (UU => function() {
+             for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
+             try {
+               (() => RD.has(this))() || cU.set(this, Wn(aU[0], aU[1]))
+             } catch (UU) {
+               Cn.error("Failed to observe XHR open", UU)
+             }
+             return UU.apply(this, aU)
+           })),
+           dU = DA(EU, "send", (aU => function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11458-L11463` → after: `L10707-L10757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10707-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10707-L10757) · [Before (L11458-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11458-L11463)

```diff
-         atomicMaterialsUpdate(mm) {
-           this.blockDirtyMechanism = !0;
-           try {
-             mm(this)
-           } finally {
-             this.blockDirtyMechanism = !1
+       },
+       In = new WeakMap,
+       Zn = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
+       xn = {
+         maxStringLength: 2048,
+         truncationSuffix: "..."
+       };
+ 
+     function zn(UU) {
+       if (UU) return !0 === UU ? {
+         intent: !0,
+         model: !0
+       } : {
+         intent: !1 !== UU.intent,
+         model: !1 !== UU.model
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11465-L11518` → after: `L10759-L10760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10759-L10760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10759-L10760) · [Before (L11465-L11518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11465-L11518)

```diff
-         }
-         get hasRenderTargetTextures() {
-           return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
-         }
-         set onDispose(mm) {
-           this._onDisposeObserver && this.Dxm.remove(this._onDisposeObserver), this._onDisposeObserver = this.Dxm.add(mm)
-         }
-         get onBindObservable() {
-           return this._onBindObservable || (this._onBindObservable = new nm.b), this._onBindObservable
-         }
-         set onBind(mm) {
-           this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(mm)
-         }
-         get onUnBindObservable() {
-           return this._onUnBindObservable || (this._onUnBindObservable = new nm.b), this._onUnBindObservable
-         }
- ... (38 more removed lines; see GitHub link above)
+           get _crossTabPersistence() {
+             return this._instance.persistence
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11520-L11529` → after: `L10762-L10763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10762-L10763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10762-L10763) · [Before (L11520-L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11520-L11529)

```diff
-           return this._scene.forceWireframe
-         }
-         set wireframe(xm) {
-           this.fillMode = xm ? mm.WireFrameFillMode : mm.TriangleFillMode
-         }
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case mm.PointFillMode:
-             case mm.PointListDrawMode:
-               return !0
+           updateConfig(UU, pU) {
+             this._mutableConfigSource.update(UU, pU), this._onConfigUpdated()
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11608-L11678` → after: `L10766-L10770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10766-L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10766-L10770) · [Before (L11608-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11608-L11678)

```diff
-         set transparencyMode(mm) {
-           this._transparencyMode = mm
-         }
-         get _hasTransparencyMode() {
-           return null != this._transparencyMode
-         }
-         get _transparencyModeIsBlend() {
-           return this._transparencyMode === mm.MATERIAL_ALPHABLEND || this._transparencyMode === mm.MATERIAL_ALPHATESTANDBLEND
-         }
-         get _transparencyModeIsTest() {
-           return this._transparencyMode === mm.MATERIAL_ALPHATEST || this._transparencyMode === mm.MATERIAL_ALPHATESTANDBLEND
-         }
-         get _disableAlphaBlending() {
-           return this._transparencyMode === mm.MATERIAL_OPAQUE || this._transparencyMode === mm.MATERIAL_ALPHATEST
-         }
-         needAlphaBlending() {
- ... (55 more removed lines; see GitHub link above)
+       },
+       Gn = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11680-L11682` → after: `L10772-L10773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10772-L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10772-L10773) · [Before (L11680-L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11680-L11682)

```diff
-           if (this.disableColorWrite) {
-             const mm = this._scene.mD();
-             this._cachedColorWriteState = mm.getColorWrite(), mm.setColorWrite(!1)
+           get _persistence() {
+             return this._instance.persistence
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11684-L11686` → after: `L10775-L10797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10775-L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10775-L10797) · [Before (L11684-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11684-L11686)

```diff
-           if (0 !== this.depthFunction) {
-             const mm = this._scene.mD();
-             this._cachedDepthFunctionState = mm.getDepthFunction() || 0, mm.setDepthFunction(this.depthFunction)
+           get started() {
+             var UU;
+             return !!(null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.isStarted)
+           }
+           get status() {
+             var UU, pU;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (UU = null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU ? void 0 : pU.status) && void 0 !== UU ? UU : this._recordingSta … [truncated]
+           }
+           constructor(UU) {
+             if (this._instance = UU, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = bA, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
+                 var UU, pU;
+                 if (!(null == Ua ? void 0 : Ua.visibilityState) || "visible" === Ua.visibilityState) return !0;
+                 const aU = null == mp || null === (UU = mp.performance) || void 0 === UU || null === (pU = UU.getEntriesByType) || void 0 === pU ? void 0 : pU.call(UU, "visibility-state");
+                 return !(null == aU ? void 0 : aU.length) || aU.some((UU => "visible" === UU.name))
+               })(), this._onVisibilityChange = () => {
+                 var UU, pU;
+ ... (7 more added lines; see GitHub link above)
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11688-L11691` → after: `L10799-L10804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10799-L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10799-L10804) · [Before (L11688-L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11688-L11691)

```diff
-         }
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.mD().setDepthFunction(this._cachedDepthFunctionState)
+           dispose() {
+             let {
+               discardBufferedEvents: UU = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             var pU;
+             this._sessionRecordingDisposed = !0, null == Ua || null === (pU = Ua.removeEventListener) || void 0 === pU || pU.call(Ua, "visibilitychange", this._onVisibilityChange), UU ? this._discardRecording(!0) : this.stopRecording()
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11693-L11694` → after: `L10806-L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10806-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10806-L10811) · [Before (L11693-L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11693-L11694)

```diff
-           if (this.disableDepthWrite) {
-             this._scene.mD().setDepthWrite(this._cachedDepthWriteState)
+           get _isRecordingEnabled() {
+             var UU;
+             const pU = !!(null === (UU = this._instance.get_property("$session_recording_remote_config")) || void 0 === UU ? void 0 : UU.enabled),
+               aU = !this._config.disable_session_recording,
+               EU = this._config.disable_session_recording || this._instance.consent.isOptedOut();
+             return mp && pU && aU && !EU
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11696-L11697` → after: `L10813-L10833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10813-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10813-L10833) · [Before (L11696-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11696-L11697)

```diff
-           if (this.disableColorWrite) {
-             this._scene.mD().setColorWrite(this._cachedColorWriteState)
+           startIfEnabledOrStop(UU) {
+             var pU;
+             if (this._sessionRecordingDisposed) return;
+             if (this._isRecordingEnabled && (null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU ? void 0 : pU.isStarted)) return;
+             const aU = !la(Object.assign) && !la(Array.from);
+             this._isRecordingEnabled && aU ? (this._lazyLoadAndStart(UU), rA.info("starting")) : (this._recordingStatus = bA, this.stopRecording())
+           }
+           _lazyLoadAndStart(UU) {
+             var pU, aU;
+             if (this._isRecordingEnabled)
+               if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = CA), (null == sa || null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.rrweb) || void 0 === pU ? void 0 : pU.record) … [truncated]
+               else {
+                 var EU, cU;
+                 const pU = this._instance.sessionManager;
+                 null === (EU = sa.__PosthogExtensions__) || void 0 === EU || null === (cU = EU.loadExternalDependency) || void 0 === cU || cU.call(EU, this._instance, this._scriptName, (aU => {
+                   if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === pU) return aU ? (this._instance.register_for_session({
+ ... (5 more added lines; see GitHub link above)
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11699-L11717` → after: `L10835-L10892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10835-L10892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10835-L10892) · [Before (L11699-L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11699-L11717)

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
-         _clonePlugins(xm, Qm) {
-           const am = {};
-           if (this._serializePlugins(am), mm._ParsePlugins(am, xm, this._scene, Qm), this.pluginManager)
- ... (3 more removed lines; see GitHub link above)
+           stopRecording() {
+             var UU, pU;
+             null === (UU = this._persistFlagsOnSessionListener) || void 0 === UU || UU.call(this), this._persistFlagsOnSessionListener = void 0, null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU || pU.stop()
+           }
+           _discardRecording() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             var pU, aU;
+             null === (pU = this._persistFlagsOnSessionListener) || void 0 === pU || pU.call(this), this._persistFlagsOnSessionListener = void 0, null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU || aU.discard({
+               discardProducerEvents: UU
+             })
+           }
+           _resetSampling() {
+             var UU, pU;
+             null === (UU = this._persistence) || void 0 === UU || UU.unregister("$session_is_sampled"), null === (pU = this._persistence) || void 0 === pU || pU.unregister("$replay_sample_rate")
+           }
+           _validateSampleRate(UU, pU) {
+ ... (42 more added lines; see GitHub link above)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11719-L11725` → after: `L10894-L10964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10894-L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10894-L10964) · [Before (L11719-L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11719-L11725)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const mm = [];
-             for (const xm in this.meshMap) {
-               const Qm = this.meshMap[xm];
-               Qm && mm.push(Qm)
+           }
+           onRemoteConfig(UU) {
+             const pU = UU.ok ? UU.config : void 0;
+             return pU && "sessionRecording" in pU ? !1 === pU.sessionRecording ? (this._persistRemoteConfig(pU), void this._discardRecording()) : (this._persistRemoteConfig(pU), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingSt … [truncated]
+               [xp]: !0
+             }), rA.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
+           }
+           log(UU) {
+             let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
+             var aU;
+             (null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU ? void 0 : aU.log) ? this._lazyLoadedSessionRecording.log(UU, pU): rA.warn("log called before recorder was ready")
+           }
+           get _scriptName() {
+             var UU, pU;
+             const aU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.get_property(tU);
+             return (null == aU || null === (pU = aU.scriptConfig) || void 0 === pU ? void 0 : pU.script) || "lazy-recorder"
+ ... (55 more added lines; see GitHub link above)
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11727` → after: `L10966-L10976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10966-L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10966-L10976) · [Before (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11727)

```diff
-             return mm
+             return rc(rc({}, pU), (null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.sdkDebugProperties) || {
+               $recording_status: this.status
+             })
+           }
+           tryAddCustomEvent(UU, pU) {
+             var aU;
+             return !!(null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU ? void 0 : aU.tryAddCustomEvent(UU, pU))
+           }
+           flushBeforeIdentityReset() {
+             var UU, pU;
+             null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || null === (pU = UU.flushBeforeIdentityReset) || void 0 === pU || pU.call(UU)
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11820-L11827` → after: `L10979-L11015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10979-L11015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10979-L11015) · [Before (L11820-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11820-L11827)

```diff
-         _checkScenePerformancePriority() {
-           if (0 !== this._scene.performancePriority) {
-             this.checkReadyOnlyOnce = !0;
-             const mm = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
-               this.checkReadyOnlyOnce = !1
-             }));
-             this.Dxm.add((() => {
-               this._scene.onScenePerformancePriorityChangedObservable.remove(mm)
+       },
+       Sn = {
+         autocapture: class extends XA {
+           constructor(UU) {
+             super(new dA(UU)), this.instance = UU
+           }
+         },
+         historyAutocapture: class {
+           constructor(UU) {
+             this._isFlushingPageview = !1, this._instance = UU, this._lastLocation = this._getCurrentLocation()
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get isEnabled() {
+             const UU = this._getCaptureOptions();
+ ... (21 more added lines; see GitHub link above)
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11830-L11949` → after: `L11018-L11023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11018-L11023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11018-L11023) · [Before (L11830-L11949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11830-L11949)

```diff
-         }
-         setPrePassRenderer(mm) {
-           return !1
-         }
-         dispose(mm, xm, Qm) {
-           const am = this.Vxm();
-           if (am.stopAnimation(this), am.freeProcessedMaterials(), am.removeMaterial(this), this._eventInfo.forceDisposeTextures = xm, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const mm = this._parentContainer.materials.indexOf(this);
-             mm > -1 && this._parentContainer.materials.splice(mm, 1), this._parentContainer = null
-           }
-           if (!0 !== Qm)
-             if (this.meshMap)
-               for (const Xm in this.meshMap) {
-                 const mm = this.meshMap[Xm];
-                 this._disposeMeshResources(mm)
-               } else {
- ... (104 more removed lines; see GitHub link above)
+           _getCurrentLocation() {
+             const UU = null == mp ? void 0 : mp.location;
+             if (null == UU ? void 0 : UU.pathname) return {
+               pathname: UU.pathname,
+               search: UU.search,
+               hash: UU.hash
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11951-L11988` → after: `L11025-L11054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11025-L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11025-L11054) · [Before (L11951-L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11951-L11988)

```diff
-           },
-           metadata: Om
-         }, qm, zm), (0, am.i)(null, null, Qm, {
-           kind: "field",
-           name: "uniqueId",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "uniqueId" in mm,
-             get: mm => mm.uniqueId,
-             set: (mm, xm) => {
-               mm.uniqueId = xm
-             }
-           },
-           metadata: Om
-         }, Lm, Cm), (0, am.i)(null, null, um, {
- ... (22 more removed lines; see GitHub link above)
+           }
+           _getCaptureOptions() {
+             const UU = this._instance.config.capture_pageview;
+             return "history_change" === UU ? {
+               path: !0
+             } : Wa(UU) ? UU : {}
+           }
+           _shouldCaptureHashChanges() {
+             return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
+           }
+           _hasLocationChanged(UU) {
+             const pU = this._getCaptureOptions(),
+               aU = this._lastLocation;
+             return !(!aU || !(pU.path && UU.pathname !== aU.pathname || pU.search && UU.search !== aU.search || this._shouldCaptureHashChanges(pU) && UU.hash !== aU.hash))
+           }
+           _capturePageview(UU) {
+ ... (14 more added lines; see GitHub link above)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11990-L12001` → after: `L11056-L11072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11056-L11072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11056-L11072) · [Before (L11990-L12001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L11990-L12001)

```diff
-           },
-           metadata: Om
-         }, mx, xx), (0, am.i)(null, null, tm, {
-           kind: "field",
-           name: "checkReadyOnEveryCall",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "checkReadyOnEveryCall" in mm,
-             get: mm => mm.checkReadyOnEveryCall,
-             set: (mm, xm) => {
-               mm.checkReadyOnEveryCall = xm
+           }
+           _isUrlChanging(UU) {
+             var pU, aU;
+             return !(Ia(UU) || !mp) && (null === (pU = Qs(String(UU))) || void 0 === pU ? void 0 : pU.href) !== (null === (aU = mp.location) || void 0 === aU ? void 0 : aU.href)
+           }
+           _flushPendingPageview() {
+             const UU = this._pendingPageview;
+             if (UU) {
+               this._pendingPageview = void 0, this._isFlushingPageview = !0;
+               try {
+                 UU()
+               } catch (UU) {
+                 Sd.error("Error capturing deferred pageview", UU)
+               } finally {
+                 this._isFlushingPageview = !1
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L12003-L12014` → after: `L11074-L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11074-L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11074-L11081) · [Before (L12003-L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L12003-L12014)

```diff
-           },
-           metadata: Om
-         }, Qx, ax), (0, am.i)(null, null, Jm, {
-           kind: "field",
-           name: "checkReadyOnlyOnce",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "checkReadyOnlyOnce" in mm,
-             get: mm => mm.checkReadyOnlyOnce,
-             set: (mm, xm) => {
-               mm.checkReadyOnlyOnce = xm
+           }
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const UU = () => {
+               this._capturePageview("popstate")
+             };
+             wd(mp, "popstate", UU), this._popstateListener = () => {
+               mp && mp.removeEventListener("popstate", UU)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L12016-L12027` → after: `L11083-L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11083-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11083-L11090) · [Before (L12016-L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L12016-L12027)

```diff
-           },
-           metadata: Om
-         }, Xx, Ox), (0, am.i)(null, null, Am, {
-           kind: "field",
-           name: "state",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "state" in mm,
-             get: mm => mm.state,
-             set: (mm, xm) => {
-               mm.state = xm
+           }
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const UU = () => {
+               this._capturePageview("hashchange")
+             };
+             wd(mp, "hashchange", UU), this._hashchangeListener = () => {
+               mp && mp.removeEventListener("hashchange", UU)
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L12029-L12040` → after: `L11092-L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11092-L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11092-L11118) · [Before (L12029-L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L12029-L12040)

```diff
-           },
-           metadata: Om
-         }, nx, gx), (0, am.i)(null, null, Zm, {
-           kind: "field",
-           name: "_alpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_alpha" in mm,
-             get: mm => mm._alpha,
-             set: (mm, xm) => {
-               mm._alpha = xm
+           }
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
+           }
+           constructor(UU) {
+             var pU;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = UU, this._enabledServerSide = !!(null === (pU = this.instance.persistence) || void 0 === pU ? void 0 : pU.props[YU]), this.rageclicks = new Ov(UU.config.rageclick)
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get flushIntervalMilliseconds() {
+             let UU = 5e3;
+             return Wa(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (UU = this._config.capture_heatmaps.flush_interval_milliseconds), UU
+ ... (11 more added lines; see GitHub link above)
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30368-L30370` → after: `L11121-L11128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11121-L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11121-L11128) · [Before (L30368-L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30368-L30370)

```diff
-           const Om = am.hasThinInstances || "InstancedMesh" === am.getClassName() || "InstancedLinesMesh" === am.getClassName() || Qm.getCaps().instancedArrays && am.instances.length > 0;
-           for (let mm = 0, xm = this._isReadyForMeshStage; mm < xm.length; mm++) {
-             xm[mm].action(am, Om) || (Xm = !1)
+           onRemoteConfig(UU) {
+             if (!UU.ok) return;
+             const pU = UU.config;
+             if (!("heatmaps" in pU)) return;
+             const aU = !!pU.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [YU]: aU
+             }), this._enabledServerSide = aU, this.startIfEnabled()
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30372-L30383` → after: `L11130-L11132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11130-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11130-L11132) · [Before (L30372-L30383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30372-L30383)

```diff
-           if (!xm) continue;
-           const nm = am.material || this.defaultMaterial;
-           if (nm)
-             if (nm._storeEffectOnSubMeshes)
-               for (const mm of am.uxm) {
-                 const xm = mm.fxm();
-                 xm && xm.hasRenderTargetTextures && null != xm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(xm) && (this._processedMaterials.push(xm), this._materialsRenderTargets.concatWithNoDuplicate(xm.getRenderTargetTextures()))
-               } else nm.hasRenderTargetTextures && null != nm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(nm) && (this._processedMaterials.push(nm), this._materialsRenderTargets.concatWithNoDuplicate(nm.getRenderTargetTextures()))
-         }
-         if (xm) {
-           for (mm = 0; mm < this._materialsRenderTargets.length; ++mm) {
-             this._materialsRenderTargets.data[mm].isReadyForRendering() || (Xm = !1)
+           getAndClearBuffer() {
+             const UU = this._buffer;
+             return this._buffer = void 0, UU
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30385-L30386` → after: `L11134-L11135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11134-L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11134-L11135) · [Before (L30385-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30385-L30386)

```diff
-           for (mm = 0; mm < this.customRenderTargets.length; ++mm) {
-             this.customRenderTargets[mm].isReadyForRendering() || (Xm = !1)
+           _onDeadClick(UU) {
+             WA(UU.originalEvent) && this._onClick(UU.originalEvent, "deadclick")
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30388-L30543` → after: `L11137-L11138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11137-L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11137-L11138) · [Before (L30388-L30543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30388-L30543)

```diff
-         }
-         for (mm = 0; mm < this.geometries.length; mm++) {
-           2 === this.geometries[mm].delayLoadState && (Xm = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const Om of this.activeCameras) Om.isReady(!0) || (Xm = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (Xm = !1));
-         for (const Om of this.particleSystems) Om.isReady() || (Xm = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const Om of this.proceduralTextures) Om.isReady() || (Xm = !1);
-         if (this.layers)
-           for (const Om of this.layers) Om.isReady() || (Xm = !1);
-         if (this.effectLayers)
-           for (const Om of this.effectLayers) Om.isLayerReady() || (Xm = !1);
-         for (const Om of this._isReadyChecks) Om.isReady() || (Xm = !1);
-         return Qm.areAllEffectsReady() || (Xm = !1), Qm.currentRenderPassId = am, Xm
- ... (140 more removed lines; see GitHub link above)
+           _onVisibilityChange() {
+             this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Ua ? void 0 : Ua.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30545-L30594` → after: `L11140-L11145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11140-L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11140-L11145) · [Before (L30545-L30594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30545-L30594)

```diff
-           mm._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), mm.parent || mm._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(mm), xm
-       }
-       removeSkeleton(mm) {
-         const xm = this.skeletons.indexOf(mm);
-         return -1 !== xm && (this.skeletons.splice(xm, 1), this.onSkeletonRemovedObservable.notifyObservers(mm), this._executeActiveContainerCleanup(this._activeSkeletons)), xm
-       }
-       removeMorphTargetManager(mm) {
-         const xm = this.morphTargetManagers.indexOf(mm);
-         return -1 !== xm && this.morphTargetManagers.splice(xm, 1), xm
-       }
-       removeLight(mm) {
-         const xm = this.lights.indexOf(mm);
-         if (-1 !== xm) {
-           for (const xm of this.meshes) xm._removeLightSource(mm, !1);
- ... (34 more removed lines; see GitHub link above)
+           _setupListeners() {
+             mp && Ua && (this._flushHandler = this._flush.bind(this), wd(mp, Jp, this._flushHandler), this._onClickHandler = UU => this._onClick(UU || (null == mp ? void 0 : mp.event)), wd(Ua, "click", this._onClickHandler, {
+               capture: !0
+             }), this._onMouseMoveHandler = UU => this._onMouseMove(UU || (null == mp ? void 0 : mp.event)), wd(Ua, "mousemove", this._onMouseMoveHandler, {
+               capture: !0
+             }), this._deadClicksCapture = new ls(this.instance, Ws, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), wd(Ua, fU, this._onVisibilityChange_handler), this._initializ … [truncated]
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30596-L30726` → after: `L11147-L11347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11147-L11347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11147-L11347) · [Before (L30596-L30726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30596-L30726)

```diff
-           mm._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(mm), xm
-       }
-       removeActionManager(mm) {
-         const xm = this.actionManagers.indexOf(mm);
-         return -1 !== xm && this.actionManagers.splice(xm, 1), xm
-       }
-       removeTexture(mm) {
-         const xm = this.textures.indexOf(mm);
-         return -1 !== xm && this.textures.splice(xm, 1), this.onTextureRemovedObservable.notifyObservers(mm), xm
-       }
-       removeFrameGraph(mm) {
-         const xm = this.frameGraphs.indexOf(mm);
-         return -1 !== xm && this.frameGraphs.splice(xm, 1), this.onFrameGraphRemovedObservable.notifyObservers(mm), xm
-       }
- ... (115 more removed lines; see GitHub link above)
+           _removeListeners() {
+             var UU;
+             mp && Ua && (this._flushHandler && mp.removeEventListener(Jp, this._flushHandler), this._onClickHandler && Ua.removeEventListener("click", this._onClickHandler, {
+               capture: !0
+             }), this._onMouseMoveHandler && Ua.removeEventListener("mousemove", this._onMouseMoveHandler, {
+               capture: !0
+             }), this._onVisibilityChange_handler && Ua.removeEventListener(fU, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (UU = this._deadClicksCapture) || void 0 === UU || UU.stop(), this._initialized = !1)
+           }
+           _getProperties(UU, pU) {
+             const aU = this.instance.scrollManager.scrollY(),
+               EU = this.instance.scrollManager.scrollX(),
+               cU = this.instance.scrollManager.scrollElement(),
+               XU = function(UU, pU, aU) {
+                 let EU = UU;
+                 for (; EU && zH(EU) && !BH(EU, "body");) {
+                   if (EU === aU) return !1;
+ ... (185 more added lines; see GitHub link above)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30849-L30907` → after: `L11350-L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11350-L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11350-L11694) · [Before (L30849-L30907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30849-L30907)

```diff
-         return this._geometriesByUniqueId && (this._geometriesByUniqueId[mm.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(mm), !0
-       }
-       getGeometries() {
-         return this.geometries
-       }
-       getMeshById(mm) {
-         for (let xm = 0; xm < this.meshes.length; xm++)
-           if (this.meshes[xm].id === mm) return this.meshes[xm];
-         return null
-       }
-       getMeshesById(mm) {
-         return this.meshes.filter((function(xm) {
-           return xm.id === mm
-         }))
-       }
-       getTransformNodeById(mm) {
- ... (43 more removed lines; see GitHub link above)
+       },
+       jn = {
+         exceptionObserver: class {
+           constructor(UU) {
+             var pU;
+             this._startCapturing = () => {
+               var UU;
+               if (!mp || !this.isEnabled || !(null === (UU = sa.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.errorWrappingFunctions)) return;
+               const pU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
+                 aU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
+                 EU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
+               try {
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = pU(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = aU(this.captureExceptio … [truncated]
+               } catch (UU) {
+                 HA.error("failed to start", UU), this._stopCapturing()
+               }
+ ... (329 more added lines; see GitHub link above)
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30909-L30975` → after: `L11696-L11811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11696-L11811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11696-L11811) · [Before (L30909-L30975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30909-L30975)

```diff
-         return null
-       }
-       getNodeById(mm) {
-         const xm = this.getMeshById(mm);
-         if (xm) return xm;
-         const Qm = this.getTransformNodeById(mm);
-         if (Qm) return Qm;
-         const am = this.getLightById(mm);
-         if (am) return am;
-         const Xm = this.getCameraById(mm);
-         if (Xm) return Xm;
-         const Om = this.getBoneById(mm);
-         return Om || null
-       }
-       getNodeByName(mm) {
-         const xm = this.getMeshByName(mm);
- ... (51 more removed lines; see GitHub link above)
+       },
+       en = rc({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(UU) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = UU
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(UU) {
+             if (!UU.ok) return;
+             const pU = UU.config;
+             if ("productTours" in pU) {
+ ... (100 more added lines; see GitHub link above)
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30978-L30985` → after: `L11814-L12022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11814-L12022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11814-L12022) · [Before (L30978-L30985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30978-L30985)

```diff
-         return null
-       }
-       getMorphTargetByName(mm) {
-         for (let xm = 0; xm < this.morphTargetManagers.length; ++xm) {
-           const Qm = this.morphTargetManagers[xm];
-           for (let xm = 0; xm < Qm.numTargets; ++xm) {
-             const am = Qm.getTarget(xm);
-             if (am.name === mm) return am
+       }, Ln),
+       Qn = {
+         siteApps: class {
+           constructor(UU) {
+             this._instance = UU, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(UU, pU) {
+             if (!pU) return;
+             const aU = this.globalsForEvent(pU);
+             this._bufferedInvocations.push(aU), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var UU;
+ ... (193 more added lines; see GitHub link above)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30988-L30993` → after: `L12025-L12059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12025-L12059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12025-L12059) · [Before (L30988-L30993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30988-L30993)

```diff
-         return null
-       }
-       getPostProcessByName(mm) {
-         for (let xm = 0; xm < this.postProcesses.length; ++xm) {
-           const Qm = this.postProcesses[xm];
-           if (Qm.name === mm) return Qm
+       },
+       tn = {
+         tracingHeaders: class {
+           constructor(UU) {
+             this._instance = UU, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const UU = this._syncHostnamesForPatch();
+               var pU, aU;
+               UU ? (la(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.tracingHeadersPatchFns) || void 0 === pU ? void 0 : pU._patchXHR(UU, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(UU) {
+             var pU, aU, EU;
+             (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.tracingHeadersPatchFns) ? UU(): null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30995-L31018` → after: `L12061-L12089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12061-L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12061-L12089) · [Before (L30995-L31018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L30995-L31018)

```diff
-         return null
-       }
-       isActiveMesh(mm) {
-         return -1 !== this._activeMeshes.indexOf(mm)
-       }
-       get uid() {
-         return this._uid || (this._uid = am.f.RandomId()), this._uid
-       }
-       addExternalData(mm, xm) {
-         return this._externalData || (this._externalData = new Ym), this._externalData.add(mm, xm)
-       }
-       getExternalData(mm) {
-         return this._externalData ? this._externalData.get(mm) : null
-       }
-       getOrAddExternalDataWithFactory(mm, xm) {
-         return this._externalData || (this._externalData = new Ym), this._externalData.getOrAddWithFactory(mm, xm)
- ... (8 more removed lines; see GitHub link above)
+       },
+       Jn = rc({
+         surveys: class extends zA {
+           constructor(UU) {
+             var pU;
+             super(new GA(UU), (pU = UU, {
+               get projectToken() {
+                 return pU.config.token
+               },
+               kv: new LA(pU)
+             })), this._instance = UU
+           }
+           _sendSurveysRequest(UU, pU) {
+             const aU = pU.query ? xD(UU, pU.query) : UU;
+             return new Promise((UU => {
+               var EU;
+ ... (13 more added lines; see GitHub link above)
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31023-L31037` → after: `L12092-L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12092-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12092-L12096) · [Before (L31023-L31037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31023-L31037)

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
-             const xm = this.activeCameras[mm];
-             xm && xm._activeMeshes && xm._activeMeshes.dispose()
+       }, Ln),
+       yn = {
+         toolbar: class {
+           constructor(UU) {
+             this.instance = UU
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31039-L31044` → after: `L12098-L12099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12098-L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12098-L12099) · [Before (L31039-L31044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31039-L31044)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let mm = 0; mm < this.textures.length; mm++) {
-             const xm = this.textures[mm];
-             xm && xm.renderList && xm.freeRenderingGroups()
+           _setToolbarState(UU) {
+             sa.ph_toolbar_state = UU
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31046-L31078` → after: `L12101-L12158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12101-L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12101-L12158) · [Before (L31046-L31078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31046-L31078)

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
-           xm = arguments.length > 1 ? arguments[1] : void 0,
-           Qm = arguments.length > 2 ? arguments[2] : void 0,
-           am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const nm = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
- ... (17 more removed lines; see GitHub link above)
+           _getToolbarState() {
+             var UU;
+             return null !== (UU = sa.ph_toolbar_state) && void 0 !== UU ? UU : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var EU, cU;
+             if (Od(this.instance.config)) return !1;
+             if (!mp || !Ua) return !1;
+             UU = null !== (EU = UU) && void 0 !== EU ? EU : mp.location, aU = null !== (cU = aU) && void 0 !== cU ? cU : mp.history;
+             try {
+ ... (42 more added lines; see GitHub link above)
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31080-L31093` → after: `L12160-L12170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12160-L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12160-L12170) · [Before (L31080-L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31080-L31093)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Om, this._skipEvaluateActiveMeshesCompletely = mm, am)
-               for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._freeze();
-             xm && xm()
-           } else Qm && Qm("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let mm = 0; mm < this.meshes.length; mm++) {
-           const xm = this.meshes[mm];
-           xm._internalAbstractMeshDataInfo && (xm._internalAbstractMeshDataInfo._isActive = !1)
+             return !0
+           }
+           _loadEditor(UU) {
+             return this.loadToolbar(UU)
+           }
+           maybeLoadEditor() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(UU, pU, aU)
+           }
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31095-L31111` → after: `L12172-L12213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12172-L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12172-L12213) · [Before (L31095-L31111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31095-L31111)

```diff
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const mm = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const xm of mm) xm.objectRenderer._unfreezeActiveMeshes()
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
-             for (let xm = 0; xm < mm; xm++) {
- ... (1 more removed lines; see GitHub link above)
+       },
+       kn = rc({
+         experiments: class UU {
+           get _config() {
+             return this._instance.config
+           }
+           constructor(pU) {
+             var aU = this;
+             this._instance = pU, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
+               let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+               aU.getWebExperiments((pU => {
+                 UU._logInfo("retrieved web experiments from the server"), aU._flagToExperiments = new Map, pU.forEach((pU => {
+                   if (pU.feature_flag_key) {
+                     var EU;
+                     aU._flagToExperiments && (UU._logInfo("setting flag key ", pU.feature_flag_key, " to web experiment ", pU), null === (EU = aU._flagToExperiments) || void 0 === EU || EU.set(pU.feature_flag_key, pU));
+                     const cU = aU._instance.getFeatureFlag(pU.feature_flag_key);
+ ... (26 more added lines; see GitHub link above)
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31114-L31141` → after: `L12216-L12254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12216-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12216-L12254) · [Before (L31114-L31141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31114-L31141)

```diff
-           if (this._activeParticleSystems) {
-             const mm = this._activeParticleSystems.length;
-             for (let xm = 0; xm < mm; xm++) this._activeParticleSystems.data[xm].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let Xm = 0, Om = this._beforeEvaluateActiveMeshStage; Xm < Om.length; Xm++) {
-           Om[Xm].action()
-         }
-         const mm = this.getActiveMeshCandidates(),
-           xm = mm.length,
-           Qm = Wm.e.Enabled,
-           am = this.customLODSelector;
-         for (let Xm = 0; Xm < xm; Xm++) {
- ... (12 more removed lines; see GitHub link above)
+           previewWebExperiment() {
+             const pU = UU.getWindowLocation();
+             if (null == pU ? void 0 : pU.search) {
+               const aU = ts(null == pU ? void 0 : pU.search, "__experiment_id"),
+                 EU = ts(null == pU ? void 0 : pU.search, "__experiment_variant");
+               aU && EU && (UU._logInfo(`previewing web experiments ${aU} && ${EU}`), this.getWebExperiments((UU => {
+                 this._showPreviewWebExperiment(parseInt(aU), EU, UU)
+               }), !1, !0))
+             }
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(UU, pU, aU) {
+             if (this._config.disable_web_experiments && !aU) return UU([]);
+             const EU = this._instance.get_property("$web_experiments");
+ ... (23 more added lines; see GitHub link above)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31144-L31151` → after: `L12258-L12293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12258-L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12258-L12293) · [Before (L31144-L31151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31144-L31151)

```diff
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let mm = 0; mm < this.particleSystems.length; mm++) {
-             const xm = this.particleSystems[mm];
-             if (!xm.isStarted() || !xm.emitter) continue;
-             const Qm = xm.emitter;
-             Qm.position && !Qm.isEnabled() || (this._activeParticleSystems.push(xm), xm.animate(), this._renderingManager.dispatchParticles(xm))
+           static getWindowLocation() {
+             return null == mp ? void 0 : mp.location
+           }
+           static _matchUTMConditions(UU) {
+             var pU;
+             if (Ia(UU.conditions) || Ia(null === (pU = UU.conditions) || void 0 === pU ? void 0 : pU.utm)) return !0;
+             const aU = Os();
+             if (aU.utm_source) {
+               var EU, cU, XU, dU, HU, sU, hU, DU;
+               const pU = !(null === (EU = UU.conditions) || void 0 === EU || null === (EU = EU.utm) || void 0 === EU ? void 0 : EU.utm_campaign) || (null === (cU = UU.conditions) || void 0 === cU || null === (cU = cU.utm) || void 0 === cU ? void 0 : cU.utm_campaign) == aU.utm_cam … [truncated]
+                 vU = !(null === (XU = UU.conditions) || void 0 === XU || null === (XU = XU.utm) || void 0 === XU ? void 0 : XU.utm_source) || (null === (dU = UU.conditions) || void 0 === dU || null === (dU = dU.utm) || void 0 === dU ? void 0 : dU.utm_source) == aU.utm_source,
+                 AU = !(null === (HU = UU.conditions) || void 0 === HU || null === (HU = HU.utm) || void 0 === HU ? void 0 : HU.utm_medium) || (null === (sU = UU.conditions) || void 0 === sU || null === (sU = sU.utm) || void 0 === sU ? void 0 : sU.utm_medium) == aU.utm_medium,
+                 nU = !(null === (hU = UU.conditions) || void 0 === hU || null === (hU = hU.utm) || void 0 === hU ? void 0 : hU.utm_term) || (null === (DU = UU.conditions) || void 0 === DU || null === (DU = DU.utm) || void 0 === DU ? void 0 : DU.utm_term) == aU.utm_term;
+               return pU && AU && nU && vU
+             }
+             return !1
+ ... (20 more added lines; see GitHub link above)
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31155-L31168` → after: `L12296-L12398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12296-L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12296-L12398) · [Before (L31155-L31168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31155-L31168)

```diff
-       }
-       _prepareSkeleton(mm) {
-         this._skeletonsEnabled && mm.skeleton && (this._activeSkeletons.pushNoDuplicate(mm.skeleton) && (mm.skeleton.prepare(), this._activeBones.addCount(mm.skeleton.bones.length, !1)), mm.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(mm) && this.frameG … [truncated]
-       }
-       _activeMesh(mm, xm) {
-         this._prepareSkeleton(xm);
-         let Qm = mm.hasInstances || mm.isAnInstance || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || xm.Jw;
-         if (xm && xm.uxm && xm.uxm.length > 0) {
-           const am = this.getActiveSubMeshCandidates(xm),
-             Xm = am.length;
-           Qm = Qm || 1 === Xm;
-           for (let Om = 0; Om < Xm; Om++) {
-             const Xm = am.data[Om];
-             this._evaluateSubMesh(Xm, xm, mm, Qm)
+       }, Ln),
+       gn = {
+         conversations: class {
+           constructor(UU) {
+             this._instance = UU, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(UU) {
+             if (this._instance.config.disable_conversations) return;
+             if (this._remoteConfigSuccessful = UU.ok, !UU.ok) return;
+             const pU = UU.config.conversations;
+             Ia(pU) || (za(pU) ? this._isConversationsEnabled = pU : (this._isConversationsEnabled = pU.enabled, this._remoteConfig = pU), this.loadIfEnabled())
+           }
+           reset() {
+ ... (87 more added lines; see GitHub link above)
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31170-L31224` → after: `L12400-L12404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12400-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12400-L12404) · [Before (L31170-L31224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31170-L31224)

```diff
-         }
-       }
-       updateTransformMatrix(mm) {
-         const xm = this.activeCamera;
-         if (xm)
-           if (xm._renderingMultiview) {
-             const Qm = xm._rigCameras[0],
-               am = xm._rigCameras[1];
-             this.setTransformMatrix(Qm.getViewMatrix(), Qm.getProjectionMatrix(mm), am.getViewMatrix(), am.getProjectionMatrix(mm))
-           } else this.setTransformMatrix(xm.getViewMatrix(), xm.getProjectionMatrix(mm))
-       }
-       _bindFrameBuffer(mm) {
-         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (mm && mm._multiviewTexture ? mm._multiviewTexture._bindFrameBuffer() : mm && mm.outputRenderTarget ? mm.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(mm) {
- ... (39 more removed lines; see GitHub link above)
+           restoreFromUrlToken() {
+             var UU = this;
+             return ta((function*() {
+               return UU._conversationsManager ? UU._conversationsManager.restoreFromUrlToken() : (sn.warn(hn), null)
+             }))()
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31226-L31232` → after: `L12406-L12408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12406-L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12406-L12408) · [Before (L31226-L31232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31226-L31232)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const xm = this.getBoundingBoxRenderer?.();
-             xm && !mm && (mm = xm.renderList.length > 0 ? xm.renderList.data.slice() : [], mm.length = xm.renderList.length);
-             for (let mm = 0, Qm = this._cameraDrawRenderTargetStage; mm < Qm.length; mm++) {
-               Om = Qm[mm].action(this.activeCamera) || Om
-             }
-             xm && mm && (xm.renderList.data = mm, xm.renderList.length = mm.length)
+           getCurrentTicketId() {
+             var UU, pU;
+             return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.getCurrentTicketId()) && void 0 !== UU ? UU : null
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31234-L31308` → after: `L12410-L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12410-L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12410-L12412) · [Before (L31234-L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31234-L31308)

```diff
-           this._intermediateRendering = !1
-         }
-         Om && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || mm._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let am = 0, gm = this._beforeCameraDrawStage; am < gm.length; am++) {
-           gm[am].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const nm = Xm.snapshotRendering && 1 === Xm.snapshotRenderingMode;
-         nm && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !nm), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let am = 0, gm = this._afterCameraDrawStage; am < gm.length; am++) {
-           gm[am].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !mm._multiviewTexture) {
-           const xm = mm.outputRenderTarget ? mm.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(mm.isIntermediate, xm)
-         }
- ... (59 more removed lines; see GitHub link above)
+           getWidgetSessionId() {
+             var UU, pU;
+             return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.getWidgetSessionId()) && void 0 !== UU ? UU : null
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31310-L31337` → after: `L12414-L12420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12414-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12414-L12420) · [Before (L31310-L31337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31310-L31337)

```diff
-       }
-       resetDrawCache(mm) {
-         if (this.meshes)
-           for (const xm of this.meshes) xm.resetDrawCache(mm)
-       }
-       _renderWithFrameGraph() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           xm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, mm)
-           for (const Qm of this.cameras)
-             if (Qm.update(), 0 !== Qm.cameraRigMode)
-               for (let mm = 0; mm < Qm._rigCameras.length; mm++) Qm._rigCameras[mm].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(xm)
-         } finally {
- ... (12 more removed lines; see GitHub link above)
+           _onIdentityChanged() {
+             var UU;
+             null === (UU = this._conversationsManager) || void 0 === UU || UU.setIdentity()
+           }
+           _onIdentityCleared() {
+             var UU;
+             null === (UU = this._conversationsManager) || void 0 === UU || UU.clearIdentity()
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31345-L31353` → after: `L12423-L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12423-L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12423-L12435) · [Before (L31345-L31353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31345-L31353)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const xm = this.getActiveMeshCandidates(),
-             Qm = xm.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let mm = 0; mm < Qm; mm++) {
-                 const Qm = xm.data[mm];
-                 Qm._internalAbstractMeshDataInfo._wasActiveLastFrame && Qm.computeWorldMatrix()
+       },
+       mn = {
+         logs: class extends bn {
+           constructor(UU) {
+             super({
+               get() {
+                 var pU;
+                 return null == UU || null === (pU = UU.config) || void 0 === pU ? void 0 : pU.logs
+               },
+               captureHintKey: eU,
+               get remoteConfigWillArrive() {
+                 var pU, aU;
+                 return !(null === (pU = UU._shouldDisableFlags) || void 0 === pU ? void 0 : pU.call(UU)) || !!(null === (aU = sa._POSTHOG_REMOTE_CONFIG) || void 0 === aU || null === (aU = aU[UU.config.token]) || void 0 === aU ? void 0 : aU.config)
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31355-L31370` → after: `L12437-L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12437-L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12437-L12451) · [Before (L31355-L31370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31355-L31370)

```diff
-             if (this.particlesEnabled) {
-               const mm = this._activeParticleSystems.length;
-               for (let xm = 0; xm < mm; xm++) this._activeParticleSystems.data[xm].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let am = 0; am < Qm; am++) {
-               const Qm = xm.data[am];
-               Qm._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Qm.isBlocked || (this._totalVertices.addCount(Qm.getTotalVertices(), !1), Qm.isReady() && Qm.isEnabled() && !Qm.Vy.hasAZeroComponent && (Qm.computeWorldMatrix(mm), Qm.actionManager && Qm.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let mm = 0; mm < this.particleSystems.length; mm++) {
-                 const xm = this.particleSystems[mm];
-                 if (!xm.isStarted() || !xm.emitter) continue;
-                 const Qm = xm.emitter;
-                 Qm.position && !Qm.isEnabled() || (this._activeParticleSystems.push(xm), xm.animate())
+             }, (() => function(UU) {
+               var pU;
+               const aU = {};
+               if (aU.distinctId = UU.get_distinct_id(), UU.sessionManager) {
+                 const {
+                   sessionId: pU,
+                   windowId: EU,
+                   sessionStartTimestamp: cU,
+                   lastActivityTimestamp: XU
+                 } = UU.sessionManager.checkAndGetSessionAndWindowId(!0);
+                 aU.sessionId = pU, aU.windowId = EU, Ia(cU) || (aU.sessionStartTimestamp = cU), Ia(XU) || (aU.lastActivityTimestamp = XU)
+               }
+               if ((null == sa || null === (pU = sa.location) || void 0 === pU ? void 0 : pU.href) && (aU.currentUrl = UU.config.disable_capture_url_hashes ? vc(sa.location.href) : sa.location.href), UU.featureFlags) {
+                 const pU = UU.featureFlags.getFlags();
+                 pU && pU.length > 0 && (aU.activeFeatureFlags = pU)
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31374-L31420` → after: `L12479-L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12479-L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12479-L12539) · [Before (L31374-L31420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31374-L31420)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, mm._shouldRender()) {
-           if (this._renderId++, this.activeCamera = xm, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), mm.render(Qm, am)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.Pxm) return;
-         const Qm = this._renderingMeshEvaluationDepth;
- ... (31 more removed lines; see GitHub link above)
+       },
+       wn = {
+         metrics: class {
+           constructor(UU) {
+             this._instance = UU, this._logger = jd("[metrics]"), this._disposed = !1
+           }
+           initialize() {
+             this.onConfigChange()
+           }
+           onConfigChange() {
+             var UU;
+             if (this._disposed) return;
+             const pU = !!(null === (UU = this._instance.config.metrics) || void 0 === UU ? void 0 : UU.network);
+             pU && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (UU => {
+               let pU = !0;
+               const aU = () => pU ? (UU => {
+ ... (45 more added lines; see GitHub link above)
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31422` → after: `L12541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12541) · [Before (L31422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31422)

```diff
-             am.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             return this._core.flush().catch((UU => this._logger.error("PostHog metrics flush failed:", UU)))
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31424-L31426` → after: `L12543-L12545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12543-L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12543-L12545) · [Before (L31424-L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31424-L31426)

```diff
-           this._engine.currentRenderPassId = mm?.renderPassId ?? 0, this.activeCamera = mm, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let xm = 0, Qm = this._beforeClearStage; xm < Qm.length; xm++) {
-             Qm[xm].action()
+           reset() {
+             var UU;
+             null === (UU = this._core) || void 0 === UU || UU.reset()
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31428-L31430` → after: `L12547-L12549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12547-L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12547-L12549) · [Before (L31428-L31430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31428-L31430)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let xm = 0, Qm = this._gatherRenderTargetsStage; xm < Qm.length; xm++) {
-             Qm[xm].action(this._renderTargets)
+           dispose() {
+             var UU, pU;
+             this._disposed = !0, null === (UU = this._stopNetworkMetrics) || void 0 === UU || UU.call(this), this._stopNetworkMetrics = void 0, null === (pU = this._core) || void 0 === pU || pU.reset()
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31432-L31436` → after: `L12551-L12564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12551-L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12551-L12564) · [Before (L31432-L31436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31432-L31436)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let xm = 0; xm < this.activeCameras.length; xm++) this._processSubCameras(this.activeCameras[xm], xm > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           _createHost() {
+             const UU = this._instance,
+               pU = this;
+             return {
+               get isDisabled() {
+                 return !1
+               },
+               get optedOut() {
+                 return !UU.is_capturing()
+               },
+               _sendMetricsBatch: UU => pU._sendMetricsBatch(UU),
+               getLibraryId: () => XU.LIB_NAME,
+               getLibraryVersion: () => XU.LIB_VERSION
+             }
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31438-L31446` → after: `L12566-L12610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12566-L12610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12566-L12610) · [Before (L31438-L31446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31438-L31446)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let Qm = 0, am = this._afterRenderStage; Qm < am.length; Qm++) {
-           am[Qm].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let mm = 0; mm < this._toBeDisposed.length; mm++) {
-             const xm = this._toBeDisposed[mm];
-             xm && xm.dispose()
+           _sendMetricsBatch(UU, pU) {
+             return new Promise((aU => {
+               let EU = !1;
+               const cU = UU => {
+                   EU || (EU = !0, clearTimeout(XU), aU(UU))
+                 },
+                 XU = setTimeout((() => cU({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(rc(rc({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: UU,
+                 compression: "best-available",
+                 batchKey: "metrics"
+ ... (29 more added lines; see GitHub link above)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31473-L31488` → after: `L12613-L12771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12613-L12771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12613-L12771) · [Before (L31473-L31488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31473-L31488)

```diff
-         this.detachControl();
-         const xm = this._engine.getInputElement?.();
-         if (xm)
-           for (let Om = 0; Om < this.cameras.length; Om++) this.cameras[Om].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (mm => mm.dispose(!0))), this._disp … [truncated]
-         const Qm = this.cameras;
-         this._disposeList(Qm), this._disposeList(this.particleSystems), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo &&  … [truncated]
-         let am = this._engine.scenes.indexOf(this);
-         if (am > -1 && this._engine.scenes.splice(am, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Dm.i)(), Jm.b._LastCreatedScene === this) {
-           Jm.b._LastCreatedScene = null;
-           let mm = Jm.b.Instances.length - 1;
-           for (; mm >= 0;) {
-             const xm = Jm.b.Instances[mm];
-             if (xm.scenes.length > 0) {
-               Jm.b._LastCreatedScene = xm.scenes[this._engine.scenes.length - 1];
-               break
+       },
+       On = {
+         webMCP: class {
+           constructor(UU) {
+             this._instance = UU, this._isPatched = !1
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           startIfEnabled() {
+             if (!this._instance.config.capture_webmcp || this._isPatched) return;
+             const UU = null == Ua ? void 0 : Ua.modelContext;
+             if (!UU || !fa(UU.registerTool)) return;
+             const pU = In.get(UU);
+             if (pU) return pU.instances.add(this._instance), void(this._isPatched = !0);
+             const aU = {
+ ... (143 more added lines; see GitHub link above)
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31493-L31852` → after: `L12775-L12789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12775-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12775-L12789) · [Before (L31493-L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L31493-L31852)

```diff
-         am = this._engine._virtualScenes.indexOf(this), am > -1 && this._engine._virtualScenes.splice(am, 1), this._engine.wipeCaches(!0), this.Dxm.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
-       }
-       _disposeList(mm, xm) {
-         const Qm = mm.slice(0);
-         xm = xm ?? (mm => mm.dispose());
-         for (const am of Qm) xm(am);
-         mm.length = 0
-       }
-       get Pxm() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let mm = 0; mm < this.meshes.length; mm++) {
-           const xm = this.meshes[mm].geometry;
-           xm && xm.clearCachedData()
-         }
- ... (344 more removed lines; see GitHub link above)
+       };
+     wv.__defaultExtensionClasses = rc({}, rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc({}, Ln), Gn), Sn), jn), en), Qn), Jn), tn), yn), kn), gn), mn), wn), On));
+     const UM = function() {
+       XU.SDK_DIST_CHANNEL = "npm";
+       const UU = xv[Jv] = new wv;
+       return function() {
+         function UU() {
+           UU.done || (UU.done = !0, tD = !1, Qd(xv, (function(UU) {
+             UU._dom_loaded()
+           })))
+         }(null == Ua ? void 0 : Ua.addEventListener) ? "complete" === Ua.readyState ? UU() : wd(Ua, "DOMContentLoaded", UU, {
+           capture: !1
+         }): mp && Sd.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), UU
+     }()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L4)

```diff
-   44276: (mm, xm, Qm) => {
+   43982: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L6)

```diff
-       default: () => EQ
+       playDocsSound: () => sU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L8-L281` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L8-L36) · [Before (L8-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L8-L281)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm);
-     const nm = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       gm = 3e3;
- 
-     function Ym(mm) {
-       return mm.down && mm.inPlay && !mm.bound
-     }
- 
-     function cm(mm, xm) {
-       let Qm = 0,
-         am = mm.length;
-       for (; Qm < am;) {
-         const Xm = Qm + am >> 1;
-         mm[Xm].atMs <= xm ? Qm = Xm + 1 : am = Xm
- ... (258 more removed lines; see GitHub link above)
+     var EU = aU(8734),
+       cU = aU(14390),
+       XU = aU(1577),
+       dU = aU(14382);
+     const HU = new Map;
+ 
+     function sU(UU, pU, aU, sU, hU) {
+       let DU, vU = 0;
+       if (pU) DU = new EU.Howl({
+         src: [`${XU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
+         html5: !0,
+         volume: aU
+       });
+       else {
+         const pU = (0, cU.u)(UU);
+         vU = pU.ms / 1e3, DU = HU.get(UU), DU || (DU = new EU.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L283-L284` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L38-L39) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L283-L284)

```diff
-         onPointerUp: mm => {
-           null !== rm.current && (xm.seekToPosition(Im(mm.clientX).positionMs), rm.current = null)
+         VU = () => {
+           hU.onPlay(nU())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L286-L287` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L41-L42) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           rm.current = null, Tm(null)
+         bU = () => {
+           KU(!1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L289-L290` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L44-L45) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           Tm(null)
+         CU = (pU, aU) => {
+           console.error(`Could not play docs sound ${UU}`, aU), KU(!0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L573-L577` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L48) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L573-L577)

```diff
-           const Qm = Xm[mm];
-           void 0 !== Qm && (am.push({
-             startMs: Qm.sinceMs,
-             endMs: Math.min(xm, Qm.sinceMs + 6e4)
-           }), delete Xm[mm])
+           pU || HU.get(UU) !== DU || (HU.delete(UU), DU.unload()), CU(aU, EU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L579-L1154` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L50-L52) · [Before (L579-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L579-L1154)

```diff
-       let nm = 0;
-       const gm = mm => {
-         for (; nm < Qm.length && Qm[nm].startMs <= mm; nm++) Om("mouse", Qm[nm].startMs), Om("touch", Qm[nm].startMs)
-       };
-       for (const Ym of mm) {
-         const mm = xm.toEpoch(Ym.timestamp);
-         gm(mm);
-         for (const xm of ["mouse", "touch"]) void 0 !== Xm[xm] && mm - Xm[xm].sinceMs > 6e4 && Om(xm, mm);
-         if (mx(Ym)) Om("touch", mm);
-         else {
-           const xm = Hm(Ym),
-             Qm = null === xm ? void 0 : Xm[xm.kind];
-           1 === (null === xm || void 0 === xm ? void 0 : xm.change) && void 0 === Qm ? Xm[xm.kind] = {
-             count: 1,
-             sinceMs: mm
-           } : null !== xm && void 0 !== Qm && (Qm.count += xm.change, 0 === Qm.count && Om(xm.kind, mm))
- ... (560 more removed lines; see GitHub link above)
+       return DU.on("play", VU, AU), DU.once("end", bU, AU), DU.once("loaderror", rU), DU.once("playerror", CU, AU), {
+         pause: () => {
+           DU.pause(AU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1156-L1435` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L54-L55) · [Before (L1156-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L1156-L1435)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
-       wx = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       Ix = "(min-width: 0px)",
-       Ex = "(not (min-width: 0px))",
-       Bx = /@media\b[^{;]*/gi,
- ... (264 more removed lines; see GitHub link above)
+         resume: () => {
+           DU.play(AU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1437-L2253` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L57-L60) · [Before (L1437-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L1437-L2253)

```diff
-         Om = mm => Xm(mm) * 2 ** 24 + 65536 * Xm(mm + 1) + 256 * Xm(mm + 2) + Xm(mm + 3);
-       let nm = 0,
-         gm = !1,
-         Ym = !1,
-         cm = 0;
-       for (; nm + 8 <= Qm;) {
-         const mm = String.fromCharCode(Xm(nm + 4), Xm(nm + 5), Xm(nm + 6), Xm(nm + 7));
-         let xm = Om(nm);
-         if (1 === xm) {
-           if (nm + 16 > Qm) break;
-           xm = Om(nm + 8) * 2 ** 32 + Om(nm + 12)
-         } else 0 === xm && (xm = Qm - nm);
-         if (xm < 8 || nm + xm > Qm) break;
-         nm += xm, "moov" === mm ? gm = !0 : "moof" === mm ? Ym = !0 : "mdat" === mm && Ym ? (Ym = !1, cm = nm) : !Ym && cm > 0 && (cm = nm)
-       }
-       return gm && cm > 0 ? cm : null
- ... (801 more removed lines; see GitHub link above)
+         seek: UU => {
+           const pU = nU(),
+             aU = Math.max(UU, 0);
+           DU.seek(pU > 0 ? Math.min(aU, pU) : aU, AU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L2255-L2395` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L62-L64) · [Before (L2255-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L2255-L2395)

```diff
-         children: [(0, Dm.jsxs)("div", {
-           ref: Ym,
-           className: "brv-viewport",
-           "data-click-sound": "on",
-           onClick: () => {
-             null === Fm || void 0 === Fm || Fm.togglePlay()
-           },
-           children: [null !== Vm && null !== Vm.notice && (0, Dm.jsx)("div", {
-             className: "brv-overlay",
-             children: nm[Vm.notice]
-           }), null !== Fm && tm && km && (0, Dm.jsx)(tQ, {
-             controller: Fm,
-             labels: nm
-           })]
-         }), null !== Fm && null !== Vm && (0, Dm.jsxs)(Dm.Fragment, {
-           children: [(0, Dm.jsx)(Zm, {
- ... (125 more removed lines; see GitHub link above)
+         uC: () => {
+           const UU = DU.seek(AU);
+           return "number" === typeof UU ? Math.max(0, UU) : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L2397-L2434` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L66-L71) · [Before (L2397-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/341.js#L2397-L2434)

```diff
-         telemetryUrls: {
-           load: async mm => (await TQ.c.getReplaySegmentUrls(Xm, xm, Qm, [], mm)).telemetrySegments,
-           maxSequences: fm.j
-         }
-       })), [xm, Qm]);
-       return (0, am.useEffect)((() => {
-         let mm = !1;
-         return Ym({
-           status: "loading"
-         }), (0, sm.B)({
-           getReplay: () => TQ.c.getReplay(Xm, xm, Qm),
-           loadDomEvents: sm.v,
-           onPreparing: () => {
-             Ym({
-               status: "preparing"
-             })
- ... (22 more removed lines; see GitHub link above)
+         getDuration: nU,
+         setVolume: UU => {
+           (0, dU.c)(DU, UU, AU)
+         },
+         stop: () => {
+           MU || (DU.stop(AU), KU(!1))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (576 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5)

```diff
-   44278: (mm, xm, Qm) => {
+   44612: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L6) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7-L8)

```diff
-       b: () => dn,
-       e: () => sn,
+       d: () => HU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L8) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10)

```diff
-       h: () => KY
+       k: () => sU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L12-L67` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L10-L16) · [Before (L12-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L12-L67)

```diff
-     var am, Xm = Object.defineProperty,
-       Om = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? Xm(mm, xm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qm
-       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
-       nm = Object.defineProperty,
-       gm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? nm(mm, xm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qm
-       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
-       Ym = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Ym || {});
-     const cm = {
- ... (40 more removed lines; see GitHub link above)
+     var EU = aU(44396),
+       cU = aU(44317),
+       XU = aU(44549),
+       dU = aU(44444);
+     class HU {
+       get fpU() {
+         return this._isDisposed
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L69-L157` → after: `L18-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L18-L55) · [Before (L69-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L69-L157)

```diff
-     }
-     const bm = {};
- 
-     function Vm(mm, xm, Qm) {
-       var am, Xm;
-       const Om = null == (am = bm[mm]) ? void 0 : am[Qm];
-       if (Om) return Om.call(xm);
-       const nm = Fm(mm),
-         gm = null == (Xm = Object.getOwnPropertyDescriptor(nm, Qm)) ? void 0 : Xm.get;
-       return gm ? ((bm[mm] || (bm[mm] = {}))[Qm] = gm, gm.call(xm)) : xm[Qm]
-     }
-     const Dm = {};
- 
-     function um(mm, xm, Qm) {
-       const am = `${mm}.${String(Qm)}`;
-       if (Dm[am]) return Dm[am].bind(xm);
- ... (73 more removed lines; see GitHub link above)
+       constructor(UU, pU, aU) {
+         let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           HU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           sU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           hU = arguments.length > 7 ? arguments[7] : void 0,
+           DU = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, dU.b)(), UU && UU.CpU ? this._engine = UU.CpU().KV() : this._engine = UU, this._updatable = aU, this._instanced = HU, this._divisor = hU || 1, this._label = DU, pU instanceof EU.e ? (this._data = null, this._buffer = p … [truncated]
+       }
+       createVertexBuffer(UU, pU, aU, EU, cU) {
+         let XU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           dU = arguments.length > 6 ? arguments[6] : void 0;
+         const HU = XU ? pU : pU * Float32Array.BYTES_PER_ELEMENT,
+           hU = EU ? XU ? EU : EU * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new sU(this._engine, this, UU, this._updatable, !0, hU, void 0 === cU ? this._instanced : cU, HU, aU, void 0, void 0, !0, this._divisor || dU)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L160-L184` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L58-L59) · [Before (L160-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L160-L184)

```diff
-     };
- 
-     function Jm(mm) {
-       return mm.nodeType === mm.ELEMENT_NODE
-     }
- 
-     function Am(mm) {
-       const xm = mm && "host" in mm && "mode" in mm && tm.host(mm) || null;
-       return Boolean(xm && "shadowRoot" in xm && tm.shadowRoot(xm) === mm)
-     }
- 
-     function Zm(mm) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(mm)
-     }
- 
-     function km(mm) {
- ... (9 more removed lines; see GitHub link above)
+       update(UU) {
+         this.create(UU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L186-L214` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L61-L69) · [Before (L186-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L186-L214)

```diff
-       var xm
-     }
- 
-     function om(mm, xm) {
-       if (function(mm) {
-           return "styleSheet" in mm
-         }(mm)) {
-         let xm;
-         try {
-           xm = km(mm.styleSheet) || function(mm) {
-             const {
-               cssText: xm
-             } = mm;
-             if (xm.split('"').length < 3) return xm;
-             const Qm = ["@import", `url(${JSON.stringify(mm.href)})`];
-             return "" === mm.layerName ? Qm.push("layer") : mm.layerName && Qm.push(`layer(${mm.layerName})`), mm.supportsText && Qm.push(`supports(${mm.supportsText})`), mm.media.length && Qm.push(mm.media.mediaText), Qm.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       updateDirectly(UU, pU, aU) {
+         let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, UU, EU ? pU : pU * Float32Array.BYTES_PER_ELEMENT, aU ? aU * this.byteStride : void 0), this._data = 0 === pU && void 0 === aU ? UU : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L218-L219` → after: `L73-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L73-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L73-L119) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L218-L219)

```diff
-       constructor() {
-         gm(this, "idNodeMap", new Map), gm(this, "nodeMetaMap", new WeakMap)
+       get fpU() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(UU) {
+         const pU = 0 != UU;
+         this._instanceDivisor = UU, pU !== this._instanced && (this._instanced = pU, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const UU = this.getData();
+         return UU ? Array.isArray(UU) ? UU.length / (this.byteStride / 4) - this.byteOffset / 4 : (UU.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(UU, pU, aU, EU, cU, dU, vU, AU, nU, MU) {
+         let KU, VU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L221-L224` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L121-L122) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L221-L224)

```diff
-       getId(mm) {
-         var xm;
-         if (!mm) return -1;
-         return (null == (xm = this.getMeta(mm)) ? void 0 : xm.id) ?? -1
+       _computeHashCode() {
+         this.hashCode = (sU._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L226-L227` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L124-L125) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L226-L227)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L229-L230` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L127-L128) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       getKind() {
+         return this._kind
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L232-L233` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L130-L131) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L232-L233)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L235-L237` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L133-L134) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L235-L237)

```diff
-       removeNodeFromMap(mm) {
-         const xm = this.getId(mm);
-         this.idNodeMap.delete(xm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       getData() {
+         return this._buffer.getData()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L239-L240` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L136-L138) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L239-L240)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       getFloatData(UU, pU) {
+         const aU = this.getData();
+         return aU ? (0, XU.e)(aU, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, UU, pU) : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L242-L243` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L140-L141) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L242-L243)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L245-L247` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L143-L144) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L245-L247)

```diff
-       add(mm, xm) {
-         const Qm = xm.id;
-         this.idNodeMap.set(Qm, mm), this.nodeMetaMap.set(mm, xm)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L249-L255` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L146-L147) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L249-L255)

```diff
-       replace(mm, xm) {
-         const Qm = this.getNode(mm);
-         if (Qm) {
-           const mm = this.nodeMetaMap.get(Qm);
-           mm && this.nodeMetaMap.set(xm, mm)
-         }
-         this.idNodeMap.set(mm, xm)
+       getStrideSize() {
+         return this.byteStride / (0, XU.h)(this.type)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L257-L258` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L149-L150) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       xpU() {
+         return this.byteOffset / (0, XU.h)(this.type)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L260-L276` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L152-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L152-L179) · [Before (L260-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L260-L276)

```diff
-     }
- 
-     function Tm() {
-       return new Sm
-     }
- 
-     function rm(mm) {
-       let {
-         element: xm,
-         maskInputOptions: Qm,
-         tagName: am,
-         type: Xm,
-         value: Om,
-         maskInputFn: nm
-       } = mm, gm = Om || "";
-       const Ym = Xm && dm(Xm);
- ... (1 more removed lines; see GitHub link above)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, XU.h)(this.type) : this._size
+       }
+       getIsInstanced() {
+         return this._instanced
+       }
+       getInstanceDivisor() {
+         return this._instanceDivisor
+       }
+       create(UU) {
+         this._buffer.create(UU), this._alignBuffer()
+       }
+       update(UU) {
+         this._buffer.update(UU), this._alignBuffer()
+       }
+       updateDirectly(UU, pU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L280` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L183-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L183-L204) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L280)

```diff
-       return mm.toLowerCase()
+       switch (UU) {
+         case sU.UVKind:
+         case sU.UV2Kind:
+         case sU.UV3Kind:
+         case sU.UV4Kind:
+         case sU.UV5Kind:
+         case sU.UV6Kind:
+           return 2;
+         case sU.NormalKind:
+         case sU.PositionKind:
+           return 3;
+         case sU.ColorKind:
+         case sU.ColorInstanceKind:
+         case sU.MatricesIndicesKind:
+         case sU.MatricesIndicesExtraKind:
+         case sU.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L285-L286` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L208) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L285-L286)

```diff
-       const xm = mm.type;
-       return mm.hasAttribute("data-rr-is-password") ? "password" : xm ? dm(xm) : null
+       return UU instanceof Int8Array ? sU.BYTE : UU instanceof Uint8Array ? sU.UNSIGNED_BYTE : UU instanceof Int16Array ? sU.SHORT : UU instanceof Uint16Array ? sU.UNSIGNED_SHORT : UU instanceof Int32Array ? sU.INT : UU instanceof Uint32Array ? sU.UNSIGNED_INT : sU.FLOAT
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L289-L294` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L224-L251) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L289-L294)

```diff
-     function fm(mm, xm) {
-       let Qm;
-       try {
-         Qm = new URL(mm, xm ?? window.location.href)
-       } catch (Xm) {
-         return null
+     function XU(UU, pU, aU, EU) {
+       switch (pU) {
+         case 5120: {
+           let pU = UU.getInt8(aU);
+           return EU && (pU = Math.max(pU / 127, -1)), pU
+         }
+         case 5121: {
+           let pU = UU.getUint8(aU);
+           return EU && (pU /= 255), pU
+         }
+         case 5122: {
+           let pU = UU.getInt16(aU, !0);
+           return EU && (pU = Math.max(pU / 32767, -1)), pU
+         }
+         case 5123: {
+           let pU = UU.getUint16(aU, !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L304-L319` → after: `L255-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L255-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L255-L283) · [Before (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L304-L319)

```diff
-     function Im(mm, xm) {
-       return (mm || "").replace(hm, ((mm, Qm, am, Xm, Om, nm) => {
-         const gm = am || Om || nm,
-           Ym = Qm || Xm || "";
-         if (!gm) return mm;
-         if (Um.test(gm) || Nm.test(gm)) return `url(${Ym}${gm}${Ym})`;
-         if (wm.test(gm)) return `url(${Ym}${gm}${Ym})`;
-         if ("/" === gm[0]) return `url(${Ym}${function(mm){let xm="";return xm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],xm=xm.split("?")[0],xm}(xm)+gm}${Ym})`;
-         const cm = gm.split("#")[0],
-           Km = gm.substring(cm.length),
-           ym = xm.split("#")[0].split("/"),
-           em = cm.split("/");
-         ym.pop();
-         for (const xm of em) "." !== xm && (".." === xm ? ym.pop() : ym.push(xm));
-         return `url(${Ym}${ym.join("/")}${Km}${Ym})`
-       }))
+     function dU(UU, pU, aU, EU, XU) {
+       switch (pU) {
+         case 5120:
+           EU && (XU = Math.round(127 * XU)), UU.setInt8(aU, XU);
+           break;
+         case 5121:
+           EU && (XU = Math.round(255 * XU)), UU.setUint8(aU, XU);
+           break;
+         case 5122:
+           EU && (XU = Math.round(32767 * XU)), UU.setInt16(aU, XU, !0);
+           break;
+         case 5123:
+           EU && (XU = Math.round(65535 * XU)), UU.setUint16(aU, XU, !0);
+           break;
+         case 5131:
+           UU.setUint16(aU, (0, cU.f)(XU), !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L326-L392` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L287-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L287-L301) · [Before (L326-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L326-L392)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? mm.replace(pm, "") : mm.replace(Bm, "$1")
-     }
- 
-     function Mm(mm, xm) {
-       return function(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const am = Array.from(xm.childNodes),
-           Xm = [];
-         let Om = 0;
-         if (am.length > 1 && mm && "string" === typeof mm) {
-           let xm = lm(mm, Qm);
-           const nm = xm.length / mm.length;
-           for (let gm = 1; gm < am.length; gm++)
-             if (am[gm].textContent && "string" === typeof am[gm].textContent) {
-               const Ym = lm(am[gm].textContent, Qm),
-                 cm = 100;
- ... (51 more removed lines; see GitHub link above)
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

#### 25. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L396-L404` → after: `L305-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L305-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L305-L323) · [Before (L396-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L396-L404)

```diff
-       return Boolean("svg" === mm.tagName || mm.ownerSVGElement)
-     }
- 
-     function xx(mm, xm) {
-       let Qm = Rm.get(mm);
-       if (Qm || (Qm = mm.createElement("a"), Rm.set(mm, Qm)), xm) {
-         if (xm.startsWith("blob:") || xm.startsWith("data:")) return xm
-       } else xm = "";
-       return Qm.setAttribute("href", xm), Qm.href
+       switch (UU) {
+         case 5120:
+           return Int8Array;
+         case 5121:
+           return Uint8Array;
+         case 5122:
+           return Int16Array;
+         case 5123:
+         case 5131:
+           return Uint16Array;
+         case 5124:
+           return Int32Array;
+         case 5125:
+           return Uint32Array;
+         case 5126:
+           return Float32Array;
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L407-L415` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L326-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L326-L336) · [Before (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L407-L415)

```diff
-     function Qx(mm, xm, Qm, am) {
-       return am ? "src" === Qm || "href" === Qm && ("use" !== xm || "#" !== am[0]) || "xlink:href" === Qm && "#" !== am[0] || "background" === Qm && ["table", "td", "th"].includes(xm) ? Hm(mm, am) : "srcset" === Qm ? function(mm, xm) {
-         if ("" === xm.trim()) return xm;
-         let Qm = 0;
- 
-         function am(mm) {
-           let am;
-           const Xm = mm.exec(xm.substring(Qm));
-           return Xm ? (am = Xm[0], Qm += am.length, am) : ""
+     function hU(UU, pU, aU, EU, cU, sU, hU, DU) {
+       const vU = new Array(EU),
+         AU = new Array(EU);
+       if (UU instanceof Array) {
+         let cU = pU / 4;
+         const XU = aU / 4;
+         for (let pU = 0; pU < sU; pU += EU) {
+           for (let pU = 0; pU < EU; pU++) vU[pU] = AU[pU] = UU[cU + pU];
+           DU(AU, pU);
+           for (let pU = 0; pU < EU; pU++) vU[pU] !== AU[pU] && (UU[cU + pU] = AU[pU]);
+           cU += XU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L417-L441` → after: `L338-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L338-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L338-L345) · [Before (L417-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L417-L441)

```diff
-         const Xm = [];
-         for (; am(Cm), !(Qm >= xm.length);) {
-           let Om = am(Lm);
-           if ("," === Om.slice(-1)) Om = Hm(mm, Om.substring(0, Om.length - 1)), Xm.push(Om);
-           else {
-             let am = "";
-             Om = Hm(mm, Om);
-             let nm = !1;
-             for (;;) {
-               const mm = xm.charAt(Qm);
-               if ("" === mm) {
-                 Xm.push((Om + am).trim());
-                 break
-               }
-               if (nm) ")" === mm && (nm = !1);
-               else {
- ... (9 more removed lines; see GitHub link above)
+       } else {
+         const nU = ArrayBuffer.isView(UU) ? new DataView(UU.buffer, UU.byteOffset, UU.byteLength) : new DataView(UU),
+           MU = HU(cU);
+         for (let UU = 0; UU < sU; UU += EU) {
+           for (let UU = 0, aU = pU; UU < EU; UU++, aU += MU) vU[UU] = AU[UU] = XU(nU, cU, aU, hU);
+           DU(AU, UU);
+           for (let UU = 0, aU = pU; UU < EU; UU++, aU += MU) vU[UU] !== AU[UU] && dU(nU, cU, aU, hU, AU[UU]);
+           pU += aU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L461-L467` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L350-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L350-L357) · [Before (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L461-L467)

```diff
-     function Ox(mm, xm, Qm, am) {
-       let Xm;
-       if (Jm(mm)) {
-         if (Xm = mm, !tm.childNodes(Xm).length) return !1
-       } else {
-         if (null === tm.parentElement(mm)) return !1;
-         Xm = tm.parentElement(mm)
+     function DU(UU, pU, aU, cU, XU, dU, sU, DU) {
+       const vU = pU * HU(aU),
+         AU = sU * pU;
+       if (5126 !== aU || XU !== vU) {
+         const EU = new Float32Array(AU);
+         return hU(UU, cU, XU, pU, aU, AU, dU, ((UU, aU) => {
+           for (let cU = 0; cU < pU; cU++) EU[aU + cU] = UU[cU]
+         })), EU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L469-L480` → after: `L359-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L359-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L359-L370) · [Before (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L469-L480)

```diff
-       try {
-         if ("string" === typeof xm) {
-           if (am) {
-             if (Xm.closest(`.${xm}`)) return !0
-           } else if (Xm.classList.contains(xm)) return !0
-         } else if (Xx(Xm, xm, am)) return !0;
-         if (Qm)
-           if (am) {
-             if (Xm.closest(Qm)) return !0
-           } else if (Xm.matches(Qm)) return !0
-       } catch (Om) {}
-       return !1
+       if (!(UU instanceof Array || UU instanceof Float32Array) || 0 !== cU || UU.length !== AU) {
+         if (UU instanceof Array) {
+           const pU = cU / 4;
+           return UU.slice(pU, pU + AU)
+         }
+         if (ArrayBuffer.isView(UU)) {
+           const pU = UU.byteOffset + cU;
+           return 0 !== (3 & pU) && (EU.b.Warn("Float array must be aligned to 4-bytes border"), DU = !0), DU ? new Float32Array(UU.buffer.slice(pU, pU + AU * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(UU.buffer, pU, AU)
+         }
+         return new Float32Array(UU, cU, AU)
+       }
+       return DU ? UU.slice() : UU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L483-L694` → after: `L373-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L373-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L373-L402) · [Before (L483-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L483-L694)

```diff
-     function nx(mm, xm) {
-       const {
-         doc: Qm,
-         mirror: am,
-         blockClass: Xm,
-         blockSelector: Om,
-         needsMask: nm,
-         inlineStylesheet: gm,
-         maskInputOptions: cm = {},
-         maskTextFn: Km,
-         maskInputFn: ym,
-         dataURLOptions: em = {},
-         inlineImages: Fm,
-         recordCanvas: bm,
-         keepIframeSrcFn: Vm,
-         newlyAddedElement: Dm = !1,
- ... (196 more removed lines; see GitHub link above)
+     function vU(UU, pU, aU, cU, XU, dU, DU) {
+       const vU = HU(aU),
+         AU = sU(aU),
+         nU = dU * pU;
+       if (Array.isArray(UU)) {
+         if (0 !== (3 & cU) || 0 !== (3 & XU)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
+         const EU = cU / 4,
+           HU = XU / 4;
+         if (EU + (dU - 1) * HU + pU > UU.length) throw new Error("Last accessed index is out of bounds.");
+         if (HU < pU) throw new Error("Data stride cannot be smaller than the component size.");
+         if (HU !== pU) {
+           const EU = new AU(nU);
+           return hU(UU, cU, XU, pU, aU, nU, !1, ((UU, aU) => {
+             for (let cU = 0; cU < pU; cU++) EU[aU + cU] = UU[cU]
+           })), EU
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L698-L699` → after: `L407-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L407-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L407-L425) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L698-L699)

```diff
-     function gx(mm) {
-       return void 0 === mm || null === mm ? "" : mm.toLowerCase()
+     function AU(UU, pU, aU, cU, XU, dU, sU, DU) {
+       const vU = pU * HU(aU),
+         AU = sU * pU;
+       if (DU.length !== AU) throw new Error("Output length is not valid");
+       if (5126 === aU && XU === vU)
+         if (UU instanceof Array) {
+           const pU = cU / 4;
+           DU.set(UU, pU)
+         } else if (ArrayBuffer.isView(UU)) {
+         const pU = UU.byteOffset + cU;
+         if (0 !== (3 & pU)) return EU.b.Warn("Float array must be aligned to 4-bytes border"), void DU.set(new Float32Array(UU.buffer.slice(pU, pU + AU * Float32Array.BYTES_PER_ELEMENT)));
+         const aU = new Float32Array(UU.buffer, pU, AU);
+         DU.set(aU)
+       } else {
+         const pU = new Float32Array(UU, cU, AU);
+         DU.set(pU)
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L703-L715` → after: `L429-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L429-L432) · [Before (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L703-L715)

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
+       const pU = UU.buffer;
+       if (pU instanceof ArrayBuffer) return UU;
+       const aU = new ArrayBuffer(UU.byteLength);
+       return new Uint8Array(aU).set(new Uint8Array(pU, UU.byteOffset, UU.byteLength)), aU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L717-L839` → after: `L434-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L434-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L434-L444) · [Before (L717-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L717-L839)

```diff
- 
-     function vx(mm, xm) {
-       const {
-         doc: Qm,
-         mirror: am,
-         blockClass: Xm,
-         blockSelector: Om,
-         maskTextClass: nm,
-         maskTextSelector: gm,
-         skipChild: cm = !1,
-         inlineStylesheet: Km = !0,
-         maskInputOptions: ym = {},
-         maskTextFn: em,
-         maskInputFn: Fm,
-         slimDOMOptions: bm,
-         dataURLOptions: Vm = {},
- ... (107 more removed lines; see GitHub link above)
+   },
+   44396: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => EU
+     });
+     class EU {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = EU._Counter++
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L937-L957` → after: `L447-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L447-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L447-L495) · [Before (L937-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L937-L957)

```diff
-     const cx = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       Kx = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(mm) {
-             mm.params.match(cx) && (mm.params = mm.params.replace(cx, "$1-$2"))
-           }
-         })
-       },
-       yx = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const mm = [];
-           return {
-             Rule: function(xm) {
- ... (5 more removed lines; see GitHub link above)
+     EU._Counter = 0
+   },
+   44677: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => KU
+     });
+     var EU = aU(44491),
+       cU = aU(44496),
+       XU = aU(44587),
+       dU = aU(44295),
+       HU = aU(44459),
+       sU = aU(44679),
+       hU = aU(44317),
+       DU = aU(44350),
+       vU = aU(44683),
+       AU = aU(44654),
+ ... (33 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L959-L1070` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L497-L498) · [Before (L959-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L959-L1070)

```diff
-       };
- 
-     function ex(mm) {
-       return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
-     }
- 
-     function Fx(mm) {
-       if (mm.__esModule) return mm;
-       var xm = mm.default;
-       if ("function" == typeof xm) {
-         var Qm = function mm() {
-           return this instanceof mm ? Reflect.construct(xm, arguments, this.constructor) : xm.apply(this, arguments)
-         };
-         Qm.prototype = xm.prototype
-       } else Qm = {};
-       return Object.defineProperty(Qm, "__esModule", {
- ... (96 more removed lines; see GitHub link above)
+         set position(UU) {
+           this._position = UU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1072-L1074` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L500-L501) · [Before (L1072-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1072-L1074)

```diff
-         toString() {
-           let mm = this.showSourceCode();
-           return mm && (mm = "\n\n" + mm + "\n"), this.name + ": " + this.message + mm
+         set upVector(UU) {
+           this._upVector = UU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1076-L1104` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L503-L504) · [Before (L1076-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1076-L1104)

```diff
-       }
-       return Px = Qm, Qm.default = Qm, Px
-     }
-     var Ax, Zx, kx, ox, Sx, Tx, rx, dx, sx, Gx, fx, hx, Ux, Nx, wx, Ix, Ex, Bx, px, lx, Mx, ix, Wx, jx, qx, zx, Lx, Cx, Rx, Hx, mQ, xQ, QQ, aQ, XQ, OQ, nQ, gQ, YQ, vQ, cQ, KQ, yQ, eQ, FQ, bQ, VQ, DQ, uQ, PQ, tQ, JQ, AQ, ZQ = {};
- 
-     function kQ() {
-       return Ax || (Ax = 1, ZQ.isClean = Symbol("isClean"), ZQ.my = Symbol("my")), ZQ
-     }
- 
-     function oQ() {
-       if (kx) return Zx;
-       kx = 1;
-       const mm = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get upVector() {
+           return this._upVector
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1106-L1109` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L506-L508) · [Before (L1106-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1106-L1109)

```diff
-         atrule(mm, xm) {
-           let Qm = "@" + mm.name,
-             am = mm.params ? this.rawValue(mm, "params") : "";
-           if ("undefined" !== typeof mm.raws.afterName ? Qm += mm.raws.afterName : am && (Qm += " "), mm.nodes) this.block(mm, Qm + am);
+         get screenArea() {
+           let pU, aU;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) this.fovMode === UU.FOVMODE_VERTICAL_FIXED ? (aU = 2 * this.minZ * Math.tan(this.fov / 2), pU = this.KV().getAspectRatio(this) * aU) : (pU = 2 * this.minZ * Math.tan(this.fov / 2), aU = pU / this.KV().getAspectRatio(this));
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1111-L1124` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L510-L512) · [Before (L1111-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1111-L1124)

```diff
-             let Xm = (mm.raws.between || "") + (xm ? ";" : "");
-             this.builder(Qm + am + Xm, mm)
-           }
-         }
-         beforeAfter(mm, xm) {
-           let Qm;
-           Qm = "decl" === mm.type ? this.raw(mm, null, "beforeDecl") : "comment" === mm.type ? this.raw(mm, null, "beforeComment") : "before" === xm ? this.raw(mm, null, "beforeRule") : this.raw(mm, null, "beforeClose");
-           let am = mm.parent,
-             Xm = 0;
-           for (; am && "root" !== am.type;) Xm += 1, am = am.parent;
-           if (Qm.includes("\n")) {
-             let xm = this.raw(mm, null, "indent");
-             if (xm.length)
-               for (let mm = 0; mm < Xm; mm++) Qm += xm
+             const UU = this.KV().getRenderWidth() / 2,
+               EU = this.KV().getRenderHeight() / 2;
+             pU = (this.orthoRight ?? UU) - (this.orthoLeft ?? -UU), aU = (this.orthoTop ?? EU) - (this.orthoBottom ?? -EU)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1126` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L514) · [Before (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1126)

```diff
-           return Qm
+           return pU * aU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1128-L1130` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L516-L518) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1128-L1130)

```diff
-         block(mm, xm) {
-           let Qm, am = this.raw(mm, "between", "beforeOpen");
-           this.builder(xm + am + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Qm = this.raw(mm, "after")) : Qm = this.raw(mm, "after", "emptyBody"), Qm && this.builder(Qm), this.builder("}", mm, "end")
+         set orthoLeft(UU) {
+           this._orthoLeft = UU;
+           for (const pU of this._rigCameras) pU.orthoLeft = UU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1132-L1140` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L520-L521) · [Before (L1132-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1132-L1140)

```diff
-         body(mm) {
-           let xm = mm.nodes.length - 1;
-           for (; xm > 0 && "comment" === mm.nodes[xm].type;) xm -= 1;
-           let Qm = this.raw(mm, "semicolon");
-           for (let am = 0; am < mm.nodes.length; am++) {
-             let Xm = mm.nodes[am],
-               Om = this.raw(Xm, "before");
-             Om && this.builder(Om), this.stringify(Xm, xm !== am || Qm)
-           }
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1142-L1145` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L523-L525) · [Before (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1142-L1145)

```diff
-         comment(mm) {
-           let xm = this.raw(mm, "left", "commentLeft"),
-             Qm = this.raw(mm, "right", "commentRight");
-           this.builder("/*" + xm + mm.text + Qm + "*/", mm)
+         set orthoRight(UU) {
+           this._orthoRight = UU;
+           for (const pU of this._rigCameras) pU.orthoRight = UU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1147-L1150` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L527-L528) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1147-L1150)

```diff
-         decl(mm, xm) {
-           let Qm = this.raw(mm, "between", "colon"),
-             am = mm.prop + Qm + this.rawValue(mm, "value");
-           mm.important && (am += mm.raws.important || " !important"), xm && (am += ";"), this.builder(am, mm)
+         get orthoRight() {
+           return this._orthoRight
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1152-L1153` → after: `L530-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L530-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L530-L532) · [Before (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1152-L1153)

```diff
-         document(mm) {
-           this.body(mm)
+         set orthoBottom(UU) {
+           this._orthoBottom = UU;
+           for (const pU of this._rigCameras) pU.orthoBottom = UU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1155-L1174` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L534-L535) · [Before (L1155-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1155-L1174)

```diff
-         raw(xm, Qm, am) {
-           let Xm;
-           if (am || (am = Qm), Qm && (Xm = xm.raws[Qm], "undefined" !== typeof Xm)) return Xm;
-           let Om = xm.parent;
-           if ("before" === am) {
-             if (!Om || "root" === Om.type && Om.first === xm) return "";
-             if (Om && "document" === Om.type) return ""
-           }
-           if (!Om) return mm[am];
-           let nm = xm.root();
-           if (nm.rawCache || (nm.rawCache = {}), "undefined" !== typeof nm.rawCache[am]) return nm.rawCache[am];
-           if ("before" === am || "after" === am) return this.beforeAfter(xm, am);
-           {
-             let mm = "raw" + ((gm = am)[0].toUpperCase() + gm.slice(1));
-             this[mm] ? Xm = this[mm](nm, xm) : nm.walk((mm => {
-               if (Xm = mm.raws[Qm], "undefined" !== typeof Xm) return !1
- ... (4 more removed lines; see GitHub link above)
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1176-L1180` → after: `L537-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L537-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L537-L539) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1176-L1180)

```diff
-         rawBeforeClose(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return xm = mm.raws.after, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
-           })), xm && (xm = xm.replace(/\S/g, "")), xm
+         set orthoTop(UU) {
+           this._orthoTop = UU;
+           for (const pU of this._rigCameras) pU.orthoTop = UU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1182-L1186` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L541-L542) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1182-L1186)

```diff
-         rawBeforeComment(mm, xm) {
-           let Qm;
-           return mm.walkComments((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeDecl") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
+         get orthoTop() {
+           return this._orthoTop
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1188-L1192` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L544-L546) · [Before (L1188-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1188-L1192)

```diff
-         rawBeforeDecl(mm, xm) {
-           let Qm;
-           return mm.walkDecls((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeRule") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
+         setFocalLength(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(pU / (2 * UU))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1194-L1198` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L548-L549) · [Before (L1194-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1194-L1198)

```diff
-         rawBeforeOpen(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if ("decl" !== mm.type && (xm = mm.raws.between, "undefined" !== typeof xm)) return !1
-           })), xm
+         get inertia() {
+           return this._baseInertia
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1200-L1204` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L551-L552) · [Before (L1200-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1200-L1204)

```diff
-         rawBeforeRule(mm) {
-           let xm;
-           return mm.walk((Qm => {
-             if (Qm.nodes && (Qm.parent !== mm || mm.first !== Qm) && "undefined" !== typeof Qm.raws.before) return xm = Qm.raws.before, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
-           })), xm && (xm = xm.replace(/\S/g, "")), xm
+         set inertia(UU) {
+           this._baseInertia = UU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1206-L1210` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L554-L556) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1206-L1210)

```diff
-         rawColon(mm) {
-           let xm;
-           return mm.walkDecls((mm => {
-             if ("undefined" !== typeof mm.raws.between) return xm = mm.raws.between.replace(/[^\s:]/g, ""), !1
-           })), xm
+         set mode(UU) {
+           this._mode = UU;
+           for (const pU of this._rigCameras) pU.mode = UU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1212-L1216` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L558-L559) · [Before (L1212-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1212-L1216)

```diff
-         rawEmptyBody(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if (mm.nodes && 0 === mm.nodes.length && (xm = mm.raws.after, "undefined" !== typeof xm)) return !1
-           })), xm
+         get mode() {
+           return this._mode
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1218-L1227` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L561-L562) · [Before (L1218-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1218-L1227)

```diff
-         rawIndent(mm) {
-           if (mm.raws.indent) return mm.raws.indent;
-           let xm;
-           return mm.walk((Qm => {
-             let am = Qm.parent;
-             if (am && am !== mm && am.parent && am.parent === mm && "undefined" !== typeof Qm.raws.before) {
-               let mm = Qm.raws.before.split("\n");
-               return xm = mm[mm.length - 1], xm = xm.replace(/\S/g, ""), !1
-             }
-           })), xm
+         get hasMoved() {
+           return this._hasMoved
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1229-L1233` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L564-L566) · [Before (L1229-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1229-L1233)

```diff
-         rawSemicolon(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (xm = mm.raws.semicolon, "undefined" !== typeof xm)) return !1
-           })), xm
+         constructor(pU, aU, cU) {
+           let sU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, nU.b)(), super(pU, cU, !1), this.inputs = (0, EU.j)(this, BU), this._position = (0, EU.j)(this, uU, HU.t.Zero()), this._upVector = ((0, EU.j)(this, YU), (0, EU.j)(this, NU, HU.t.Up())), this.oblique = ((0, EU.j)(this, LU), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1235-L1238` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L568-L569) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1235-L1238)

```diff
-         rawValue(mm, xm) {
-           let Qm = mm[xm],
-             am = mm.raws[xm];
-           return am && am.value === Qm ? am.raw : Qm
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1240-L1241` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L571-L572) · [Before (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1240-L1241)

```diff
-         root(mm) {
-           this.body(mm), mm.raws.after && this.builder(mm.raws.after)
+         hasStateStored() {
+           return !!this._stateStored
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1243-L1244` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L574-L575) · [Before (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1243-L1244)

```diff
-         rule(mm) {
-           this.block(mm, this.rawValue(mm, "selector")), mm.raws.ownSemicolon && this.builder(mm.raws.ownSemicolon, mm, "end")
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1246-L1248` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L577-L578) · [Before (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1246-L1248)

```diff
-         stringify(mm, xm) {
-           if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
-           this[mm.type](mm, xm)
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1250-L1280` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L580-L581) · [Before (L1250-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1250-L1280)

```diff
-       }
-       return Zx = xm, xm.default = xm, Zx
-     }
- 
-     function SQ() {
-       if (Sx) return ox;
-       Sx = 1;
-       let mm = oQ();
- 
-       function xm(xm, Qm) {
-         new mm(Qm).stringify(xm)
-       }
-       return ox = xm, xm.default = xm, ox
-     }
- 
-     function TQ() {
- ... (15 more removed lines; see GitHub link above)
+         getClassName() {
+           return "uM"
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1282-L1298` → after: `L583-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L583-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L583-L586) · [Before (L1282-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1282-L1298)

```diff
-         return Qm
-       }
-       class nm {
-         constructor() {
-           let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[mm] = !1, this[xm] = !0;
-           for (let mm in Qm)
-             if ("nodes" === mm) {
-               this.nodes = [];
-               for (let xm of Qm[mm]) "function" === typeof xm.clone ? this.append(xm.clone()) : this.append(xm)
-             } else this[mm] = Qm[mm]
-         }
-         addToError(mm) {
-           if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
-             let xm = this.source;
-             mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${xm.input.from}:${xm.start.line}:${xm.start.column}$&`)
- ... (1 more removed lines; see GitHub link above)
+         toString(UU) {
+           let pU = "Name: " + this.name;
+           if (pU += ", type: " + this.getClassName(), this.animations)
+             for (let aU = 0; aU < this.animations.length; aU++) pU += ", animation[0]: " + this.animations[aU].toString(UU);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1301-L1302` → after: `L589-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L589-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L589-L591) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1301-L1302)

```diff
-         after(mm) {
-           return this.parent.insertAfter(this, mm), this
+         applyVerticalCorrection() {
+           const UU = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -UU.x : UU.x
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1304-L1307` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L593-L594) · [Before (L1304-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1304-L1307)

```diff
-         assign() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let xm in mm) this[xm] = mm[xm];
-           return this
+         get globalPosition() {
+           return this._globalPosition
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1309-L1310` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L596-L597) · [Before (L1309-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1309-L1310)

```diff
-         before(mm) {
-           return this.parent.insertBefore(this, mm), this
+         getActiveMeshes() {
+           return this._activeMeshes
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1312-L1313` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L599-L600) · [Before (L1312-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1312-L1313)

```diff
-         cleanRaws(mm) {
-           delete this.raws.before, delete this.raws.after, mm || delete this.raws.between
+         isActiveMesh(UU) {
+           return -1 !== this._activeMeshes.indexOf(UU)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1315-L1319` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L602-L607) · [Before (L1315-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1315-L1319)

```diff
-         clone() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             xm = Om(this);
-           for (let Qm in mm) xm[Qm] = mm[Qm];
-           return xm
+         isReady() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (UU)
+             for (const pU of this._postProcesses)
+               if (pU && !pU.isReady()) return !1;
+           return super.isReady(UU)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1321-L1346` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L609-L610) · [Before (L1321-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1321-L1346)

```diff
-         cloneAfter() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             xm = this.clone(mm);
-           return this.parent.insertAfter(this, xm), xm
-         }
-         cloneBefore() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             xm = this.clone(mm);
-           return this.parent.insertBefore(this, xm), xm
-         }
-         error(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: Qm,
-               start: am
- ... (10 more removed lines; see GitHub link above)
+         _initCache() {
+           super._initCache(), this._cache.position = new HU.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new HU.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1348-L1352` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L612-L613) · [Before (L1348-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1348-L1352)

```diff
-         getProxyProcessor() {
-           return {
-             get: (mm, xm) => "proxyOf" === xm ? mm : "root" === xm ? () => mm.root().toProxy() : mm[xm],
-             set: (mm, xm, Qm) => (mm[xm] === Qm || (mm[xm] = Qm, "prop" !== xm && "value" !== xm && "name" !== xm && "params" !== xm && "important" !== xm && "text" !== xm || mm.markDirty()), !0)
-           }
+         _updateCache(UU) {
+           UU || super._updateCache(), this._cache.position.qUU(this.position), this._cache.upVector.qUU(this.upVector)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1354-L1359` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L615-L616) · [Before (L1354-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1354-L1359)

```diff
-         markDirty() {
-           if (this[mm]) {
-             this[mm] = !1;
-             let xm = this;
-             for (; xm = xm.parent;) xm[mm] = !1
-           }
+         _isSynchronized() {
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1361-L1364` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L618-L619) · [Before (L1361-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let mm = this.parent.index(this);
-           return this.parent.nodes[mm + 1]
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1366-L1372` → after: `L621-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L621-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L621-L626) · [Before (L1366-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1366-L1372)

```diff
-         positionBy(mm, xm) {
-           let Qm = this.source.start;
-           if (mm.index) Qm = this.positionInside(mm.index, xm);
-           else if (mm.word) {
-             let am = (xm = this.toString()).indexOf(mm.word); - 1 !== am && (Qm = this.positionInside(am, xm))
-           }
-           return Qm
+         _isSynchronizedProjectionMatrix() {
+           const pU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let aU = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === pU;
+           if (!aU) return !1;
+           const EU = this.KV();
+           return this.mode === UU.PERSPECTIVE_CAMERA ? aU = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === EU.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (aU = this._cache.orthoLeft == … [truncated]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1374-L1382` → after: `L628-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L628-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L628-L631) · [Before (L1374-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1374-L1382)

```diff
-         positionInside(mm, xm) {
-           let Qm = xm || this.toString(),
-             am = this.source.start.column,
-             Xm = this.source.start.line;
-           for (let Om = 0; Om < mm; Om++) "\n" === Qm[Om] ? (am = 1, Xm += 1) : am += 1;
-           return {
-             column: am,
-             line: Xm
-           }
+         attachControl(UU, pU) {}
+         detachControl(UU) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== UU.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1384-L1387` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L633-L634) · [Before (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1384-L1387)

```diff
-         prev() {
-           if (!this.parent) return;
-           let mm = this.parent.index(this);
-           return this.parent.nodes[mm - 1]
+         _checkInputs() {
+           this.onAfterCheckInputsObservable.notifyObservers(this)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1389-L1417` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L636-L637) · [Before (L1389-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1389-L1417)

```diff
-         rangeBy(mm) {
-           let xm = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             Qm = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: xm.column + 1,
-               line: xm.line
-             };
-           if (mm.word) {
-             let am = this.toString(),
-               Xm = am.indexOf(mm.word); - 1 !== Xm && (xm = this.positionInside(Xm, am), Qm = this.positionInside(Xm + mm.word.length, am))
-           } else mm.start ? xm = {
- ... (13 more removed lines; see GitHub link above)
+         get rigCameras() {
+           return this._rigCameras
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1419-L1420` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L639-L640) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1419-L1420)

```diff
-         raw(mm, xm) {
-           return (new am).raw(this, mm, xm)
+         get rigPostProcess() {
+           return this._rigPostProcess
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1422-L1423` → after: `L642-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L642-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L642-L645) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         _getFirstPostProcess() {
+           for (let UU = 0; UU < this._postProcesses.length; UU++)
+             if (null !== this._postProcesses[UU]) return this._postProcesses[UU];
+           return null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1425-L1431` → after: `L647-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L647-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L647-L655) · [Before (L1425-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1425-L1431)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let am = this,
-               Xm = !1;
-             for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
-             for (let mm of xm) mm === this ? Xm = !0 : Xm ? (this.parent.insertAfter(am, mm), am = mm) : this.parent.insertBefore(am, mm);
-             Xm || this.remove()
+         _cascadePostProcessesToRigCams() {
+           const UU = this._getFirstPostProcess();
+           UU && UU.markTextureDirty();
+           for (let pU = 0, aU = this._rigCameras.length; pU < aU; pU++) {
+             const UU = this._rigCameras[pU],
+               aU = UU._rigPostProcess;
+             if (aU) {
+               "pass" === aU.getEffectName() && (UU.isIntermediate = 0 === this._postProcesses.length), UU._postProcesses = this._postProcesses.slice(0).concat(aU), aU.markTextureDirty()
+             } else UU._postProcesses = this._postProcesses.slice(0)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1435-L1438` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L658-L660) · [Before (L1435-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1435-L1438)

```diff
-         root() {
-           let mm = this;
-           for (; mm.parent && "document" !== mm.parent.type;) mm = mm.parent;
-           return mm
+         attachPostProcess(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !UU.isReusable() && this._postProcesses.indexOf(UU) > -1 ? (hU.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == pU || pU < 0 ? this._postProcesses.push(UU) : null === this._postProcesses[pU] ? this._postProcesses[pU] = UU : … [truncated]
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1440-L1463` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L662-L663) · [Before (L1440-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1440-L1463)

```diff
-         toJSON(mm, xm) {
-           let Qm = {},
-             am = null == xm;
-           xm = xm || new Map;
-           let Xm = 0;
-           for (let Om in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, Om)) continue;
-             if ("parent" === Om || "proxyCache" === Om) continue;
-             let mm = this[Om];
-             if (Array.isArray(mm)) Qm[Om] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, xm) : mm));
-             else if ("object" === typeof mm && mm.toJSON) Qm[Om] = mm.toJSON(null, xm);
-             else if ("source" === Om) {
-               let am = xm.get(mm.input);
-               null == am && (am = Xm, xm.set(mm.input, Xm), Xm++), Qm[Om] = {
-                 end: mm.end,
-                 inputId: am,
- ... (8 more removed lines; see GitHub link above)
+         detachPostProcess(UU) {
+           const pU = this._postProcesses.indexOf(UU); - 1 !== pU && (this._postProcesses[pU] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1465-L1471` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L665-L666) · [Before (L1465-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1465-L1471)

```diff
-         toString() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm;
-           mm.stringify && (mm = mm.stringify);
-           let xm = "";
-           return mm(this, (mm => {
-             xm += mm
-           })), xm
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1473-L1478` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L668-L669) · [Before (L1473-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1473-L1478)

```diff
-         warn(mm, xm, Qm) {
-           let am = {
-             node: this
-           };
-           for (let Xm in Qm) am[Xm] = Qm[Xm];
-           return mm.warn(xm, am)
+         _getViewMatrix() {
+           return HU.e.Identity()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1480-L1481` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L671-L672) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1480-L1481)

```diff
-         get proxyOf() {
-           return this
+         getViewMatrix(UU) {
+           return !UU && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.CpU().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1483-L1496` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L674-L675) · [Before (L1483-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1483-L1496)

```diff
-       }
-       return Tx = nm, nm.default = nm, Tx
-     }
- 
-     function rQ() {
-       if (sx) return dx;
-       sx = 1;
-       let mm = TQ();
-       class xm extends mm {
-         constructor(mm) {
-           mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
-             ...mm,
-             value: String(mm.value)
-           }), super(mm), this.type = "decl"
+         freezeProjectionMatrix(UU) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== UU && (this._projectionMatrix = UU)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1498-L1499` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L677-L678) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1501-L1521` → after: `L680-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L680-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L680-L693) · [Before (L1501-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1501-L1521)

```diff
-       }
-       return dx = xm, xm.default = xm, dx
-     }
- 
-     function dQ() {
-       if (fx) return Gx;
-       fx = 1;
-       return Gx = {
-         nanoid: function() {
-           let mm = "",
-             xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; xm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return mm
-         },
-         customAlphabet: function(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (5 more removed lines; see GitHub link above)
+         getProjectionMatrix(pU) {
+           if (this._doNotComputeProjectionMatrix || !pU && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const aU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = aU, this._refreshFrustumPlanes = !0;
+           const EU = this.KV(),
+             cU = this.CpU(),
+             XU = EU.useReverseDepthBuffer;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) {
+             let pU;
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = EU.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), pU = cU.useRightHandedSystem ? HU.e.PerspectiveFovRHToRef … [truncated]
+           } else {
+             const UU = EU.getRenderWidth() / 2,
+               pU = EU.getRenderHeight() / 2;
+             cU.useRightHandedSystem ? this.oblique ? HU.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -UU, this.orthoRight ?? UU, this.orthoBottom ?? -pU, this.orthoTop ?? pU, XU ? aU : this.minZ, XU ? this.minZ : aU, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1524-L1559` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L697-L698) · [Before (L1524-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1524-L1559)

```diff
-       }, Gx
-     }
- 
-     function sQ() {
-       if (Ux) return hx;
-       Ux = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = ux, {
-         existsSync: Qm,
-         readFileSync: am
-       } = ux, {
-         dirname: Xm,
-         join: Om
-       } = ux;
- ... (20 more removed lines; see GitHub link above)
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1561-L1569` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L700-L701) · [Before (L1561-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1561-L1569)

```diff
-         isMap(mm) {
-           return "object" === typeof mm && ("string" === typeof mm.mappings || "string" === typeof mm._mappings || Array.isArray(mm.sections))
-         }
-         loadAnnotation(mm) {
-           let xm = mm.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!xm) return;
-           let Qm = mm.lastIndexOf(xm.pop()),
-             am = mm.indexOf("*/", Qm);
-           Qm > -1 && am > -1 && (this.annotation = this.getAnnotationURL(mm.substring(Qm, am)))
+         _computeObliqueDistance(UU) {
+           return (this.radius || (this.target ? HU.t.Distance(this.position, this.target) : this.position.length())) + UU
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1571-L1572` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L703-L704) · [Before (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1571-L1572)

```diff
-         loadFile(mm) {
-           if (this.root = Xm(mm), Qm(mm)) return this.mapFile = mm, am(mm, "utf-8").toString().trim()
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? AU.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = AU.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1574-L1596` → after: `L706-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L706-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L706-L711) · [Before (L1574-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1574-L1596)

```diff
-         loadMap(Qm, am) {
-           if (!1 === am) return !1;
-           if (am) {
-             if ("string" === typeof am) return am;
-             if ("function" !== typeof am) {
-               if (am instanceof mm) return xm.fromSourceMap(am).toString();
-               if (am instanceof xm) return am.toString();
-               if (this.isMap(am)) return JSON.stringify(am);
-               throw new Error("Unsupported previous source map format: " + am.toString())
-             } {
-               let mm = am(Qm);
-               if (mm) {
-                 let xm = this.loadFile(mm);
-                 if (!xm) throw new Error("Unable to load previous source map: " + mm.toString());
-                 return xm
-               }
- ... (7 more removed lines; see GitHub link above)
+         isInFrustum(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), pU && this.rigCameras.length > 0) {
+             let pU = !1;
+             for (const aU of this.rigCameras) aU._updateFrustumPlanes(), pU = pU || UU.isInFrustum(aU._frustumPlanes);
+             return pU
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1599-L1600` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L715-L716) · [Before (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1599-L1600)

```diff
-         startWith(mm, xm) {
-           return !!mm && mm.substr(0, xm.length) === xm
+         isCompletelyInFrustum(UU) {
+           return this._updateFrustumPlanes(), UU.isCompletelyInFrustum(this._frustumPlanes)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1602-L1603` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L718-L719) · [Before (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1602-L1603)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         getForwardRay() {
+           throw (0, DU.g)("Ray")
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1605-L1636` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L721-L722) · [Before (L1605-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1605-L1636)

```diff
-       }
-       return hx = nm, nm.default = nm, hx
-     }
- 
-     function GQ() {
-       if (wx) return Nx;
-       wx = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = ux, {
-         fileURLToPath: Qm,
-         pathToFileURL: am
-       } = ux, {
-         isAbsolute: Xm,
-         resolve: Om
- ... (16 more removed lines; see GitHub link above)
+         getForwardRayToRef(UU) {
+           throw (0, DU.g)("Ray")
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1638-L1684` → after: `L724-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L724-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L724-L728) · [Before (L1638-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1638-L1684)

```diff
-         error(mm, xm, Qm) {
-           let Xm, Om, nm, gm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (xm && "object" === typeof xm) {
-             let mm = xm,
-               am = Qm;
-             if ("number" === typeof mm.offset) {
-               let am = this.fromOffset(mm.offset);
-               xm = am.line, Qm = am.col
-             } else xm = mm.line, Qm = mm.column;
-             if ("number" === typeof am.offset) {
-               let mm = this.fromOffset(am.offset);
-               Om = mm.line, nm = mm.col
-             } else Om = am.line, nm = am.column
-           } else if (!Qm) {
-             let mm = this.fromOffset(xm);
-             xm = mm.line, Qm = mm.col
- ... (31 more removed lines; see GitHub link above)
+         dispose(pU) {
+           let aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.CpU().stopAnimation(this), this.CpU().removeCame … [truncated]
+             const UU = this._rigCameras.pop();
+             UU && UU.dispose()
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1686-L1699` → after: `L730-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L730-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L730-L732) · [Before (L1686-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1686-L1699)

```diff
-           xm = Qm[Qm.length - 1];
-           let am = 0;
-           if (mm >= xm) am = Qm.length - 1;
-           else {
-             let xm, Xm = Qm.length - 2;
-             for (; am < Xm;)
-               if (xm = am + (Xm - am >> 1), mm < Qm[xm]) Xm = xm - 1;
-               else {
-                 if (!(mm >= Qm[xm + 1])) {
-                   am = xm;
-                   break
-                 }
-                 am = xm + 1
-               }
+           if (this._parentContainer) {
+             const UU = this._parentContainer.cameras.indexOf(this);
+             UU > -1 && this._parentContainer.cameras.splice(UU, 1), this._parentContainer = null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1701-L1703` → after: `L734-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L734-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L734-L741) · [Before (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1701-L1703)

```diff
-           return {
-             col: mm - Qm[am] + 1,
-             line: am + 1
+           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
+           else if (this.cameraRigMode !== UU.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+           else {
+             let UU = this._postProcesses.length;
+             for (; --UU >= 0;) {
+               const pU = this._postProcesses[UU];
+               pU && pU.dispose(this)
+             }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1706-L1707` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L747-L748) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1706-L1707)

```diff
-         mapResolve(mm) {
-           return /^\w+:\/\//.test(mm) ? mm : Om(this.map.consumer().sourceRoot || this.map.root || ".", mm)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1709-L1733` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L750-L751) · [Before (L1709-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1709-L1733)

```diff
-         origin(mm, xm, Om, nm) {
-           if (!this.map) return !1;
-           let gm, Ym, cm = this.map.consumer(),
-             Km = cm.originalPositionFor({
-               column: xm,
-               line: mm
-             });
-           if (!Km.source) return !1;
-           "number" === typeof Om && (gm = cm.originalPositionFor({
-             column: nm,
-             line: Om
-           })), Ym = Xm(Km.source) ? am(Km.source) : new URL(Km.source, this.map.consumer().sourceRoot || am(this.map.mapFile));
-           let ym = {
-             column: Km.column,
-             endColumn: gm && gm.column,
-             endLine: gm && gm.line,
- ... (9 more removed lines; see GitHub link above)
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1735-L1740` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L753-L754) · [Before (L1735-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1735-L1740)

```diff
-         toJSON() {
-           let mm = {};
-           for (let xm of ["hasBOM", "css", "file", "id"]) null != this[xm] && (mm[xm] = this[xm]);
-           return this.map && (mm.map = {
-             ...this.map
-           }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1742-L1743` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L756-L757) · [Before (L1742-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1742-L1743)

```diff
-         get from() {
-           return this.file || this.id
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1745-L1765` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L759-L760) · [Before (L1745-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1745-L1765)

```diff
-       }
-       return Nx = Fm, Fm.default = Fm, gm && gm.registerInput && gm.registerInput(Fm), Nx
-     }
- 
-     function fQ() {
-       if (Ex) return Ix;
-       Ex = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = ux, {
-         dirname: Qm,
-         relative: am,
-         resolve: Xm,
-         sep: Om
-       } = ux, {
- ... (5 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1767-L1771` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L762-L763) · [Before (L1767-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1767-L1771)

```diff
-         addAnnotation() {
-           let mm;
-           mm = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this. … [truncated]
-           let xm = "\n";
-           this.css.includes("\r\n") && (xm = "\r\n"), this.css += xm + "/*# sourceMappingURL=" + mm + " */"
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1773-L1777` → after: `L765-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L765-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L765-L777) · [Before (L1773-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1773-L1777)

```diff
-         applyPrevMaps() {
-           for (let xm of this.previous()) {
-             let am, Xm = this.toUrl(this.path(xm.file)),
-               Om = xm.root || Qm(xm.file);
-             !1 === this.mapOpts.sourcesContent ? (am = new mm(xm.text), am.sourcesContent && (am.sourcesContent = null)) : am = xm.consumer(), this.map.applySourceMap(am, Xm, this.toUrl(this.path(Om)))
+         setCameraRigMode(pU, aU) {
+           if (this.cameraRigMode !== pU) {
+             for (; this._rigCameras.length > 0;) {
+               const UU = this._rigCameras.pop();
+               UU && UU.dispose()
+             }
+             if (this.cameraRigMode = pU, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = aU.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== UU.RI … [truncated]
+               const UU = this.createRigCamera(this.name + "_L", 0);
+               UU && (UU._isLeftCamera = !0);
+               const pU = this.createRigCamera(this.name + "_R", 1);
+               pU && (pU._isRightCamera = !0), UU && pU && (this._rigCameras.push(UU), this._rigCameras.push(pU))
+             }
+             this._setRigMode(aU), this._cascadePostProcessesToRigCams(), this.update()
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1780-L1794` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L780-L782) · [Before (L1780-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1780-L1794)

```diff
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let mm;
-               for (let xm = this.root.nodes.length - 1; xm >= 0; xm--) mm = this.root.nodes[xm], "comment" === mm.type && 0 === mm.text.indexOf("# sourceMappingURL=") && this.root.removeChild(xm)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), cm && Ym && this.isMap()) return this.generateMap();
-           {
-             let mm = "";
-             return this.stringify(this.root, (xm => {
-               mm += xm
-             })), [mm]
-           }
+         _setRigMode(UU) {}
+         _getVRProjectionMatrix() {
+           return HU.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.KV().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1796-L1817` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L784-L785) · [Before (L1796-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1796-L1817)

```diff
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let mm = this.previous()[0].consumer();
-             mm.file = this.outputFile(), this.map = xm.fromSourceMap(mm, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new xm({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
-             original: {
- ... (6 more removed lines; see GitHub link above)
+         setCameraRigParameter(UU, pU) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[UU] = pU, "interaxialDistance" === UU && (this._cameraRigParams.stereoHalfAngle = pU / .0637 * (Math.PI / 180))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1819-L1845` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L787-L788) · [Before (L1819-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1819-L1845)

```diff
-         generateString() {
-           this.css = "", this.map = new xm({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           });
-           let mm, Qm, am = 1,
-             Xm = 1,
-             Om = "<no source>",
-             nm = {
-               generated: {
-                 column: 0,
-                 line: 0
-               },
-               original: {
-                 column: 0,
-                 line: 0
- ... (11 more removed lines; see GitHub link above)
+         createRigCamera(UU, pU) {
+           return null
```
