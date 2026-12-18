# Changed — Bundle Modifications Report (Part 069 / 133)

- **Updated at**: `2026-12-19T01:24 JST`
- **Part**: `69 / 133` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 068](part-068.md) · [Part 070 →](part-070.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (kq0h7.48001e13 → wnn0nb.b9159c50 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 44. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L690-L691` → after: `L958-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L958-L959) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L690-L691)

```diff
-       deleteThrottleMetadata(OO) {
-         delete this.throttleMetadata[OO]
+       setInstanceCreatedCallback(ee) {
+         return this.onInstanceCreated = ee, this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L730-L758` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L962-L965) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L730-L758)

```diff
-     async function jD(OO, DO, MO) {
-       let {
-         throttleEndTimeMillis: TO,
-         backoffCount: SO
-       } = DO, IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sD;
-       var uO;
-       const {
-         appId: kO,
-         measurementId: aO
-       } = OO;
-       try {
-         await
-         function(OO, DO) {
-           return new Promise(((MO, TO) => {
-             const SO = Math.max(DO - Date.now(), 0),
-               HO = setTimeout(MO, SO);
- ... (13 more removed lines; see GitHub link above)
+     const ye = "[DEFAULT]";
+     class Ye {
+       constructor(ee, Pe) {
+         this.name = ee, this.container = Pe, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L760-L771` → after: `L967-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L967-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L967-L1012) · [Before (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L760-L771)

```diff
-       try {
-         const DO = await async function(OO) {
-           var DO;
-           const {
-             appId: MO,
-             apiKey: TO
-           } = OO, SO = {
-             method: "GET",
-             headers: AD(TO)
-           }, HO = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", MO), IO = await fetch(HO, SO);
-           if (200 !== IO.status && 304 !== IO.status) {
-             let OO = "";
+       get(ee) {
+         const Pe = this.normalizeInstanceIdentifier(ee);
+         if (!this.instancesDeferred.has(Pe)) {
+           const ee = new Me.c;
+           if (this.instancesDeferred.set(Pe, ee), this.isInitialized(Pe) || this.shouldAutoInitialize()) try {
+             const Ne = this.getOrInitializeService({
+               instanceIdentifier: Pe
+             });
+             Ne && ee.resolve(Ne)
+           } catch (Ne) {}
+         }
+         return this.instancesDeferred.get(Pe).promise
+       }
+       getImmediate(ee) {
+         var Pe;
+         const Ne = this.normalizeInstanceIdentifier(null === ee || void 0 === ee ? void 0 : ee.identifier),
+ ... (30 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L773-L774` → after: `L1014-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1014-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1014-L1017) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L773-L774)

```diff
-               const MO = await IO.json();
-               (null === (DO = MO.error) || void 0 === DO ? void 0 : DO.message) && (OO = MO.error.message)
+               const ee = this.getOrInitializeService({
+                 instanceIdentifier: Me
+               });
+               Ne.resolve(ee)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L804-L807` → after: `L1022-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1022-L1024) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L804-L807)

```diff
-     }
-     class eD {
-       constructor() {
-         this.listeners = []
+       clearInstance() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
+         this.instancesDeferred.delete(ee), this.instancesOptions.delete(ee), this.instances.delete(ee)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L809-L810` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1026-L1028) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L809-L810)

```diff
-       addEventListener(OO) {
-         this.listeners.push(OO)
+       async delete() {
+         const ee = Array.from(this.instances.values());
+         await Promise.all([...ee.filter((ee => "INTERNAL" in ee)).map((ee => ee.INTERNAL.delete())), ...ee.filter((ee => "_delete" in ee)).map((ee => ee._delete()))])
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L812-L813` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1030-L1031) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((OO => OO()))
+       isComponentSet() {
+         return null != this.component
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L815-L840` → after: `L1033-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1033-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1033-L1053) · [Before (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L815-L840)

```diff
-     }
-     let yD, iD;
- 
-     function YD(OO) {
-       iD = OO
-     }
- 
-     function WD(OO) {
-       yD = OO
-     }
-     async function fD(OO, DO, MO, TO, SO, IO, uO) {
-       var kO;
-       const aO = RD(OO);
-       aO.then((DO => {
-         MO[DO.measurementId] = DO.appId, OO.options.measurementId && DO.measurementId !== OO.options.measurementId && XD.warn(`The measurement ID in the local Firebase config (${OO.options.measurementId}) does not match the measurement ID fetched from the server (${DO.measurement … [truncated]
-       })).catch((OO => XD.error(OO))), DO.push(aO);
- ... (10 more removed lines; see GitHub link above)
+       isInitialized() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
+         return this.instances.has(ee)
+       }
+       getOptions() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
+         return this.instancesOptions.get(ee) || {}
+       }
+       initialize() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         const {
+           options: Pe = {}
+         } = ee, Ne = this.normalizeInstanceIdentifier(ee.instanceIdentifier);
+         if (this.isInitialized(Ne)) throw Error(`${this.name}(${Ne}) has already been initialized`);
+         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
+         const Me = this.getOrInitializeService({
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L842-L851` → after: `L1055-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1055-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1055-L1094) · [Before (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L842-L851)

```diff
-         return !0
-       }().then((OO => OO ? TO.getId() : void 0)), [LO, gO] = await Promise.all([aO, QO]);
-       (function(OO) {
-         const DO = window.document.getElementsByTagName("script");
-         for (const MO of Object.values(DO))
-           if (MO.src && MO.src.includes(xD) && MO.src.includes(OO)) return MO;
-         return null
-       })(IO) || KD(IO, LO.measurementId), iD && (SO("consent", "default", iD), YD(void 0)), SO("js", new Date);
-       const zO = null !== (kO = null === uO || void 0 === uO ? void 0 : uO.config) && void 0 !== kO ? kO : {};
-       return zO.origin = "firebase", zO.update = !0, null != gO && (zO.firebase_id = gO), SO("config", LO.measurementId, zO), yD && (SO("set", yD), WD(void 0)), LO.measurementId
+         return Me
+       }
+       QR(ee, Pe) {
+         var Ne;
+         const Me = this.normalizeInstanceIdentifier(Pe),
+           qe = null !== (Ne = this.onInitCallbacks.get(Me)) && void 0 !== Ne ? Ne : new Set;
+         qe.add(ee), this.onInitCallbacks.set(Me, qe);
+         const ye = this.instances.get(Me);
+         return ye && ee(ye, Me), () => {
+           qe.delete(ee)
+         }
+       }
+       invokeOnInitCallbacks(ee, Pe) {
+         const Ne = this.onInitCallbacks.get(Pe);
+         if (Ne)
+           for (const qe of Ne) try {
+ ... (24 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L855` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1098) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L855)

```diff
-         this.app = OO
+         this.name = ee, this.providers = new Map
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L857-L858` → after: `L1100-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1100-L1103) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L857-L858)

```diff
-       _delete() {
-         return delete lD[this.app.options.appId], Promise.resolve()
+       J3(ee) {
+         const Pe = this.getProvider(ee.name);
+         if (Pe.isComponentSet()) throw new Error(`Component ${ee.name} has already been registered with ${this.name}`);
+         Pe.setComponent(ee)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L860-L911` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1105-L1106) · [Before (L860-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L860-L911)

```diff
-     }
-     let lD = {},
-       dD = [];
-     const qD = {};
-     let hD, rD, cD = "dataLayer",
-       JD = "gtag",
-       BD = !1;
- 
-     function mD(OO) {
-       if (BD) throw wD.create("already-initialized");
-       OO.dataLayerName && (cD = OO.dataLayerName), OO.gtagName && (JD = OO.gtagName)
-     }
- 
-     function FD(OO, DO, MO) {
-       ! function() {
-         const OO = [];
- ... (36 more removed lines; see GitHub link above)
+       addOrOverwriteComponent(ee) {
+         this.getProvider(ee.name).isComponentSet() && this.providers.delete(ee.name), this.J3(ee)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L913-L943` → after: `L1108-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1108-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1108-L1114) · [Before (L913-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L913-L943)

```diff
-       lD[TO] = fD(OO, dD, qD, DO, hD, cD, MO);
-       return new ND(OO)
-     }
- 
-     function tD() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.I)();
-       OO = (0, HO.G)(OO);
-       const DO = (0, TO.v)(OO, PD);
-       return DO.isInitialized() ? DO.getImmediate() : oD(OO)
-     }
- 
-     function oD(OO) {
-       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const MO = (0, TO.v)(OO, PD);
-       if (MO.isInitialized()) {
-         const OO = MO.getImmediate();
- ... (15 more removed lines; see GitHub link above)
+       getProvider(ee) {
+         if (this.providers.has(ee)) return this.providers.get(ee);
+         const Pe = new Ye(ee, this);
+         return this.providers.set(ee, Pe), Pe
+       }
+       getProviders() {
+         return Array.from(this.providers.values())
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L946-L999` → after: `L1117-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1117-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1117-L1200) · [Before (L946-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L946-L999)

```diff
- 
-     function VD(OO, DO, MO) {
-       OO = (0, HO.G)(OO), async function(OO, DO, MO, TO) {
-         if (TO && TO.global) return OO("set", {
-           screen_name: MO
-         }), Promise.resolve();
-         OO("config", await DO, {
-           update: !0,
-           screen_name: MO
-         })
-       }(rD, lD[OO.app.options.appId], DO, MO).catch((OO => XD.error(OO)))
-     }
-     async function bD(OO) {
-       return OO = (0, HO.G)(OO), async function(OO, DO) {
-         const MO = await DO;
-         return new Promise(((DO, TO) => {
- ... (38 more removed lines; see GitHub link above)
+   },
+   43641: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => qe,
+       g: () => se,
+       h: () => Qe,
+       i: () => xe
+     });
+     const Me = [];
+     var qe;
+     ! function(ee) {
+       ee[ee.DEBUG = 0] = "DEBUG", ee[ee.VERBOSE = 1] = "VERBOSE", ee[ee.INFO = 2] = "INFO", ee[ee.WARN = 3] = "WARN", ee[ee.ERROR = 4] = "ERROR", ee[ee.SILENT = 5] = "SILENT"
+     }(qe || (qe = {}));
+     const ye = {
+         debug: qe.DEBUG,
+         verbose: qe.VERBOSE,
+ ... (68 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1003-L1015` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1204-L1206) · [Before (L1003-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L1003-L1015)

```diff
-       rD ? rD("set", OO) : WD(OO)
-     }
- 
-     function MM(OO, DO, MO, TO) {
-       OO = (0, HO.G)(OO), async function(OO, DO, MO, TO, SO) {
-         if (SO && SO.global) OO("event", MO, TO);
-         else {
-           const SO = await DO;
-           OO("event", MO, Object.assign(Object.assign({}, TO), {
-             send_to: SO
-           }))
-         }
-       }(rD, lD[OO.app.options.appId], DO, MO, TO).catch((OO => XD.error(OO)))
+       Me.forEach((Pe => {
+         Pe.setLogLevel(ee)
+       }))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1018-L1032` → after: `L1209-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1209-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1209-L1230) · [Before (L1018-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L1018-L1032)

```diff
-     function TM(OO) {
-       rD ? rD("consent", "update", OO) : YD(OO)
-     }
-     const SM = "@firebase/analytics",
-       HM = "0.10.0";
-     (0, TO.z)(new IO.f(PD, ((OO, DO) => {
-       let {
-         options: MO
-       } = DO;
-       return FD(OO.getProvider("app").getImmediate(), OO.getProvider("installations-internal").getImmediate(), MO)
-     }), "PUBLIC")), (0, TO.z)(new IO.f("analytics-internal", (function(OO) {
-       try {
-         const DO = OO.getProvider(PD).getImmediate();
-         return {
-           logEvent: (OO, MO, TO) => MM(DO, OO, MO, TO)
+     function xe(ee, Pe) {
+       for (const Ne of Me) {
+         let Me = null;
+         Pe && Pe.level && (Me = ye[Pe.level]), Ne.userLogHandler = null === ee ? null : function(Pe, Ne) {
+           for (var ye = arguments.length, Ye = new Array(ye > 2 ? ye - 2 : 0), te = 2; te < ye; te++) Ye[te - 2] = arguments[te];
+           const le = Ye.map((ee => {
+             if (null == ee) return null;
+             if ("string" === typeof ee) return ee;
+             if ("number" === typeof ee || "boolean" === typeof ee) return ee.toString();
+             if (ee instanceof Error) return ee.message;
+             try {
+               return JSON.stringify(ee)
+             } catch (Pe) {
+               return null
+             }
+           })).filter((ee => ee)).join(" ");
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1039` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/347.js#L1233) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/347.js#L1039)

```diff
-     }), "PRIVATE")), (0, TO.O)(SM, HM), (0, TO.O)(SM, HM, "esm2017")
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L1)

```diff
- /*! For license information please see kq0h7.348.1fd23255.chunk.js.LICENSE.txt */
+ /*! For license information please see wnn0nb.348.ebfb2bb7.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L5-L3074` → after: `L5-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L5-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L5-L229) · [Before (L5-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L5-L3074)

```diff
-     43759: (OO, DO, MO) => {
-         MO.r(DO), MO.d(DO, {
-           ActionCodeOperation: () => gO,
-           ActionCodeURL: () => bD,
-           AuthCredential: () => qD,
-           AuthErrorCodes: () => XO,
-           EmailAuthCredential: () => FD,
-           EmailAuthProvider: () => nD,
-           FacebookAuthProvider: () => TM,
-           FactorId: () => kO,
-           GithubAuthProvider: () => HM,
-           GoogleAuthProvider: () => SM,
-           OAuthCredential: () => oD,
-           OAuthProvider: () => MM,
-           OperationType: () => LO,
-           PhoneAuthCredential: () => VD,
- ... (3054 more removed lines; see GitHub link above)
+   43646: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       getAnalytics: () => fP,
+       getGoogleAnalyticsClientId: () => cP,
+       initializeAnalytics: () => IP,
+       isSupported: () => iP,
+       logEvent: () => NN,
+       setAnalyticsCollectionEnabled: () => eN,
+       setConsent: () => MN,
+       setCurrentScreen: () => OP,
+       setDefaultEventParameters: () => PN,
+       setUserId: () => aP,
+       setUserProperties: () => bP,
+       settings: () => BP
+     });
+     var Me = Ne(43619),
+ ... (209 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3076-L3228` → after: `L231-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L231-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L231-L301) · [Before (L3076-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3076-L3228)

```diff
-           return new iT(TO).toPromise()
-         }
- 
-         function NT(OO, DO) {
-           const MO = YT(OO, !0).delete(DO);
-           return new iT(MO).toPromise()
-         }
-         class lT {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await WT()), this.db
-           }
-           async _withRetries(OO) {
-             let DO = 0;
- ... (137 more removed lines; see GitHub link above)
+           ie()
+         }(Ne, Pe)
+     }
+ 
+     function Ce(ee, Pe) {
+       const Ne = re.get(ee);
+       if (Ne)
+         for (const Me of Ne) Me(Pe)
+     }
+     let fe = null;
+ 
+     function Ie() {
+       return !fe && "BroadcastChannel" in self && (fe = new BroadcastChannel("[Firebase] FID Change"), fe.onmessage = ee => {
+         Ce(ee.data.key, ee.data.fid)
+       }), fe
+     }
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3230-L3375` → after: `L303-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L303-L311) · [Before (L3230-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3230-L3375)

```diff
-             const TO = "string" === typeof OO ? document.getElementById(OO) : OO;
-             AO(TO, "argument-error", {
-               appName: DO
-             }), this.container = TO, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
-           }
-           getResponse() {
-             return this.checkIfDeleted(), this.responseToken
-           }
-           delete() {
-             this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
-           }
-           execute() {
-             this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
-               this.responseToken = function(OO) {
-                 const DO = [],
-                   MO = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
- ... (130 more removed lines; see GitHub link above)
+             return yP(Pe)
+           }(Ne),
+           qe = function(ee, Pe) {
+             if (0 === Pe.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: Pe,
+                   registrationPromise: Promise.reject(Je.create("app-offline"))
+                 }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3377-L3458` → after: `L313-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L313-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L313-L364) · [Before (L3377-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3377-L3458)

```diff
-               this.widgetId = this.getAssertedRecaptcha().render(OO, this.parameters)
-             }
-             return this.widgetId
-           }
-           async init() {
-             AO(yO() && !RT(), this.auth, "internal-error"), await
-             function() {
-               let OO = null;
-               return new Promise((DO => {
-                 "complete" !== document.readyState ? (OO = () => DO(), window.addEventListener("load", OO)) : DO()
-               })).catch((DO => {
-                 throw OO && window.removeEventListener("load", OO), DO
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const OO = await async function(OO) {
-               return (await qO(OO, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
- ... (66 more removed lines; see GitHub link above)
+               const Ne = {
+                   fid: Pe.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 Me = async function(ee, Pe) {
+                   try {
+                     const Ne = await async function(ee, Pe) {
+                       let {
+                         appConfig: Ne,
+                         heartbeatServiceProvider: Me
+                       } = ee, {
+                         fid: qe
+                       } = Pe;
+                       const ye = pe(Ne),
+                         Ye = Ue(Ne),
+ ... (36 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3460-L3461` → after: `L366-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L366-L369) · [Before (L3460-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3460-L3461)

```diff
-                 });
-                 return IO.phoneResponseInfo.sessionInfo
+                 }(ee, Ne);
+               return {
+                 installationEntry: Ne,
+                 registrationPromise: Me
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3474-L3556` → after: `L372-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L372-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L372-L422) · [Before (L3474-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3474-L3556)

```diff
-           } finally {
-             MO._reset()
-           }
-         }
-         async function OS(OO, DO) {
-           await XM((0, TO.G)(OO), DO)
-         }
-         class DS {
-           constructor(OO) {
-             this.providerId = DS.PROVIDER_ID, this.auth = YD(OO)
-           }
-           verifyPhoneNumber(OO, DO) {
-             return nT(this.auth, OO, (0, TO.G)(DO))
-           }
-           static credential(OO, DO) {
-             return VD._fromVerification(OO, DO)
- ... (67 more removed lines; see GitHub link above)
+             return 1 === Pe.registrationStatus ? {
+               installationEntry: Pe,
+               registrationPromise: MP(ee)
+             } : {
+               installationEntry: Pe
+             }
+           }(ee, Me);
+         return Pe = qe.registrationPromise, qe.installationEntry
+       }));
+       return "" === Ne.fid ? {
+         installationEntry: await Pe
+       } : {
+         installationEntry: Ne,
+         registrationPromise: Pe
+       }
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3558-L3587` → after: `L424-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L424-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L424-L470) · [Before (L3558-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3558-L3587)

```diff
-           return AO(MO, DO, "internal-error"), XM(MO, new TS(OO), OO.bypassAuthState)
-         }
-         class uS {
-           constructor(OO, DO, MO, TO) {
-             let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-             this.auth = OO, this.resolver = MO, this.user = TO, this.bypassAuthState = SO, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(DO) ? DO : [DO]
-           }
-           execute() {
-             return new Promise((async (OO, DO) => {
-               this.pendingPromise = {
-                 resolve: OO,
-                 reject: DO
-               };
-               try {
-                 this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
-               } catch (MO) {
- ... (14 more removed lines; see GitHub link above)
+           return `${pe(ee)}/${Ne}/authTokens:generate`
+         }(Ne, Pe),
+         ye = we(Ne, Pe),
+         Ye = Me.getImmediate({
+           optional: !0
+         });
+       if (Ye) {
+         const ee = await Ye.getHeartbeatsHeader();
+         ee && ye.append("x-firebase-client", ee)
+       }
+       const te = {
+           installation: {
+             sdkVersion: ze,
+             appId: Ne.appId
+           }
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3589-L3595` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L472-L473) · [Before (L3589-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3589-L3595)

```diff
-               auth: this.auth,
-               requestUri: DO,
-               sessionId: MO,
-               tenantId: SO || void 0,
-               postBody: TO || void 0,
-               user: this.user,
-               bypassAuthState: this.bypassAuthState
+               requestStatus: 1,
+               requestTime: Date.now()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3598` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L481-L485) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3598)

```diff
-               this.resolve(await this.getIdpTask(IO)(uO))
+               const Ne = await YP(ee, Pe),
+                 Me = Object.assign(Object.assign({}, Pe), {
+                   authToken: Ne
+                 });
+               return await be(ee.appConfig, Me), Ne
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3600-L3618` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L487-L495) · [Before (L3600-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3600-L3618)

```diff
-               this.reject(kO)
-             }
-           }
-           onError(OO) {
-             this.reject(OO)
-           }
-           getIdpTask(OO) {
-             switch (OO) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return SS;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return IS;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
- ... (3 more removed lines; see GitHub link above)
+               if (!ve(Ne) || 401 !== Ne.customData.serverCode && 404 !== Ne.customData.serverCode) {
+                 const Ne = Object.assign(Object.assign({}, Pe), {
+                   authToken: {
+                     requestStatus: 0
+                   }
+                 });
+                 await be(ee.appConfig, Ne)
+               } else await eP(ee.appConfig);
+               throw Ne
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3620-L3709` → after: `L497-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L497-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L497-L549) · [Before (L3620-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3620-L3709)

```diff
-           }
-           resolve(OO) {
-             jO(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(OO), this.unregisterAndCleanUp()
-           }
-           reject(OO) {
-             jO(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(OO), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const kS = new YO(2e3, 1e4);
-         async function aS(OO, DO, MO) {
-           const TO = YD(OO);
-           UO(OO, DO, OM);
-           const SO = MS(TO, MO);
- ... (74 more removed lines; see GitHub link above)
+           }(ee, Ne), Ne
+         }
+       }));
+       return Pe ? await Pe : Me.authToken
+     }
+ 
+     function lP(ee) {
+       return PP(ee, (ee => {
+         if (!sP(ee)) throw Je.create("not-registered");
+         const Pe = ee.authToken;
+         return 1 === (Ne = Pe).requestStatus && Ne.requestTime + Ke < Date.now() ? Object.assign(Object.assign({}, ee), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : ee;
+         var Ne
+ ... (37 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3854-L3884` → after: `L552-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L552-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L552-L602) · [Before (L3854-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3854-L3884)

```diff
-           for (const TO of DO) try {
-             if (WS(TO)) return
-           } catch (MO) {}
-           CO(OO, "unauthorized-domain")
-         }
- 
-         function WS(OO) {
-           const DO = eO(),
-             {
-               protocol: MO,
-               hostname: TO
-             } = new URL(DO);
-           if (OO.startsWith("chrome-extension://")) {
-             const SO = new URL(OO);
-             return "" === SO.hostname && "" === TO ? "chrome-extension:" === MO && OO.replace("chrome-extension://", "") === DO.replace("chrome-extension://", "") : "chrome-extension:" === MO && SO.hostname === TO
-           }
- ... (15 more removed lines; see GitHub link above)
+         return {
+           app: Pe,
+           appConfig: Ne,
+           heartbeatServiceProvider: (0, Me.u)(Pe, "heartbeat"),
+           _delete: () => Promise.resolve()
+         }
+       },
+       mP = ee => {
+         const Pe = ee.getProvider("app").getImmediate(),
+           Ne = (0, Me.u)(Pe, RP).getImmediate();
+         return {
+           getId: () => async function(ee) {
+             const Pe = ee,
+               {
+                 installationEntry: Ne,
+                 registrationPromise: Me
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3886-L3889` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L604-L606) · [Before (L3886-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3886-L3889)

```diff
-         function dS(OO) {
-           return lS = lS || function(OO) {
-             return new Promise(((DO, MO) => {
-               var TO, SO, HO;
+     function FP(ee) {
+       return Promise.all(ee.map((ee => ee.catch((ee => ee)))))
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3891-L3900` → after: `L608-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L608-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L608-L645) · [Before (L3891-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3891-L3900)

```diff
-               function IO() {
-                 NS(), gapi.load("gapi.iframes", {
-                   callback: () => {
-                     DO(gapi.iframes.getContext())
-                   },
-                   ontimeout: () => {
-                     NS(), MO(ZO(OO, "network-request-failed"))
-                   },
-                   timeout: fS.get()
-                 })
+     function SP(ee, Pe) {
+       const Ne = function(ee, Pe) {
+           let Ne;
+           return window.trustedTypes && (Ne = window.trustedTypes.createPolicy(ee, Pe)), Ne
+         }("firebase-js-sdk-policy", {
+           createScriptURL: VP
+         }),
+         Me = document.createElement("script"),
+         qe = `${uP}?l=${ee}&id=${Pe}`;
+       Me.src = Ne ? null === Ne || void 0 === Ne ? void 0 : Ne.createScriptURL(qe) : qe, Me.async = !0, document.head.appendChild(Me)
+     }
+ 
+     function ZP(ee, Pe, Ne, Me) {
+       return async function(qe) {
+         try {
+           for (var ye = arguments.length, Ye = new Array(ye > 1 ? ye - 1 : 0), te = 1; te < ye; te++) Ye[te - 1] = arguments[te];
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3902-L3908` → after: `L647-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L647-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L647-L656) · [Before (L3902-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3902-L3908)

```diff
-               if (null === (SO = null === (TO = AT().gapi) || void 0 === TO ? void 0 : TO.iframes) || void 0 === SO ? void 0 : SO.Iframe) DO(gapi.iframes.getContext());
-               else {
-                 if (!(null === (HO = AT().gapi) || void 0 === HO ? void 0 : HO.load)) {
-                   const DO = RD("iframefcb");
-                   return AT()[DO] = () => {
-                     gapi.load ? IO() : MO(ZO(OO, "network-request-failed"))
-                   }, AD(`https://apis.google.com/js/api.js?onload=${DO}`).catch((OO => MO(OO)))
+             }(ee, Pe, Ne, Me, qe)
+           } else if ("config" === qe) {
+             const [qe, ye] = Ye;
+             await async function(ee, Pe, Ne, Me, qe, ye) {
+               const Ye = Me[qe];
+               try {
+                 if (Ye) await Pe[Ye];
+                 else {
+                   const ee = (await FP(Ne)).find((ee => ee.measurementId === qe));
+                   ee && await Pe[ee.appId]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3910` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L658-L659) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3910)

```diff
-                 IO()
+               } catch (te) {
+                 HP.error(te)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3912-L3913` → after: `L661-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L661-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L661-L749) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3912-L3913)

```diff
-             })).catch((OO => {
-               throw lS = null, OO
+               ee("config", qe, ye)
+             }(ee, Pe, Ne, Me, qe, ye)
+           } else if ("consent" === qe) {
+             const [Pe] = Ye;
+             ee("consent", "update", Pe)
+           } else if ("get" === qe) {
+             const [Pe, Ne, Me] = Ye;
+             ee("get", Pe, Ne, Me)
+           } else if ("set" === qe) {
+             const [Pe] = Ye;
+             ee("set", Pe)
+           } else ee(qe, ...Ye)
+         } catch (le) {
+           HP.error(le)
+         }
+       }
+ ... (73 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3915-L3952` → after: `L751-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L751-L756) · [Before (L3915-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3915-L3952)

```diff
-           }(OO), lS
-         }
-         const qS = new YO(5e3, 15e3),
-           hS = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           rS = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
- ... (22 more removed lines; see GitHub link above)
+           }))
+         }(Ne, Me)
+       } catch (Qe) {
+         if (se) return HP.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${se} provided in the "measurementId" field in the local Firebase config. [${null===Qe||void 0===Qe?void 0:Qe.message}]`), {
+           appId: le,
+           measurementId: se
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3954-L3960` → after: `L758-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L758-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L758-L774) · [Before (L3954-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3954-L3960)

```diff
-         class BS {
-           constructor(OO) {
-             this.window = OO, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
+         throw Qe
+       }
+       try {
+         const Pe = await async function(ee) {
+           var Pe;
+           const {
+             appId: Ne,
+             apiKey: Me
+           } = ee, qe = {
+             method: "GET",
+             headers: KP(Me)
+           }, ye = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Ne), Ye = await fetch(ye, qe);
+           if (200 !== Ye.status && 304 !== Ye.status) {
+             let ee = "";
+             try {
+               const Ne = await Ye.json();
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3964-L3997` → after: `L797-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L797-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L797-L1013) · [Before (L3964-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3964-L3997)

```diff
- 
-         function mS(OO, DO, MO) {
-           let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const IO = Math.max((window.screen.availHeight - HO) / 2, 0).toString(),
-             uO = Math.max((window.screen.availWidth - SO) / 2, 0).toString();
-           let kO = "";
-           const aO = Object.assign(Object.assign({}, JS), {
-               width: SO.toString(),
-               height: HO.toString(),
-               top: IO,
-               left: uO
-             }),
-             QO = (0, TO.H)().toLowerCase();
-           MO && (kO = zD(QO) ? "_blank" : MO), LD(QO) && (DO = DO || "http://localhost", aO.scrollbars = "yes");
-           const LO = Object.entries(aO).reduce(((OO, DO) => {
- ... (18 more removed lines; see GitHub link above)
+         const Me = 503 === Number(null === (te = null === Pe || void 0 === Pe ? void 0 : Pe.customData) || void 0 === te ? void 0 : te.httpStatus) ? (0, ye.n)(qe, Ye.intervalMillis, 30) : (0, ye.n)(qe, Ye.intervalMillis),
+           xe = {
+             throttleEndTimeMillis: Date.now() + Me,
+             backoffCount: qe + 1
+           };
+         return Ye.setThrottleMetadata(le, xe), HP.debug(`Calling attemptFetch again in ${Me} millis`), WP(ee, xe, Ne, Ye)
+       }
+     }
+     class kP {
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(ee) {
+         this.listeners.push(ee)
+       }
+       abort() {
+ ... (201 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L3999-L4026` → after: `L1015-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1015-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/348.js#L1015-L1043) · [Before (L3999-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/348.js#L3999-L4026)

```diff
-         const FS = "__/auth/handler",
-           tS = "emulator/auth/handler",
-           oS = encodeURIComponent("fac");
-         async function vS(OO, DO, MO, HO, IO, uO) {
-             AO(OO.config.authDomain, OO, "auth-domain-config-required"), AO(OO.config.apiKey, OO, "invalid-api-key");
-             const kO = {
-               apiKey: OO.config.apiKey,
-               appName: OO.name,
-               authType: MO,
-               redirectUrl: HO,
-               v: SO.c,
-               eventId: IO
-             };
-             if (DO instanceof OM) {
-               DO.setDefaultLanguage(OO.languageCode), kO.providerId = DO.providerId || "", (0, TO.P)(DO.getCustomParameters()) || (kO.customParameters = JSON.stringify(DO.getCustomParameters()));
-               for (const [OO, DO] of Object.entries(uO || {})) kO[OO] = DO
- ... (12 more removed lines; see GitHub link above)
+       }(oP, UP[ee.app.options.appId], Pe, Ne, Me).catch((ee => HP.error(ee)))
+     }
+ 
+     function MN(ee) {
+       oP ? oP("consent", "update", ee) : vP(ee)
+     }
+     const qN = "@firebase/analytics",
+       yN = "0.10.0";
+     (0, Me.v)(new Ye.i(hP, ((ee, Pe) => {
+       let {
+         options: Ne
+       } = Pe;
+       return CP(ee.getProvider("app").getImmediate(), ee.getProvider("installations-internal").getImmediate(), Ne)
+     }), "PUBLIC")), (0, Me.v)(new Ye.i("analytics-internal", (function(ee) {
+       try {
+         const Pe = ee.getProvider(hP).getImmediate();
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L47` → after: `L5-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L5-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/349.js#L5-L536) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L47)

```diff
-   43768: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       VenatusHashedEmailId: () => LO,
-       hashEmailForVenatus: () => QO,
-       normaliseEmailForVenatus: () => aO,
-       startVenatusHashedEmailId: () => gO
-     });
-     var TO = MO(1027),
-       SO = MO(1150),
-       HO = MO(1770),
-       IO = MO(6120),
-       uO = MO(18),
-       kO = MO(1415);
- 
-     function aO(OO) {
-       const DO = OO.trim().toLowerCase(),
- ... (28 more removed lines; see GitHub link above)
+     43649: (ee, Pe, Ne) => {
+         Ne.r(Pe), Ne.d(Pe, {
+           ActionCodeOperation: () => Re,
+           ActionCodeURL: () => cP,
+           AuthCredential: () => EP,
+           AuthErrorCodes: () => He,
+           EmailAuthCredential: () => CP,
+           EmailAuthProvider: () => bP,
+           FacebookAuthProvider: () => MN,
+           FactorId: () => le,
+           GithubAuthProvider: () => yN,
+           GoogleAuthProvider: () => qN,
+           OAuthCredential: () => IP,
+           OAuthProvider: () => NN,
+           OperationType: () => xe,
+           PhoneAuthCredential: () => OP,
+ ... (516 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L49-L51` → after: `L538-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L538-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/349.js#L538-L1173) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/349.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((OO, DO) => {
-             DO.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }
+         async function Te(ee, Pe, Ne) {
+           ee._canInitEmulator = !1;
+           const qe = Object.assign(Object.assign({}, ne), Pe);
+           try {
+             const Pe = new Ge(ee),
+               Me = await Promise.race([Ne(), Pe.promise]);
+             Pe.clearNetworkTimeout();
+             const ye = await Me.json();
+             if ("needConfirmation" in ye) throw re(ee, "account-exists-with-different-credential", ye);
+             if (Me.ok && !("errorMessage" in ye)) return ye;
+             {
+               const Pe = Me.ok ? ye.errorMessage : ye.error.message,
+                 [Ne, Ye] = Pe.split(" : ");
+               if ("FEDERATED_USER_ID_ALREADY_LINKED" === Ne) throw re(ee, "credential-already-in-use", ye);
+               if ("EMAIL_EXISTS" === Ne) throw re(ee, "email-already-in-use", ye);
+ ... (620 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L53-L56` → after: `L1175-L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1175-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/349.js#L1175-L3068) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/349.js#L53-L56)

```diff
-         })),
-         DO = DO => {
-           OO.onLogin(DO.type).catch((OO => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", OO)
+         }
+ 
+         function zP(ee) {
+           return `__${ee}${Math.floor(1e6*Math.random())}`
+         }
+         class WP {
+           constructor(ee) {
+             this.type = "recaptcha-enterprise", this.auth = vP(ee)
+           }
+           async verify() {
+             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
+               Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ 
+             function Ne(Pe, Ne, Me) {
+               const qe = window.grecaptcha;
+               ZP(qe) ? qe.enterprise.ready((() => {
+ ... (1878 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L58-L65` → after: `L3070-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3070-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/349.js#L3070-L4026) · [Before (L58-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/349.js#L58-L65)

```diff
-         },
-         MO = kO.userContextManager.peekCurrentUserContext();
-       null !== MO && DO(MO), uO.k.subscribe("userContextUpdated", DO)
-     }
-   }
- };
- Object.freeze(modules);
- for (const OO in modules) Object.freeze(modules[OO]);
+         }
+         async function AM(ee, Pe, Ne) {
+           const Me = vM(ee, !0).put({
+             [DM]: Pe,
+             value: Ne
+           });
+           return new JM(Me).toPromise()
+         }
+ 
+         function nM(ee, Pe) {
+           const Ne = vM(ee, !0).delete(Pe);
+           return new JM(Ne).toPromise()
+         }
+         class UM {
+           constructor() {
+             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
+ ... (941 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L144` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L9) · [Before (L4-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L144)

```diff
-   43782: (OO, DO, MO) => {
-     MO.d(DO, {
-       $b: () => tO,
-       $e: () => hM,
-       $f: () => dM,
-       A: () => gO,
-       Ac: () => TD,
-       Ad: () => NO,
-       Bb: () => uD,
-       Be: () => ZM,
-       Bg: () => FM,
-       Cc: () => LD,
-       Cf: () => TT,
-       D: () => SD,
-       Db: () => SO,
-       Df: () => OT,
- ... (125 more removed lines; see GitHub link above)
+   43654: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       VenatusHashedEmailId: () => xe,
+       hashEmailForVenatus: () => Qe,
+       normaliseEmailForVenatus: () => se,
+       startVenatusHashedEmailId: () => Re
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L146-L916` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/350.js#L11-L16) · [Before (L146-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/350.js#L146-L916)

```diff
-     const TO = -2147483648,
-       SO = 12,
-       HO = 12,
-       IO = 4095,
-       uO = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       kO = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (755 more removed lines; see GitHub link above)
+     var Me = Ne(1084),
+       qe = Ne(1199),
+       ye = Ne(1802),
+       Ye = Ne(6260),
+       te = Ne(29),
+       le = Ne(1464);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L919-L1095` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/350.js#L19-L21) · [Before (L919-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/350.js#L919-L1095)

```diff
-       return QM.buffer !== OO.buffer && (QM = new Uint8Array(OO.buffer)), QM
-     }
- 
-     function gM(OO, DO, MO) {
-       const TO = OO.AL(66, DO, 4);
-       if (TO < 0) return !1;
-       return OO.view.setUint8(TO + 0, MO), !0
-     }
- 
-     function zM(OO, DO, MO) {
-       const TO = OO.AL(67, DO, 4);
-       if (TO < 0) return !1;
-       return OO.view.setUint32(TO + 0, MO, !0), !0
-     }
- 
-     function EM(OO, DO, MO) {
- ... (161 more removed lines; see GitHub link above)
+       const Pe = ee.trim().toLowerCase(),
+         Ne = Pe.lastIndexOf("@");
+       return "gmail.com" !== Pe.slice(Ne + 1) ? Pe : `${Pe.slice(0,Ne).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L1097-L1270` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/350.js#L23-L25) · [Before (L1097-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/350.js#L1097-L1270)

```diff
- 
-     function dM(OO, DO, MO, TO) {
-       const SO = OO.AL(390, DO, 8);
-       if (SO < 0) return !1;
-       const HO = OO.view;
-       return HO.setInt32(SO + 0, MO, !0), HO.setFloat32(SO + 4, TO, !0), !0
-     }
- 
-     function qM(OO, DO, MO, TO, SO, HO) {
-       const IO = OO.AL(391, DO, 12);
-       if (IO < 0) return !1;
-       const uO = OO.view;
-       return uO.setFloat32(IO + 0, MO, !0), uO.setFloat32(IO + 4, TO, !0), uO.setUint8(IO + 8, SO), uO.setUint8(IO + 9, HO), !0
-     }
- 
-     function hM(OO, DO, MO) {
- ... (158 more removed lines; see GitHub link above)
+     async function Qe(ee) {
+       const Pe = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(se(ee)));
+       return (0, Ye.h)(new Uint8Array(Pe))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L1273-L1419` → after: `L28-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L28-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/350.js#L28-L60) · [Before (L1273-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/350.js#L1273-L1419)

```diff
-       constructor(OO, DO) {
-         this.core = OO, this.afterCall = DO
-       }
-       canModify(OO, DO, MO) {
-         const TO = this.core.I6(OO, DO, MO);
-         return this.afterCall(), TO
-       }
-       terrainBlocked(OO, DO, MO, TO, SO) {
-         const HO = this.core.tOO(OO, DO, MO, TO, SO);
-         return this.afterCall(), HO
-       }
-       Tg(OO, DO, MO, TO) {
-         const SO = this.core.HP(OO, DO, MO, TO);
-         return this.afterCall(), SO
-       }
-       blockData(OO, DO, MO) {
- ... (131 more removed lines; see GitHub link above)
+       constructor(ee, Pe, Ne) {
+         this.firebaseSdk = ee, this.setHashedEmail = Pe, this.clearHashedEmail = Ne, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(ee) {
+         const Pe = ++this.latestUpdate,
+           Ne = (0, Me.k)(qe.p, ee) ? await this.emailOf(ee) : null,
+           ye = null === Ne ? null : await Qe(Ne);
+         Pe === this.latestUpdate && ye !== this.sentHash && (this.sentHash = ye, null === ye ? this.clearHashedEmail() : this.setHashedEmail(ye))
+       }
+       async emailOf(ee) {
+         var Pe, Ne;
+         const Me = null !== (Pe = await (null === (Ne = await this.firebaseSdk()) || void 0 === Ne ? void 0 : Ne.getCurrentUserEmail(ee))) && void 0 !== Pe ? Pe : null;
+         return null === Me && console.warn(`AD: The ${ee} login has no email to hash for Venatus`), Me
+       }
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L457` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L4) · [Before (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L457)

```diff
-   43813: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => kO,
-       d: () => uO,
-       e: () => IO
-     });
-     var TO = MO(43816),
-       SO = MO(7734),
-       HO = MO(43824);
- 
-     function IO(OO) {
-       return OO.payloadKind === SO.hc.Msgpack ? (0, TO.d)(OO.payload) : void 0
-     }
- 
-     function uO(OO, DO) {
-       if (DO.payloadKind === SO.hc.Bytes || DO.payloadKind === SO.hc.MsgpackBin) return (0, HO.e)(OO, DO.payload)
- ... (438 more removed lines; see GitHub link above)
+   43666: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L460-L462` → after: `L7-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L7-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L7-L27) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L460-L462)

```diff
-       A: () => SO,
-       E: () => uO,
-       G: () => zO,
+       $c: () => Me,
+       $d: () => Ge,
+       $f: () => dN,
+       Ad: () => ne,
+       B: () => Re,
+       Bb: () => PN,
+       Bc: () => BP,
+       Be: () => fN,
+       Bf: () => eM,
+       D: () => qP,
+       Dd: () => mP,
+       Df: () => NM,
+       Ec: () => ge,
+       F: () => We,
+       Fb: () => LP,
+       Fc: () => Ce,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L464-L466` → after: `L29-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L29-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L29-L45) · [Before (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L464-L466)

```diff
-       L: () => sO,
-       O: () => KO,
-       P: () => QO,
+       Id: () => Qe,
+       Jb: () => tP,
+       Jc: () => IP,
+       Je: () => AN,
+       Kc: () => MP,
+       Kd: () => uP,
+       Kf: () => SN,
+       Lb: () => qe,
+       Le: () => aN,
+       M: () => ke,
+       Mc: () => xP,
+       Md: () => CP,
+       Nb: () => He,
+       Nc: () => ze,
+       Od: () => oe,
+       Oe: () => vN,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L469-L471` → after: `L54-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L54-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L54-L80) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L469-L471)

```diff
-       X: () => EO,
-       bb: () => PO,
-       cb: () => kO,
+       Tb: () => Oe,
+       Tc: () => lP,
+       Td: () => oP,
+       Ue: () => JN,
+       W: () => re,
+       Wb: () => eN,
+       Wc: () => NP,
+       Wf: () => wN,
+       Xb: () => Je,
+       Xd: () => eP,
+       Xe: () => GN,
+       Yd: () => be,
+       Yf: () => EN,
+       Z: () => lM,
+       Zb: () => ae,
+       Zc: () => Ke,
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L474` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L89-L97) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L474)

```diff
-       h: () => xO,
+       gd: () => he,
+       ge: () => xe,
+       gg: () => UN,
+       ib: () => Ie,
+       ic: () => hP,
+       ie: () => lN,
+       if: () => kN,
+       jd: () => me,
+       jg: () => ZN,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L476` → after: `L99-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L99-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L99-L104) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L476)

```diff
-       l: () => pO,
+       kc: () => fe,
+       ke: () => yM,
+       kg: () => VN,
+       lb: () => OP,
+       ld: () => yN,
+       lf: () => KN,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L478-L480` → after: `L106-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L106-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L106-L128) · [Before (L478-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L478-L480)

```diff
-       o: () => TO,
-       p: () => HO,
-       s: () => CO,
+       nb: () => Ee,
+       nc: () => ve,
+       nd: () => YN,
+       ne: () => bN,
+       nf: () => DN,
+       oc: () => yP,
+       og: () => IN,
+       pe: () => HN,
+       pf: () => WN,
+       q: () => tN,
+       qb: () => MN,
+       qd: () => Se,
+       qg: () => XN,
+       rb: () => qN,
+       rc: () => Xe,
+       rd: () => Ae,
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L482` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L130-L136) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L482)

```diff
-       w: () => aO,
+       uf: () => YM,
+       v: () => rP,
+       vb: () => Te,
+       vd: () => pe,
+       ve: () => LN,
+       wc: () => QP,
+       wg: () => mN,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L484` → after: `L138-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L138-L144) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L484)

```diff
-       z: () => jO
+       xb: () => NN,
+       xf: () => PM,
+       ye: () => iN,
+       yf: () => MM,
+       z: () => fP,
+       zc: () => se,
+       zd: () => Ue
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L486` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L146) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L486)

```diff
-     const TO = 2,
+     const Me = -2147483648,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L488-L503` → after: `L148-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L148-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L148-L251) · [Before (L488-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L488-L503)

```diff
-       HO = 27,
-       IO = 40,
-       uO = 52,
-       kO = 59,
-       aO = 63,
-       QO = 83,
-       LO = 84,
-       gO = 89,
-       zO = 91,
-       EO = 93,
-       PO = 94,
-       xO = 95,
-       XO = 97,
-       pO = 101,
-       wO = 102,
-       CO = 73,
+       ye = 12,
+       Ye = 4095,
+       te = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       le = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+         Spectating: 16,
+         AttemptingBreak: 32,
+ ... (88 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L505-L512` → after: `L253-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L253-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L253-L807) · [Before (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L505-L512)

```diff
-       KO = 86,
-       UO = 60,
-       sO = 17,
-       AO = 56,
-       RO = 100,
-       jO = 81;
- 
-     function eO(OO, DO) {
+       De = 255,
+       Je = {
+         Off: 0,
+         On: 1,
+         Keep: 2
+       },
+       ve = {
+         AltVeto: 1,
+         AltAction: 2,
+         Click: 3,
+         ChangeBlock: 4,
+         DropItem: 5,
+         Tick: 6,
+         Message: 7,
+         Create: 8,
+         Director: 11
+ ... (539 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L514-L679` → after: `L809-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L809-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L809-L858) · [Before (L514-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L514-L679)

```diff
-         case TO:
-           return function(OO) {
-             return {
-               vD: vO(OO),
-               GD: OO.float(),
-               nD: OO.long()
-             }
-           }(DO);
-         case SO:
-           return function(OO) {
-             return {
-               DO: fO(OO),
-               MO: fO(OO)
-             }
-           }(DO);
-         case HO:
- ... (150 more removed lines; see GitHub link above)
+         case 32:
+           return 4 === Me && (null === (ye = qe.tickEnd) || void 0 === ye || ye.call(qe, HP.tR(Pe, Ne)), !0);
+         case 33:
+           return 12 === Me && (null === (Ye = qe.entitySpawned) || void 0 === Ye || Ye.call(qe, XP.serverId(Pe, Ne), XP.index(Pe, Ne), XP.kind(Pe, Ne)), !0);
+         case 34:
+           return 12 === Me && (null === (te = qe.entityDespawned) || void 0 === te || te.call(qe, XP.serverId(Pe, Ne), XP.index(Pe, Ne), XP.kind(Pe, Ne)), !0);
+         case 39:
+           return !(Me < 20) && (null === (le = qe.changeBlockFail) || void 0 === le || le.call(qe, dP.pos(Pe, Ne, 0), dP.pos(Pe, Ne, 1), dP.pos(Pe, Ne, 2), dP.actual(Pe, Ne), dP.dataLen(Pe, Ne), Ne + 20, Me - 20), !0);
+         case 46:
+           return 0 === Me && (null === (se = qe.changeBlockFailEnd) || void 0 === se || se.call(qe), !0);
+         case 48:
+           return 20 === Me && (null === (Qe = qe.inventoryEvent) || void 0 === Qe || Qe.call(qe, VP.what(Pe, Ne), VP.value(Pe, Ne), VP.pos(Pe, Ne, 0), VP.pos(Pe, Ne, 1), VP.pos(Pe, Ne, 2), VP.block(Pe, Ne)), !0);
+         case 49:
+           return 4 === Me && (null === (xe = qe.heldItemChanged) || void 0 === xe || xe.call(qe, FP.item(Pe, Ne), FP.slot(Pe, Ne)), !0);
+         case 50:
+           return 16 === Me && (null === (Re = qe.shotDamage) || void 0 === Re || Re.call(qe, SP.target(Pe, Ne), SP.damage(Pe, Ne), SP.distance(Pe, Ne), SP.crit(Pe, Ne)), !0);
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L681` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L860) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L681)

```diff
-           throw new Error(`no reader for to-client message ${OO}`)
+           return !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L684-L688` → after: `L863-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L863-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L863-L991) · [Before (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L684-L688)

```diff
- 
-     function yO(OO) {
-       return {
-         entityName: OO.str()
-       }
+     const sN = {
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+ ... (113 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L691-L693` → after: `L994-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L994-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L994-L997) · [Before (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L691-L693)

```diff
-     function iO(OO) {
-       const DO = OO.index(4);
-       return 0 === DO ? OO.str() : 1 === DO ? OO.long() : 2 === DO ? OO.bool() : yO(OO)
+     function ZN(ee, Pe, Ne) {
+       const Me = ee.bx(258, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint8(Me + 0, Ne), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L696-L699` → after: `L1000-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1000-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1000-L1007) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L696-L699)

```diff
-     function YO(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return OO.map(iO)
-       }(OO)
+     function jN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+       const se = ee.bx(320, Pe, 48 + le.length);
+       if (se < 0) return !1;
+       const Qe = ee.view;
+       Qe.setUint32(se + 0, Ne, !0), Qe.setUint16(se + 4, Me, !0), Qe.setUint16(se + 6, qe, !0), Qe.setUint32(se + 8, ye, !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 12 + 8 * xe, Ye[xe], !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 36 + 4 * xe, te[xe], !0);
+       return xN(Qe).set(le, Qe.byteOffset + se + 48), !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L702-L706` → after: `L1010-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1010-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1010-L1017) · [Before (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L702-L706)

```diff
-     function WO(OO) {
-       return {
-         translationKey: OO.str(),
-         params: YO(OO)
-       }
+     function KN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+       const se = ee.bx(321, Pe, 48 + le.length);
+       if (se < 0) return !1;
+       const Qe = ee.view;
+       Qe.setUint32(se + 0, Ne, !0), Qe.setInt32(se + 4, Me, !0), Qe.setUint16(se + 8, qe, !0), Qe.setUint16(se + 10, ye, !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 12 + 8 * xe, Ye[xe], !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 36 + 4 * xe, te[xe], !0);
+       return xN(Qe).set(le, Qe.byteOffset + se + 48), !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L709-L710` → after: `L1020-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1020-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1020-L1027) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L709-L710)

```diff
-     function fO(OO) {
-       return 0 === OO.index(2) ? null : OO.str()
+     function zN(ee, Pe, Ne, Me, qe, ye, Ye) {
+       const te = ee.bx(322, Pe, 44 + Ye.length);
+       if (te < 0) return !1;
+       const le = ee.view;
+       le.setUint32(te + 0, Ne, !0), le.setUint32(te + 4, Me, !0);
+       for (let se = 0; se < 3; se++) le.setFloat64(te + 8 + 8 * se, qe[se], !0);
+       for (let se = 0; se < 3; se++) le.setFloat32(te + 32 + 4 * se, ye[se], !0);
+       return xN(le).set(Ye, le.byteOffset + te + 44), !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L713-L720` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1030-L1033) · [Before (L713-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L713-L720)

```diff
-     function NO(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           color: fO(OO),
-           colour: fO(OO),
-           fontSize: fO(OO)
-         }
-       }(OO)
+     function WN(ee, Pe, Ne) {
+       const Me = ee.bx(323, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint32(Me + 0, Ne, !0), !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L723-L727` → after: `L1036-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1036-L1042) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L723-L727)

```diff
-     function lO(OO) {
-       return {
-         icon: OO.str(),
-         style: NO(OO)
-       }
+     function kN(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(324, Pe, 32 + ye.length);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       te.setUint32(Ye + 0, Ne, !0), te.setUint32(Ye + 4, Me, !0);
+       for (let le = 0; le < 3; le++) te.setFloat64(Ye + 8 + 8 * le, qe[le], !0);
+       return xN(te).set(ye, te.byteOffset + Ye + 32), !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L730-L738` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1045-L1046) · [Before (L730-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L730-L738)

```diff
-     function dO(OO) {
-       const DO = OO.index(3);
-       return 0 === DO ? {
-         string: OO.str()
-       } : 1 === DO ? {
-         styledEntityName: yO(OO)
-       } : {
-         styledTranslatedText: WO(OO)
-       }
+     function DN(ee, Pe) {
+       return !(ee.bx(325, Pe, 0) < 0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L741-L743` → after: `L1049-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1049-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1049-L1053) · [Before (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L741-L743)

```diff
-     function qO(OO) {
-       const DO = OO.index(3);
-       return 0 === DO ? null : 1 === DO ? OO.str() : OO.long()
+     function JN(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(384, Pe, 16);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       return te.setUint32(Ye + 0, Ne, !0), te.setUint32(Ye + 4, Me, !0), te.setFloat32(Ye + 8, qe, !0), te.setFloat32(Ye + 12, ye, !0), !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L746-L747` → after: `L1056-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1056-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1056-L1062) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L746-L747)

```diff
-     function hO(OO) {
-       return 0 === OO.index(2) ? null : OO.float()
+     function vN(ee, Pe, Ne, Me, qe, ye, Ye) {
+       const te = ee.bx(385, Pe, 36 + Ye.length);
+       if (te < 0) return !1;
+       const le = ee.view;
+       le.setUint32(te + 0, Ne, !0), le.setUint32(te + 4, Me, !0);
+       for (let se = 0; se < 3; se++) le.setFloat64(te + 8 + 8 * se, qe[se], !0);
+       return le.setUint32(te + 32, ye, !0), xN(le).set(Ye, le.byteOffset + te + 36), !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L750-L760` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1065-L1072) · [Before (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L750-L760)

```diff
-     function rO(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           color: fO(OO),
-           colour: fO(OO),
-           fontWeight: qO(OO),
-           fontStyle: fO(OO),
-           fontSize: fO(OO),
-           opacity: hO(OO)
-         }
-       }(OO)
+     function pN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+       const se = ee.bx(386, Pe, 56 + le.length);
+       if (se < 0) return !1;
+       const Qe = ee.view;
+       Qe.setUint32(se + 0, Ne, !0), Qe.setUint8(se + 4, Me);
+       for (let xe = 0; xe < 4; xe++) Qe.setFloat32(se + 8 + 4 * xe, qe[xe], !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 24 + 8 * xe, ye[xe], !0);
+       return Qe.setUint32(se + 48, Ye, !0), Qe.setUint32(se + 52, te, !0), xN(Qe).set(le, Qe.byteOffset + se + 56), !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L763-L768` → after: `L1075-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1075-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1075-L1084) · [Before (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L763-L768)

```diff
-     function cO(OO) {
-       return {
-         str: dO(OO),
-         style: rO(OO),
-         clickableUrl: fO(OO)
-       }
+     function AN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+       const se = ee.bx(387, Pe, 56);
+       if (se < 0) return !1;
+       const Qe = ee.view;
+       Qe.setUint32(se + 0, Ne, !0), Qe.setUint16(se + 4, Me, !0), Qe.setUint8(se + 6, qe);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 8 + 8 * xe, ye[xe], !0);
+       for (let xe = 0; xe < 2; xe++) Qe.setFloat32(se + 32 + 4 * xe, Ye[xe], !0);
+       Qe.setFloat32(se + 40, te, !0);
+       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 44 + 4 * xe, le[xe], !0);
+       return !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L771-L772` → after: `L1087-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1087-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1087-L1090) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L771-L772)

```diff
-     function JO(OO) {
-       return OO.str()
+     function nN(ee, Pe, Ne) {
+       const Me = ee.bx(388, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint32(Me + 0, Ne, !0), !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L775-L776` → after: `L1093-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1093-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1093-L1097) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L775-L776)

```diff
-     function BO(OO) {
-       return OO.EL(JO)
+     function UN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(389, Pe, 8);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setInt32(qe + 0, Ne, !0), ye.setFloat32(qe + 4, Me, !0), !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L779-L780` → after: `L1100-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1100-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1100-L1104) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L779-L780)

```diff
-     function mO(OO) {
-       return 0 === OO.index(2) ? null : BO(OO)
+     function wN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(390, Pe, 8);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setInt32(qe + 0, Ne, !0), ye.setFloat32(qe + 4, Me, !0), !0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L783-L791` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1107-L1111) · [Before (L783-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L783-L791)

```diff
-     function FO(OO) {
-       return {
-         type: OO.str(),
-         progress: OO.float(),
-         width: fO(OO),
-         height: fO(OO),
-         colours: mO(OO),
-         backgroundColour: fO(OO)
-       }
+     function EN(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(391, Pe, 12);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       return te.setFloat32(Ye + 0, Ne, !0), te.setFloat32(Ye + 4, Me, !0), te.setUint8(Ye + 8, qe), te.setUint8(Ye + 9, ye), !0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L794-L799` → after: `L1114-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1114-L1117) · [Before (L794-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L794-L799)

```diff
-     function tO(OO) {
-       return {
-         type: OO.str(),
-         action: OO.str(),
-         style: rO(OO)
-       }
+     function TN(ee, Pe, Ne) {
+       const Me = ee.bx(392, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint32(Me + 0, Ne, !0), !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L802-L818` → after: `L1120-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1120-L1124) · [Before (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L802-L818)

```diff
-     function oO(OO) {
-       const DO = OO.index(7);
-       return 0 === DO ? {
-         string: OO.str()
-       } : 1 === DO ? {
-         entityName: yO(OO)
-       } : 2 === DO ? {
-         translatedText: WO(OO)
-       } : 3 === DO ? {
-         styledIcon: lO(OO)
-       } : 4 === DO ? {
-         VD: cO(OO)
-       } : 5 === DO ? {
-         styledProgressBar: FO(OO)
-       } : {
-         styledKeyBinding: tO(OO)
- ... (1 more removed lines; see GitHub link above)
+     function oN(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(393, Pe, 12);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       return Ye.setUint32(ye + 0, Ne, !0), Ye.setUint16(ye + 4, Me, !0), Ye.setFloat32(ye + 8, qe, !0), !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L821-L822` → after: `L1127-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1127-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1127-L1135) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L821-L822)

```diff
-     function vO(OO) {
-       return OO.EL(oO)
+     function gN(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re) {
+       const Le = ee.bx(394, Pe, 60 + Re.length);
+       if (Le < 0) return !1;
+       const me = ee.view;
+       me.setUint32(Le + 0, Ne, !0), me.setUint16(Le + 4, Me, !0), me.setUint8(Le + 6, qe), me.setUint8(Le + 7, ye);
+       for (let he = 0; he < 3; he++) me.setFloat64(Le + 8 + 8 * he, Ye[he], !0);
+       me.setFloat32(Le + 32, te, !0), me.setInt32(Le + 36, le, !0);
+       for (let he = 0; he < 3; he++) me.setFloat32(Le + 40 + 4 * he, se[he], !0);
+       return me.setFloat32(Le + 52, Qe, !0), me.setFloat32(Le + 56, xe, !0), xN(me).set(Re, me.byteOffset + Le + 60), !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L826-L827` → after: `L1138-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1138-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1138-L1141) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L826-L827)

```diff
-     function bO(OO) {
-       return VO[OO.index(5)]
+     function GN(ee, Pe, Ne) {
+       const Me = ee.bx(398, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setUint32(Me + 0, Ne, !0), !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L830-L831` → after: `L1144-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1144-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1144-L1148) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L830-L831)

```diff
-     function GO(OO) {
-       return 0 === OO.index(2) ? null : OO.double()
+     function rN(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(399, Pe, 12);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       return Ye.setUint32(ye + 0, Ne, !0), Ye.setUint32(ye + 4, Me, !0), Ye.setFloat32(ye + 8, qe, !0), !0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L834-L846` → after: `L1151-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1151-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1151-L1156) · [Before (L834-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L834-L846)

```diff
-     function nO(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           SM: GO(OO),
-           HM: OO.double(),
-           IM: OO.double(),
-           uM: OO.bool(),
-           description: vO(OO),
-           kM: OO.str(),
-           scale: GO(OO),
-           rotation: GO(OO)
-         }
-       }(OO)
+     function BN(ee, Pe, Ne) {
+       const Me = ee.bx(400, Pe, 128);
+       if (Me < 0) return !1;
+       const qe = ee.view;
+       for (let ye = 0; ye < 32; ye++) qe.setFloat32(Me + 0 + 4 * ye, Ne[ye], !0);
+       return !0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L849-L850` → after: `L1159-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1159-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1159-L1162) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L849-L850)

```diff
-     function OD(OO) {
-       return 0 === OO.index(2) ? null : OO.bool()
+     function CN(ee, Pe, Ne) {
+       const Me = ee.bx(448, Pe, 4);
+       if (Me < 0) return !1;
+       return ee.view.setFloat32(Me + 0, Ne, !0), !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L853-L864` → after: `L1165-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1165-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1165-L1170) · [Before (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L853-L864)

```diff
-     function DD(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           QM: OO.double(),
-           icon: OO.str(),
-           label: vO(OO),
-           LM: OO.bool(),
-           scale: GO(OO),
-           rotation: GO(OO),
-           gM: OD(OO)
-         }
-       }(OO)
+     function fN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(450, Pe, 12);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       for (let Ye = 0; Ye < 2; Ye++) ye.setFloat32(qe + 0 + 4 * Ye, Ne[Ye], !0);
+       return ye.setUint8(qe + 8, Me), !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L867-L882` → after: `L1173-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1173-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1173-L1177) · [Before (L867-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L867-L882)

```diff
-     function MD(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           SM: GO(OO),
-           EM: OO.double(),
-           PM: OO.double(),
-           xM: OO.double(),
-           gravity: OO.double(),
-           XM: OO.double(),
-           pM: OO.double(),
-           wM: OO.double(),
-           uM: OO.bool(),
-           description: vO(OO),
-           icon: fO(OO)
-         }
-       }(OO)
+     function IN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(452, Pe, 8);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setFloat32(qe + 0, Ne, !0), ye.setUint8(qe + 4, Me), !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L885-L895` → after: `L1180-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1180-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1180-L1184) · [Before (L885-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L885-L895)

```diff
-     function TD(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           speed: OO.double(),
-           ZM: OO.double(),
-           label: vO(OO),
-           icon: fO(OO),
-           scale: GO(OO),
-           rotation: GO(OO)
-         }
-       }(OO)
+     function iN(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(454, Pe, 4);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       return Ye.setUint8(ye + 0, Ne), Ye.setUint8(ye + 1, Me), Ye.setUint8(ye + 2, qe), !0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L898-L899` → after: `L1187-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1187-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1187-L1192) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L898-L899)

```diff
-     function SD(OO) {
-       return 0 === OO.index(2) ? null : OO.long()
+     function ON(ee, Pe, Ne, Me) {
+       const qe = ee.bx(455, Pe, 40);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       for (let Ye = 0; Ye < 9; Ye++) ye.setInt32(qe + 0 + 4 * Ye, Ne[Ye], !0);
+       return ye.setUint32(qe + 36, Me, !0), !0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L902-L912` → after: `L1195-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1195-L1199) · [Before (L902-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L902-L912)

```diff
-     function HD(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           UM: OO.long(),
-           sM: OO.double(),
-           AM: OO.double(),
-           RM: SD(OO),
-           label: vO(OO),
-           icon: fO(OO)
-         }
-       }(OO)
+     function cN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(456, Pe, 8);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setFloat32(qe + 0, Ne, !0), ye.setUint8(qe + 4, Me), !0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L915-L923` → after: `L1202-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1202-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1202-L1208) · [Before (L915-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L915-L923)

```diff
-     function ID(OO) {
-       return {
-         type: bO(OO),
-         progressBar: nO(OO),
-         timedClick: DD(OO),
-         gravityBar: MD(OO),
-         precisionBar: TD(OO),
-         rhythmClick: HD(OO)
-       }
+     function aN(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(457, Pe, 16);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       for (let te = 0; te < 3; te++) Ye.setInt32(ye + 0 + 4 * te, Ne[te], !0);
+       for (let te = 0; te < 3; te++) Ye.setInt8(ye + 12 + 1 * te, Me[te]);
+       return Ye.setUint8(ye + 15, qe), !0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L927-L930` → after: `L1211-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1211-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1211-L1216) · [Before (L927-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L927-L930)

```diff
-     function kD(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return uD[OO.index(2)]
-       }(OO)
+     function bN(ee, Pe, Ne, Me) {
+       const qe = ee.bx(458, Pe, 16);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       for (let Ye = 0; Ye < 3; Ye++) ye.setFloat32(qe + 0 + 4 * Ye, Ne[Ye], !0);
+       return ye.setFloat32(qe + 12, Me, !0), !0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L933-L934` → after: `L1219-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1219-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1219-L1223) · [Before (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L933-L934)

```diff
-     function aD(OO) {
-       return OO.float()
+     function eM(ee, Pe, Ne, Me) {
+       const qe = ee.bx(530, Pe, 4 + Me.length);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L937-L938` → after: `L1226-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1226-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1226-L1230) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L937-L938)

```diff
-     function QD(OO) {
-       return OO.EL(aD)
+     function PM(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(531, Pe, 12 + ye.length);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       return te.setFloat32(Ye + 0, Ne, !0), te.setFloat32(Ye + 4, Me, !0), te.setUint32(Ye + 8, qe, !0), xN(te).set(ye, te.byteOffset + Ye + 12), !0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L941-L942` → after: `L1233-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1233-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1233-L1237) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L941-L942)

```diff
-     function LD(OO) {
-       return 0 === OO.index(2) ? null : QD(OO)
+     function NM(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(532, Pe, 12 + ye.length);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       return te.setInt32(Ye + 0, Ne, !0), te.setInt32(Ye + 4, Me, !0), te.setUint32(Ye + 8, qe, !0), xN(te).set(ye, te.byteOffset + Ye + 12), !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L945-L946` → after: `L1240-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1240-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1240-L1244) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L945-L946)

```diff
-     function gD(OO) {
-       return 0 === OO.index(2) ? null : vO(OO)
+     function MM(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(533, Pe, 8 + qe.length);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       return Ye.setInt32(ye + 0, Ne, !0), Ye.setInt32(ye + 4, Me, !0), xN(Ye).set(qe, Ye.byteOffset + ye + 8), !0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L949-L950` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1247-L1248) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L949-L950)

```diff
-     function zD(OO) {
-       return OO.long()
+     function qM(ee, Pe) {
+       return !(ee.bx(576, Pe, 0) < 0)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L953-L956` → after: `L1251-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1251-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1251-L1258) · [Before (L953-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L953-L956)

```diff
-     function ED(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return OO.EL(zD)
-       }(OO)
+     function yM(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(577, Pe, 36 + ye.length);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       te.setUint8(Ye + 0, Ne);
+       for (let le = 0; le < 16; le++) te.setUint8(Ye + 4 + 1 * le, Me[le]);
+       for (let le = 0; le < 16; le++) te.setUint8(Ye + 20 + 1 * le, qe[le]);
+       return xN(te).set(ye, te.byteOffset + Ye + 36), !0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L959-L965` → after: `L1261-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1261-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1261-L1265) · [Before (L959-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L959-L965)

```diff
-     function PD(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           hM: OO.str(),
-           rM: OO.long()
-         }
-       }(OO)
+     function YM(ee, Pe, Ne, Me) {
+       const qe = ee.bx(578, Pe, 4 + Me.length);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L968-L970` → after: `L1268-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1268-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1268-L1272) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L968-L970)

```diff
-     function xD(OO) {
-       const DO = OO.index(3);
-       return 0 === DO ? null : 1 === DO ? OO.str() : WO(OO)
+     function tM(ee, Pe, Ne, Me, qe, ye, Ye, te) {
+       const le = ee.bx(579, Pe, 36);
+       if (le < 0) return !1;
+       const se = ee.view;
+       return se.setFloat64(le + 0, Ne, !0), se.setFloat64(le + 8, Me, !0), se.setFloat64(le + 16, qe, !0), se.setFloat64(le + 24, ye, !0), se.setUint16(le + 32, Ye, !0), se.setUint8(le + 34, te), !0
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L972-L977` → after: `L1274-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1274-L1276) · [Before (L972-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L972-L977)

```diff
- 
-     function XD(OO) {
-       return {
-         ND: OO.str(),
-         lD: OO.str(),
-         dD: OO.str()
+     class lM {
+       constructor(ee, Pe) {
+         this.core = ee, this.afterCall = Pe
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L979-L986` → after: `L1278-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1278-L1280) · [Before (L979-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L979-L986)

```diff
-     }
- 
-     function pD(OO) {
-       return {
-         tH: OO.str(),
-         oH: fO(OO),
-         vH: fO(OO),
-         VH: BO(OO)
+       canModify(ee, Pe, Ne) {
+         const Me = this.core.U_(ee, Pe, Ne);
+         return this.afterCall(), Me
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L988-L999` → after: `L1282-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1282-L1284) · [Before (L988-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L988-L999)

```diff
-     }
- 
-     function wD(OO) {
-       return OO.EL(pD)
-     }
- 
-     function CD(OO) {
-       return {
-         zS: OO.str(),
-         x: OO.long(),
-         y: OO.long(),
-         z: OO.long()
+       terrainBlocked(ee, Pe, Ne, Me, qe) {
+         const ye = this.core.uPe(ee, Pe, Ne, Me, qe);
+         return this.afterCall(), ye
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1001-L1026` → after: `L1286-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1286-L1288) · [Before (L1001-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L1001-L1026)

```diff
-     }
- 
-     function ZD(OO) {
-       return OO.EL(CD)
-     }
- 
-     function KD(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           hS: OO.float(),
-           rS: OO.long(),
-           cS: OO.long()
-         }
-       }(OO)
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       KR(ee, Pe, Ne, Me) {
+         const qe = this.core.Hh(ee, Pe, Ne, Me);
+         return this.afterCall(), qe
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1028-L1039` → after: `L1290-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1290-L1292) · [Before (L1028-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L1028-L1039)

```diff
-     }
- 
-     function sD(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return OO.EL(UD)
-       }(OO)
-     }
- 
-     function AD(OO) {
-       return {
-         jS: OO.str(),
-         eS: sD(OO)
+       blockData(ee, Pe, Ne) {
+         const Me = this.core.v_(ee, Pe, Ne);
+         return this.afterCall(), Me
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1041-L1046` → after: `L1294-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1294-L1296) · [Before (L1041-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L1041-L1046)

```diff
-     }
- 
-     function RD(OO) {
-       return {
-         blockName: OO.str(),
-         frequency: OO.float()
+       cameraSweep(ee, Pe, Ne, Me, qe, ye, Ye) {
+         const te = this.core.A_(ee, Pe, Ne, Me, qe, ye, Ye);
+         return this.afterCall(), te
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1048-L1059` → after: `L1298-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1298-L1300) · [Before (L1048-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L1048-L1059)

```diff
-     }
- 
-     function jD(OO) {
-       return OO.EL(RD)
-     }
- 
-     function eD(OO) {
-       return {
-         FS: OO.str(),
-         tS: OO.str(),
-         frequency: OO.float(),
-         oS: jD(OO)
+       hasServerTarget(ee) {
+         const Pe = this.core.Yee(ee);
+         return this.afterCall(), Pe
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1061-L1074` → after: `L1302-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1302-L1304) · [Before (L1061-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L1061-L1074)

```diff
-     }
- 
-     function yD(OO) {
-       return OO.EL(eD)
-     }
- 
-     function iD(OO) {
-       return {
-         blockName: OO.str(),
-         radius: OO.long(),
-         GS: OO.long(),
-         wS: OO.long(),
-         CS: OO.long(),
-         nS: OO.float()
+       entityInteractable(ee) {
+         const Pe = this.core.Z2(ee);
+         return this.afterCall(), Pe
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1076-L1090` → after: `L1306-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1306-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/351.js#L1306-L1420) · [Before (L1076-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/351.js#L1076-L1090)

```diff
-     }
- 
-     function YD(OO) {
-       return OO.EL(iD)
-     }
- 
-     function WD(OO) {
-       return {
-         wS: OO.long(),
-         CS: OO.long(),
-         ZS: OO.long(),
-         KS: OO.bool(),
-         sS: AD(OO),
-         BS: yD(OO),
-         VS: YD(OO)
+       entityCrouching(ee) {
+         const Pe = this.core.G9(ee);
+         return this.afterCall(), Pe
+       }
+       entityDrawn(ee) {
+         const Pe = this.core.i9(ee);
+         return this.afterCall(), Pe
+       }
+       predictServerPosition(ee, Pe, Ne, Me) {
+         const qe = this.core.Dee(ee, Pe, Ne, Me);
+         return this.afterCall(), qe
+       }
+       setOtherEntitySetting(ee, Pe, Ne) {
+         const Me = this.core.NPe(ee, Pe, Ne);
+         return this.afterCall(), Me
+       }
+ ... (99 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L4)

```diff
-   44085: (OO, DO, MO) => {
+   43698: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L9-L10` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L10-L12) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L9-L10)

```diff
-     var TO = MO(2988),
-       SO = MO(685);
+     var Me = Ne(43702),
+       qe = Ne(7847),
+       ye = Ne(43709);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L12-L13` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L14-L15) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L12-L13)

```diff
-     function HO(OO, DO) {
-       return null !== OO.gameSource && (0, TO.m)(DO, OO.gameSource)
+     function Ye(ee) {
+       return ee.payloadKind === qe.zc.Msgpack ? (0, Me.b)(ee.payload) : void 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L17-L19` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L19-L23) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L17-L19)

```diff
-       if (null === OO.gameSource || "" === OO.gameSource || null === DO) return !0;
-       const MO = (0, SO.m)(DO) ? (0, SO.w)(DO) : null;
-       return null !== MO && HO(OO, MO)
+       if (Pe.payloadKind === qe.zc.Bytes || Pe.payloadKind === qe.zc.MsgpackBin) return (0, ye.d)(ee, Pe.payload)
+     }
+ 
+     function le(ee) {
+       return null !== ee && "object" === typeof ee
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L22` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L26) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L22)

```diff
-   44037: (OO, DO, MO) => {
+   43713: (ee, Pe, Ne) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L24` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L28-L32) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L24)

```diff
-       e: () => uO
+       e: () => xe,
+       h: () => Re,
+       k: () => Le,
+       o: () => Qe,
+       q: () => ue
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L26-L81` → after: `L34-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L34-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L34-L45) · [Before (L26-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L26-L81)

```diff
-     var TO = MO(664),
-       SO = MO(44046),
-       HO = MO(41601);
-     async function IO(OO) {
-       const DO = await (0, SO.e)({
-         Helmet: MO(44050),
-         Chestplate: MO(44056),
-         Gauntlets: MO(44062),
-         Leggings: MO(44070),
-         Boots: MO(44073)
-       } [TO.e[OO]]);
-       try {
-         return (0, HO.o)(DO)
-       } finally {
-         DO.close()
-       }
- ... (40 more removed lines; see GitHub link above)
+     var Me = Ne(7847),
+       qe = Ne(41447);
+     const ye = new Map,
+       Ye = new Set,
+       te = new Set;
+     let le = 0,
+       se = 0;
+ 
+     function Qe(ee, Pe) {
+       let Ne = ye.get(ee);
+       return Ne || (Ne = new Set, ye.set(ee, Ne)), Ne.add(Pe), () => {
+         Ne.delete(Pe)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L83-L91` → after: `L47-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L47-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L47-L90) · [Before (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L83-L91)

```diff
-       part(OO) {
-         const DO = this.decoded.get(OO);
-         if (void 0 !== DO) return DO;
-         const MO = this.decode(OO).catch((DO => {
-           throw this.decoded.delete(OO), DO instanceof SO.c ? DO : new SO.c("decode", `grayscale armour ${TO.e[OO]}`, {
-             cause: DO
-           })
-         }));
-         return this.decoded.set(OO, MO), MO
+     }
+ 
+     function xe() {
+       return 0 !== le
+     }
+ 
+     function Re(ee) {
+       return Ye.add(ee), () => {
+         Ye.delete(ee)
+       }
+     }
+ 
+     function Le(ee) {
+       return te.add(ee), () => {
+         te.delete(ee)
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L95-L127` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L94) · [Before (L95-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L95-L127)

```diff
-   43964: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
-     });
-     var TO = MO(972),
-       SO = MO(964),
-       HO = MO(5859);
-     const IO = new class {
-       constructor(OO) {
-         this.deps = OO, this.enabled = void 0, this.restoredCount = 0
-       }
-       beforeFrame(OO, DO) {
-         this.enabled ??= this.deps.on();
-         const MO = this.enabled && this.restoredCount < 3 && this.deps.hidden(DO),
-           {
-             B5: TO
- ... (17 more removed lines; see GitHub link above)
+   43702: (ee, Pe, Ne) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L129-L133` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L96-L97) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L129-L133)

```diff
-       d: () => uO,
-       f: () => XO,
-       h: () => LO,
-       j: () => gO,
-       l: () => xO
+       b: () => qe,
+       e: () => Qe
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L135-L160` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L99) · [Before (L135-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L135-L160)

```diff
-     var TO = MO(41589),
-       SO = MO(41585),
-       HO = MO(44037),
-       IO = MO(44046);
-     const uO = 396,
-       kO = 1,
-       aO = 2,
-       QO = 3,
-       LO = {
-         Glb: 1,
-         LifeformAtlas: 2,
-         ArmourAtlas: 3,
-         Cape: 4,
-         GroupAtlas: 5,
-         Particle: 6,
-         AttachmentImage: 7,
- ... (10 more removed lines; see GitHub link above)
+     const Me = new TextDecoder;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L163-L178` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L102-L105) · [Before (L163-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L163-L178)

```diff
-       const DO = (0, TO.k)();
-       DO.catch((() => {}));
-       let SO = null;
-       return {
-         glbUrl: OO,
-         lifeformAtlasUrl: async OO => (await DO).lifeformAtlasUrl(OO),
-         armourAtlasUrl: async () => (await MO.e(10).then((() => MO(39242)))).armourAtlasUrl,
-         capeUrl: async OO => (await DO).capeUrl(OO),
-         attachmentImageUrl: async OO => (await DO).attachmentImageUrl(OO),
-         blockImageUrl: async OO => (await DO).blockImageUrl(OO),
-         groupAtlasUrl: async OO => (await DO).groupAtlasUrl(OO),
-         particleTextureUrl: async OO => (await DO).particleTextureUrl(OO),
-         particleItemUrl: async OO => (SO ??= MO.e(54).then((() => MO(56601))).catch((OO => {
-           throw SO = null, OO
-         })), (await SO).particleItemUrl(OO))
-       }
+       const Pe = new ye(ee),
+         Ne = Pe.value();
+       if (Pe.at !== ee.length) throw new Error(`msgpack: ${ee.length-Pe.at} bytes after the value`);
+       return Ne
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L181-L217` → after: `L108-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L108-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L108-L182) · [Before (L181-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L181-L217)

```diff
-       constructor(OO, DO) {
-         var MO, uO, kO, aO, QO;
-         let LO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = OO, this.onFailure = DO, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-         const gO = null !== (MO = LO.pace) && void 0 !== MO ? MO : SO.h,
-           zO = null !== (uO = LO.load) && void 0 !== uO ? uO : (OO, DO, MO) => (0, IO.g)(this, OO, LO.fetchImage, DO, MO);
-         this.load = (OO, DO, MO) => gO((() => zO(OO, DO, MO))), this.release = null !== (kO = LO.release) && void 0 !== kO ? kO : OO => {
-           (0, IO.p)(this, OO)
-         }, this.fetchFile = null !== (aO = LO.fetchFile) && void 0 !== aO ? aO : OO => (0, TO.f)(OO), this.greyscaleArmour = null !== (QO = LO.greyscaleArmour) && void 0 !== QO ? QO : HO.e
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
-       }
- ... (21 more removed lines; see GitHub link above)
+       constructor(ee) {
+         this.bytes = ee, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ee.buffer, ee.byteOffset, ee.byteLength)
+       }
+       value() {
+         const ee = this.u8();
+         if (ee <= 127) return ee;
+         if (ee >= 224) return ee - 256;
+         if (ee >= 128 && ee <= 143) return this.map(15 & ee);
+         if (ee >= 144 && ee <= 159) return this.array(15 & ee);
+         if (ee >= 160 && ee <= 191) return this.str(31 & ee);
+         switch (ee) {
+           case 192:
+             return null;
+           case 194:
+             return !1;
+           case 195:
+ ... (59 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L219-L229` → after: `L184-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L184-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L184-L211) · [Before (L219-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L219-L229)

```diff
-         this.loadAgain(TO)
-       }
-       onEvent(OO) {
-         if (this.Vg) return;
-         const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
-         for (let MO = 0; MO + 8 <= OO.byteLength; MO += 8) {
-           const OO = DO.getUint8(MO),
-             TO = DO.getUint32(MO + 4, !0);
-           if (OO === QO) {
-             this.answered.delete(TO), this.release(TO);
-             continue
+       }
+       take(ee) {
+         const Pe = this.at;
+         if (Pe + ee > this.bytes.length) throw new Error(`msgpack: ${ee} bytes past the end at ${Pe}`);
+         return this.at = Pe + ee, Pe
+       }
+       u8() {
+         return this.view.getUint8(this.take(1))
+       }
+       u16() {
+         return this.view.getUint16(this.take(2), !1)
+       }
+       u32() {
+         return this.view.getUint32(this.take(4), !1)
+       }
+       int64(ee) {
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L231-L236` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L213) · [Before (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L231-L236)

```diff
-           const SO = {
-             kind: DO.getUint8(MO + 1),
-             index: DO.getUint8(MO + 2),
-             word: TO
-           };
-           OO === kO ? this.want(SO) : OO === aO && this.loading.delete(pO(SO))
+           return qe
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L239-L256` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L217-L219) · [Before (L239-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L239-L256)

```diff
-       reload(OO, DO) {
-         const MO = MO => OO.includes(MO.kind) && (void 0 === DO || DO(MO)),
-           TO = new Map;
-         for (const SO of this.answered.values()) MO(SO) && TO.set(pO(SO), SO);
-         for (const [SO, {
-             key: HO
-           }] of this.loading) MO(HO) && TO.set(SO, HO);
-         this.loadAgain(TO.values())
-       }
-       loadAgain(OO) {
-         for (const DO of OO) this.loading.delete(pO(DO)), this.want(DO)
-       }
-       drain(OO) {
-         if (null !== OO)
-           for (; this.ready.length > 0;) {
-             if (!OO(uO, 0, this.ready[0].record)) return;
- ... (2 more removed lines; see GitHub link above)
+       bin(ee) {
+         const Pe = this.take(ee);
+         return this.bytes.subarray(Pe, Pe + ee)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L258-L314` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L221-L236) · [Before (L258-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L258-L314)

```diff
-       dispose() {
-         this.Vg = !0, this.loading.clear(), this.ready.length = 0;
-         for (const OO of this.answered.keys()) this.release(OO);
-         this.answered.clear()
-       }
-       want(OO) {
-         const DO = pO(OO);
-         if (this.loading.has(DO)) return;
-         const MO = {
-           key: OO
-         };
-         this.loading.set(DO, MO), this.loadKey(OO).then((TO => {
-           this.Vg || this.loading.get(DO) !== MO ? this.release(TO.id) : (this.loading.delete(DO), this.answered.set(TO.id, OO), this.ready.push({
-             record: CO(OO, zO, TO),
-             key: OO,
-             id: TO.id
- ... (41 more removed lines; see GitHub link above)
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(ee) {
+         this.enter();
+         const Pe = [];
+         for (let Ne = 0; Ne < ee; Ne++) Pe.push(this.value());
+         return this.depth--, Pe
+       }
+       map(ee) {
+         this.enter();
+         const Pe = {};
+         for (let Ne = 0; Ne < ee; Ne++) {
+           const ee = this.value(),
+             Ne = this.value();
+           Pe["__proto__" === ee ? "__proto_" : String(ee)] = Ne
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L317-L328` → after: `L240-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L240-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L240-L257) · [Before (L317-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L317-L328)

```diff
-       async glbImage(OO) {
-         var DO;
-         let MO = this.glbImages.get(OO.word);
-         if (void 0 === MO) {
-           const DO = this.glbTakenCount.get(OO.word),
-             TO = wO(await this.sources.glbUrl(OO.word), OO);
-           try {
-             MO = sO(await this.fetchFile(TO))
-           } catch (SO) {
-             throw new IO.c("fetch", TO, {
-               cause: SO
-             })
+       ext(ee) {
+         const Pe = this.view.getInt8(this.take(1)),
+           Ne = this.take(ee);
+         if (0 !== Pe) {
+           if (-1 === Pe) {
+             if (1 === ee) return new Date(NaN);
+             if (4 === ee) return new Date(1e3 * this.view.getUint32(Ne, !1));
+             if (8 === ee) {
+               const ee = this.view.getUint32(Ne, !1),
+                 Pe = ee >>> 2,
+                 Me = 4294967296 * (3 & ee) + this.view.getUint32(Ne + 4, !1);
+               return new Date(1e3 * Me + Pe / 1e6)
+             }
+             if (12 === ee) {
+               const ee = this.view.getUint32(Ne, !1),
+                 Pe = 4294967296 * this.view.getInt32(Ne + 4, !1) + this.view.getUint32(Ne + 8, !1);
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L330` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L259) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L330)

```diff
-           this.glbTakenCount.get(OO.word) === DO && this.glbImages.set(OO.word, MO)
+           throw new Error(`msgpack: ext type ${Pe} of ${ee} bytes`)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L341-L353` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L269-L270) · [Before (L341-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L341-L353)

```diff
-       let {
-         kind: DO,
-         index: MO,
-         word: TO
-       } = OO;
-       return `${DO}:${MO}:${TO}`
-     }
- 
-     function wO(OO, DO) {
-       if (null === OO) throw new IO.c("fetch", `no URL for image ${pO(DO)}`, {
-         cause: null
-       });
-       return OO
+       const Pe = new xe;
+       return Pe.value(ee, 0), Pe.bytes()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L355-L387` → after: `L272-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L272-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L272-L342) · [Before (L355-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L355-L387)

```diff
- 
-     function CO(OO, DO, MO) {
-       var TO, SO, HO;
-       const IO = new Uint8Array(16),
-         uO = new DataView(IO.buffer);
-       return uO.setUint8(0, OO.kind), uO.setUint8(1, OO.index), uO.setUint8(2, DO), uO.setUint32(4, OO.word, !0), uO.setUint32(8, null !== (TO = null === MO || void 0 === MO ? void 0 : MO.id) && void 0 !== TO ? TO : 0, !0), uO.setUint16(12, Math.min(null !== (SO = null === MO ||  … [truncated]
-     }
-     const ZO = 1179937895,
-       KO = 1313821514,
-       UO = 5130562;
- 
-     function sO(OO) {
-       var DO;
-       const MO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
-       if (OO.byteLength < 20 || MO.getUint32(0, !0) !== ZO || MO.getUint32(16, !0) !== KO) return [];
-       let TO, SO = 20 + MO.getUint32(12, !0);
- ... (17 more removed lines; see GitHub link above)
+     class xe {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(ee, Pe) {
+         if (Pe > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof ee) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+             return void this.u8(ee ? 195 : 194);
+           case "number":
+             return void this.number(ee);
+ ... (55 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L390` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L345) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L390)

```diff
-   44079: (OO, DO, MO) => {
+   43709: (ee, Pe, Ne) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L392-L395` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L347) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L392-L395)

```diff
-       e: () => QO,
-       g: () => HO,
-       h: () => LO,
-       j: () => IO
+       d: () => Ye
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L397-L401` → after: `L349-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L349-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L349-L355) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L397-L401)

```diff
-     var TO = MO(44031),
-       SO = MO(41589);
-     const HO = new class {
-       constructor() {
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+     var Me = Ne(43694);
+     const qe = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class ye {
+       constructor(ee) {
+         this.buf = ee, this.at = 0, this.view = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L403-L404` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L357-L358) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L403-L404)

```diff
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+       bool() {
+         return 0 !== this.u8()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L406-L409` → after: `L360-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L360-L368) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L406-L409)

```diff
-       setPageFiles(OO) {
-         this.change((() => {
-           this.page = OO
-         }))
+       long() {
+         let ee = this.u8(),
+           Pe = 127 & ee,
+           Ne = 128;
+         for (; 128 & ee;) {
+           if (Ne > 2 ** 63) throw new RangeError("avro: varint too long");
+           ee = this.u8(), Pe += (127 & ee) * Ne, Ne *= 128
+         }
+         return Pe % 2 === 1 ? -(Pe + 1) / 2 : Pe / 2
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L411-L416` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L370-L372) · [Before (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L411-L416)

```diff
-       setSessionFiles(OO) {
-         const DO = void 0 !== this.session && void 0 === OO;
-         if (this.change((() => {
-             this.session = OO
-           })), DO)
-           for (const MO of [...this.pageListeners]) MO()
+       float() {
+         const ee = this.take(4);
+         return this.floats().getFloat32(ee, !0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L418-L419` → after: `L374-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L374-L376) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L418-L419)

```diff
-       showsPage() {
-         return void 0 === this.session
+       double() {
+         const ee = this.take(8);
+         return this.floats().getFloat64(ee, !0)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L421-L423` → after: `L378-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L378-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L378-L389) · [Before (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L421-L423)

```diff
-       onPageShown(OO) {
-         return this.pageListeners.add(OO), () => {
-           this.pageListeners.delete(OO)
+       str() {
+         const ee = this.size(),
+           Pe = this.take(ee),
+           Ne = Pe + ee;
+         if (ee <= 32) {
+           let ee = "";
+           for (let Me = Pe; Me < Ne; Me++) {
+             const ye = this.buf[Me];
+             if (ye >= 128) return qe.decode(this.buf.subarray(Pe, Ne));
+             ee += String.fromCharCode(ye)
+           }
+           return ee
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L426-L427` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L393-L394) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L426-L427)

```diff
-       setFollower(OO) {
-         this.follower = OO, this.startFollower()
+       bytes() {
+         return this.fixed(this.size())
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L429-L432` → after: `L396-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L396-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L396-L403) · [Before (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L429-L432)

```diff
-       wanted() {
-         this.isWanted = !0;
-         for (const OO of [...this.wantedListeners]) OO();
-         this.startFollower()
+       fixed(ee) {
+         const Pe = this.take(ee);
+         return this.buf.slice(Pe, Pe + ee)
+       }
+       index(ee) {
+         const Pe = this.long();
+         if (!(Pe >= 0 && Pe < ee)) throw new RangeError(`avro: index ${Pe} of ${ee}`);
+         return Pe
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L434-L436` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L405-L409) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L434-L436)

```diff
-       onWanted(OO) {
-         return this.wantedListeners.add(OO), () => {
-           this.wantedListeners.delete(OO)
+       wx(ee) {
+         const Pe = [];
+         for (let Ne = this.long(); 0 !== Ne; Ne = this.long()) {
+           Ne = this.block(Ne);
+           for (let Me = 0; Me < Ne; Me++) Pe.push(ee(this))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L439-L441` → after: `L413-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L413-L419) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L439-L441)

```diff
-       onChange(OO) {
-         return this.listeners.add(OO), () => {
-           this.listeners.delete(OO)
+       map(ee) {
+         const Pe = {};
+         for (let Ne = this.long(); 0 !== Ne; Ne = this.long()) {
+           Ne = this.block(Ne);
+           for (let Me = 0; Me < Ne; Me++) {
+             Pe[this.str()] = ee(this)
+           }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L444-L448` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L439-L442) · [Before (L444-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L444-L448)

```diff
-       startFollower() {
-         const OO = this.follower;
-         this.isWanted && null !== OO && (this.follower = null, OO((() => {
-           this.follower = OO
-         })))
+       u8() {
+         const ee = this.buf[this.at];
+         if (void 0 === ee) throw new RangeError("avro: truncated");
+         return this.at++, ee
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L450-L453` → after: `L444-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L444-L447) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L450-L453)

```diff
-       change(OO) {
-         const DO = this.current;
-         if (OO(), this.current !== DO)
-           for (const MO of this.listeners) MO()
+       take(ee) {
+         const Pe = this.at;
+         if (ee > this.buf.length - Pe) throw new RangeError("avro: truncated");
+         return this.at = Pe + ee, Pe
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L455` → after: `L449-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L449-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L449-L510) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L455)

```diff
-     };
+     }
+ 
+     function Ye(ee, Pe) {
+       const Ne = new ye(Pe),
+         qe = (0, Me.ib)(ee, Ne);
+       return Ne.end(), qe
+     }
+   },
+   43694: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       $: () => Qe,
+       B: () => Ye,
+       F: () => We,
+       J: () => qe,
+       N: () => te,
+       Q: () => Le,
+ ... (46 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L459-L473` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L687) · [Before (L459-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L459-L473)

```diff
-         ...OO,
-         armourAtlasUrl: () => {
-           var MO, TO;
-           return null !== (MO = null === (TO = DO()) || void 0 === TO ? void 0 : TO.armourAtlasUrl()) && void 0 !== MO ? MO : OO.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: MO => kO(DO(), (OO => OO.LIFEFORM_ATLAS_PATHS[MO]), (() => OO.lifeformAtlasUrl(MO))),
-         groupAtlasUrl: MO => kO(DO(), (OO => OO.GROUP_ATLAS_PATHS[MO]), (() => OO.groupAtlasUrl(MO))),
-         particleItemUrl: TO => aO(DO(), (async () => {
-           const OO = await MO.e(54).then((() => MO(56601))).catch((() => null));
-           return (null === OO || void 0 === OO ? void 0 : OO.particleItemSprite(TO)) || null
-         }), (() => OO.particleItemUrl(TO))),
-         blockImageUrl: MO => aO(DO(), (async () => {
-           var OO, DO;
-           return null !== (OO = null === (DO = await uO()) || void 0 === DO ? void 0 : DO.blockImageName(MO)) && void 0 !== OO ? OO : null
-         }), (() => OO.blockImageUrl(MO)))
+         entityName: ee.str()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L477-L478` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L691-L693) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L477-L478)

```diff
-     function uO() {
-       return (0, SO.k)().catch((() => null))
+     function Je(ee) {
+       const Pe = ee.index(4);
+       return 0 === Pe ? ee.str() : 1 === Pe ? ee.long() : 2 === Pe ? ee.bool() : De(ee)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L481-L488` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L696-L699) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L481-L488)

```diff
-     function kO(OO, DO, MO) {
-       return aO(OO, (async () => {
-         var OO;
-         const MO = await uO(),
-           TO = null === MO ? null : DO(MO),
-           SO = null !== (OO = null === TO || void 0 === TO ? void 0 : TO.slice(TO.lastIndexOf("/") + 1)) && void 0 !== OO ? OO : null;
-         return "Player_Atlas" === SO ? null : SO
-       }), MO)
+     function ve(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return ee.map(Je)
+       }(ee)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L490-L494` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L701-L705) · [Before (L490-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L490-L494)

```diff
-     async function aO(OO, DO, MO) {
-       if (null !== OO) {
-         const MO = await DO(),
-           TO = null === MO ? null : OO.textureUrl(MO);
-         if (null !== TO) return TO
+ 
+     function pe(ee) {
+       return {
+         translationKey: ee.str(),
+         params: ve(ee)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L501-L509` → after: `L710-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L710-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L710-L718) · [Before (L501-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L501-L509)

```diff
-       const DO = [TO.h.ArmourAtlas, TO.h.LifeformAtlas, TO.h.GroupAtlas, TO.h.BlockImage, TO.h.Particle];
-       OO.reload(DO, (OO => {
-         switch (OO.kind) {
-           case TO.h.Particle:
-             return OO.index === TO.j.Item;
-           case TO.h.LifeformAtlas:
-             return OO.word !== QO;
-           default:
-             return !0
+       return 0 === ee.index(2) ? null : ee.str()
+     }
+ 
+     function ne(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           color: Ae(ee),
+           colour: Ae(ee),
+           fontSize: Ae(ee)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L511` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L720) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L511)

```diff
-       }))
+       }(ee)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L523-L526` → after: `L723-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L723-L727) · [Before (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L523-L526)

```diff
-     function SO() {
-       kO((() => {
-         window.location.reload()
-       }))
+     function Ue(ee) {
+       return {
+         icon: ee.str(),
+         style: ne(ee)
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L529-L530` → after: `L730-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L730-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L730-L738) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L529-L530)

```diff
-     function HO() {
-       return new Promise((() => {}))
+     function we(ee) {
+       const Pe = ee.index(3);
+       return 0 === Pe ? {
+         string: ee.str()
+       } : 1 === Pe ? {
+         styledEntityName: De(ee)
+       } : {
+         styledTranslatedText: pe(ee)
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L534-L536` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L742-L743) · [Before (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L534-L536)

```diff
-       kO((() => {
-         window.location.replace(OO(window.location.href))
-       }))
+       const Pe = ee.index(3);
+       return 0 === Pe ? null : 1 === Pe ? ee.str() : ee.long()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L540-L547` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L747) · [Before (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L540-L547)

```diff
-       Promise.resolve().then((() => MO(102))).then((DO => {
-         let {
-           currentUrl: MO
-         } = DO;
-         IO((() => MO.mergeSearchParamsInto(OO)))
-       }), (() => {
-         IO((() => OO))
-       }))
+       return 0 === ee.index(2) ? null : ee.float()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L551-L558` → after: `L751-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L751-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L751-L758) · [Before (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L551-L558)

```diff
-       null !== window.onbeforeunload ? Promise.resolve().then((() => MO(2341))).then((DO => {
-         let {
-           prepareForUnloadWithoutConfirmation: MO
-         } = DO;
-         try {
-           MO()
-         } catch (TO) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", TO), window.onbeforeunload = null
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           color: Ae(ee),
+           colour: Ae(ee),
+           fontWeight: Ee(ee),
+           fontStyle: Ae(ee),
+           fontSize: Ae(ee),
+           opacity: Te(ee)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L560-L563` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L760) · [Before (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L560-L563)

```diff
-         OO()
-       }), (() => {
-         window.onbeforeunload = null, OO()
-       })) : OO()
+       }(ee)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L585-L595` → after: `L763-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L763-L768) · [Before (L585-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L585-L595)

```diff
-     function gO() {
-       var OO;
-       const DO = (0, IO.J)(),
-         MO = function(OO, DO) {
-           return {
-             sampleCount: OO.antiAliasing ? 4 : 1,
-             n: (0, IO.A)(OO.pixelScale, DO),
-             pixelated: (0, IO.z)(OO.pixelSmoothing)
-           }
-         }(SO.e.get("clientEscMenuOptions"), DO);
-       return MO.sampleCount > 1 && (0, kO.c)() && (MO.sampleCount = 1), MO.n = null !== (OO = (0, kO.q)()) && void 0 !== OO ? OO : MO.n, TO.l.includes((0, QO.getSoftwareRenderer)()) && (MO.sampleCount = 1, MO.n = Math.max(MO.n, (0, IO.A)(LO.t.pixelScale, DO))), MO
+     function ge(ee) {
+       return {
+         str: we(ee),
+         style: oe(ee),
+         clickableUrl: Ae(ee)
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L602-L603` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L771-L772) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L602-L603)

```diff
-     function XO() {
-       for (const OO of PO) OO()
+     function Ge(ee) {
+       return ee.str()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L606-L609` → after: `L775-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L775-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L775-L790) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L606-L609)

```diff
-     function pO() {
-       if (null === zO) {
-         const OO = document.createElement("div");
-         OO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", OO.setAttribute("aria-hidden", "true"), document.body.append(OO), EO = OO, zO = new IO.e(OO, XO)
+     function re(ee) {
+       return ee.wx(Ge)
+     }
+ 
+     function Be(ee) {
+       return 0 === ee.index(2) ? null : re(ee)
+     }
+ 
+     function Ce(ee) {
+       return {
+         type: ee.str(),
+         progress: ee.float(),
+         width: Ae(ee),
+         height: Ae(ee),
+         colours: Be(ee),
+         backgroundColour: Ae(ee)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L615-L617` → after: `L795-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L795-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L795-L799) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L615-L617)

```diff
-       const DO = (0, IO.q)(),
-         [MO, TO] = pO().size(DO);
-       return (0, IO.m)(MO, TO, DO, OO.n)
+       return {
+         type: ee.str(),
+         action: ee.str(),
+         style: oe(ee)
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L621-L626` → after: `L803-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L803-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L803-L818) · [Before (L621-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L621-L626)

```diff
-       var DO, MO, TO, SO;
-       const HO = (0, IO.q)(),
-         [kO, aO] = pO().size(HO);
-       if (kO <= 0 || aO <= 0) return null;
-       const QO = (0, IO.m)(kO, aO, HO, gO().n);
-       return (0, IO.i)(OO, QO), OO.style.left = `${null!==(DO=null===(MO=xO)||void 0===MO?void 0:MO.rect.left)&&void 0!==DO?DO:0}px`, OO.style.top = `${null!==(TO=null===(SO=xO)||void 0===SO?void 0:SO.rect.top)&&void 0!==TO?TO:0}px`, (0, uO.tb)(OO.style, xO), QO
+       const Pe = ee.index(7);
+       return 0 === Pe ? {
+         string: ee.str()
+       } : 1 === Pe ? {
+         entityName: De(ee)
+       } : 2 === Pe ? {
+         translatedText: pe(ee)
+       } : 3 === Pe ? {
+         styledIcon: Ue(ee)
+       } : 4 === Pe ? {
+         LP: ge(ee)
+       } : 5 === Pe ? {
+         styledProgressBar: Ce(ee)
+       } : {
+         styledKeyBinding: fe(ee)
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L630` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L822) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L630)

```diff
-       xO = OO, pO(), (0, uO.jb)(EO.style, OO, ""), XO()
+       return ee.wx(Ie)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L633-L634` → after: `L826-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L826-L827) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L633-L634)

```diff
-     function KO(OO, DO) {
-       OO.style.imageRendering = (0, IO.K)(DO.pixelated)
+     function ce(ee) {
+       return Oe[ee.index(5)]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L637-L645` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L830-L831) · [Before (L637-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L637-L645)

```diff
-     function UO(OO, DO) {
-       const MO = (0, HO.o)("appManagerUpdated|clientEscMenuOptions", (() => {
-           KO(OO, gO()), DO()
-         })),
-         TO = (0, kO.F)(DO),
-         SO = (0, aO.r)(DO);
-       return pO(), PO.add(DO), () => {
-         MO(), TO(), SO(), PO.delete(DO)
-       }
+     function ae(ee) {
+       return 0 === ee.index(2) ? null : ee.double()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L647-L672` → after: `L833-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L833-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L833-L844) · [Before (L647-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L647-L672)

```diff
-   },
-   44083: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => HO
-     });
-     var TO = MO(44085),
-       SO = MO(44079);
-     const HO = new class {
-       constructor(OO) {
-         this.pack = OO, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, OO.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(OO) {
-         if (void 0 === OO && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
- ... (10 more removed lines; see GitHub link above)
+ 
+     function be(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           ly: ae(ee),
+           Qy: ee.double(),
+           xy: ee.double(),
+           Ry: ee.bool(),
+           description: ie(ee),
+           Ly: ee.str(),
+           scale: ae(ee),
+           rotation: ae(ee)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L675-L689` → after: `L924-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L924-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L924-L977) · [Before (L675-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L675-L689)

```diff
-       unwantedLeave(OO) {
-         OO && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
-       }
-       rejoinHold() {
-         return this.hold
-       }
-       releaseHold(OO) {
-         null !== OO && OO === this.hold && this.release()
-       }
-       release() {
-         if (null === this.hold) return;
-         const OO = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, OO && this.setGame(void 0)
+     }
+     const tP = ["playerGone", "rateLimited"];
+ 
+     function lP(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return tP[ee.index(2)]
+       }(ee)
+     }
+ 
+     function sP(ee) {
+       return ee.float()
+     }
+ 
+     function QP(ee) {
+       return ee.wx(sP)
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L691-L692` → after: `L979-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L979-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L979-L986) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L691-L692)

```diff
-       setSettled(OO) {
-         this.settle = OO, this.update()
+     }
+ 
+     function XP(ee) {
+       return {
+         Ge: ee.str(),
+         Be: Ae(ee),
+         Ce: Ae(ee),
+         fe: re(ee)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L694-L695` → after: `L988-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L988-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L988-L999) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L694-L695)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, TO.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+     }
+ 
+     function dP(ee) {
+       return ee.wx(XP)
+     }
+ 
+     function VP(ee) {
+       return {
+         UP: ee.str(),
+         x: ee.long(),
+         y: ee.long(),
+         z: ee.long()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L697-L773` → after: `L1001-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1001-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1001-L1026) · [Before (L697-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L697-L773)

```diff
-     }(SO.g)
-   },
-   44046: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => aO,
-       d: () => KO,
-       e: () => QO,
-       g: () => yO,
-       j: () => zO,
-       k: () => eO,
-       m: () => jO,
-       p: () => YO,
-       t: () => WO,
-       u: () => RO
-     });
-     var TO = MO(3338),
- ... (61 more removed lines; see GitHub link above)
+     }
+ 
+     function FP(ee) {
+       return ee.wx(VP)
+     }
+ 
+     function SP(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           qN: ee.float(),
+           yN: ee.long(),
+           YN: ee.long()
+         }
+       }(ee)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L786-L790` → after: `L1031-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1031-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1031-L1039) · [Before (L786-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L786-L790)

```diff
-       var DO;
-       if (PO = OO, null !== OO) {
-         null === (DO = OO.K3) || void 0 === DO || DO.call(OO, AO);
-         for (const [DO, MO] of xO) UO(OO, DO, MO);
-         xO.clear()
+       return 0 === ee.index(2) ? null : function(ee) {
+         return ee.wx(ZP)
+       }(ee)
+     }
+ 
+     function KP(ee) {
+       return {
+         fP: ee.str(),
+         IP: jP(ee)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L794-L795` → after: `L1043-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1043-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1043-L1047) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L794-L795)

```diff
-     function UO(OO, DO, MO) {
-       pO.has(DO) && void 0 !== OO.i9 ? OO.i9(DO, MO) : OO.J3(DO, MO)
+     function zP(ee) {
+       return {
+         blockName: ee.str(),
+         frequency: ee.float()
+       }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L798-L799` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1050-L1051) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L798-L799)

```diff
-     function sO(OO, DO) {
-       PO ? UO(PO, OO, DO) : xO.set(OO, DO)
+     function WP(ee) {
+       return ee.wx(zP)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L803-L810` → after: `L1055-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1055-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1055-L1060) · [Before (L803-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L803-L810)

```diff
-       const DO = pO.get(OO);
-       void 0 === DO || DO.decoding || (DO.decoding = !0, EO(DO.bytes, DO.url, DO.orientation).then((MO => {
-         DO.decoding = !1, pO.get(OO) === DO ? (DO.failures = 0, sO(OO, MO)) : MO.close()
-       }), (MO => {
-         DO.decoding = !1, DO.failures++, 1 === DO.failures && console.warn(`shellImages: decoding image ${OO} again failed; trying again until it decodes`, MO), setTimeout((() => {
-           AO(OO)
-         }), Math.min(uO * 2 ** (DO.failures - 1), kO))
-       })))
+       return {
+         sN: ee.str(),
+         QN: ee.str(),
+         frequency: ee.float(),
+         xN: WP(ee)
+       }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L813-L815` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1063-L1064) · [Before (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L813-L815)

```diff
-     function RO() {
-       var OO;
-       return "function" === typeof(null === (OO = PO) || void 0 === OO ? void 0 : OO.pDO)
+     function DP(ee) {
+       return ee.wx(kP)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L818-L822` → after: `L1067-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1067-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1067-L1075) · [Before (L818-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L818-L822)

```diff
-     function jO(OO, DO, MO) {
-       const TO = PO;
-       if (void 0 === (null === TO || void 0 === TO ? void 0 : TO.pDO)) return null;
-       const SO = XO++;
-       return TO.pDO(SO, DO, MO, OO), SO
+     function JP(ee) {
+       return {
+         blockName: ee.str(),
+         radius: ee.long(),
+         hN: ee.long(),
+         oP: ee.long(),
+         gP: ee.long(),
+         uN: ee.float()
+       }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L826-L827` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1079) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L826-L827)

```diff
-       const DO = XO++;
-       return sO(DO, OO), DO
+       return ee.wx(JP)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L829-L884` → after: `L1081-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1081-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1081-L1090) · [Before (L829-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L829-L884)

```diff
-     async function yO(OO, DO) {
-       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.F,
-         SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
-         HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       if (HO && "string" === typeof DO && function() {
-           if (null === ZO) {
-             if ("undefined" === typeof window) return !1;
-             let OO = new URLSearchParams(window.location.search).get("labAtlasReuse");
-             if (null === OO) try {
-               OO = window.localStorage.getItem("labAtlasReuse")
-             } catch {}
-             ZO = "off" !== OO
-           }
-           return ZO
-         }()) {
-         const TO = function(OO, DO, MO, TO) {
- ... (40 more removed lines; see GitHub link above)
+ 
+     function pP(ee) {
+       return {
+         oP: ee.long(),
+         gP: ee.long(),
+         GP: ee.long(),
+         rP: ee.bool(),
+         BP: KP(ee),
+         tN: DP(ee),
+         LN: vP(ee)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L888-L890` → after: `L1094-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1094-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1094-L1104) · [Before (L888-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L888-L890)

```diff
-     function YO(OO, DO) {
-       const MO = CO.get(DO);
-       void 0 !== MO && (!MO.holders.delete(OO) || MO.holders.size > 0) || fO(DO)
+     function AP(ee) {
+       return ee.wx(pP)
+     }
+ 
+     function nP(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           name: ee.str(),
+           VN: Ae(ee)
+         }
+       }(ee)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L894-L895` → after: `L1108-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1108-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1108-L1113) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L894-L895)

```diff
-       const DO = CO.get(OO);
-       void 0 !== DO && DO.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${OO} is shared: releaseHeldImage releases it once its last holder does`) : fO(OO)
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           terrain: nP(ee),
+           FN: vP(ee)
+         }
+       }(ee)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L899-L904` → after: `L1117-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1117-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/352.js#L1117-L1122) · [Before (L899-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/352.js#L899-L904)

```diff
-       var DO;
-       const MO = CO.get(OO);
-       void 0 !== MO && (CO.delete(OO), wO.get(MO.key) === MO && wO.delete(MO.key)), pO.delete(OO);
-       const TO = xO.get(OO);
-       if (TO) return TO.close(), void xO.delete(OO);
-       null === (DO = PO) || void 0 === DO || DO.G9(OO)
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           layers: AP(ee),
+           HN: UP(ee)
+         }
+       }(ee)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L4)

```diff
-   44006: (OO, DO, MO) => {
+   44e3: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L6) · [Before (L6-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L20)

```diff
-       e: () => SO,
-       h: () => HO
-     });
-     let TO = Number.NEGATIVE_INFINITY;
- 
-     function SO() {
-       TO = performance.now()
-     }
- 
-     function HO(OO, DO) {
-       return DO - TO <= OO
-     }
-   },
-   43978: (OO, DO, MO) => {
-     MO.d(DO, {
+       b: () => Ye,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L23-L32` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L9-L19) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L23-L32)

```diff
-     const TO = {
-       stop: () => TO,
-       fade: () => TO,
-       rate: () => TO,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => TO,
-       setPannerAttr: () => TO,
-       setPosition: () => TO,
-       setMuffle: () => TO
+     var Me = Ne(3070),
+       qe = Ne(767);
+ 
+     function ye(ee, Pe) {
+       return null !== ee.gameSource && (0, Me.n)(Pe, ee.gameSource)
+     }
+ 
+     function Ye(ee, Pe) {
+       if (null === ee.gameSource || "" === ee.gameSource || null === Pe) return !0;
+       const Ne = (0, qe.h)(Pe) ? (0, qe.w)(Pe) : null;
+       return null !== Ne && ye(ee, Ne)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L35-L80` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L22) · [Before (L35-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L35-L80)

```diff
-   44009: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => QO,
-       f: () => aO,
-       g: () => kO
-     });
-     var TO = MO(7740),
-       SO = MO(4205),
-       HO = MO(7615);
-     let IO = !1,
-       uO = !1;
- 
-     function kO(OO) {
-       IO = !0;
-       try {
-         OO()
- ... (30 more removed lines; see GitHub link above)
+   43951: (ee, Pe, Ne) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L84` → after: `L26-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L26-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L26-L93) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L84)

```diff
-     const TO = 2e3
+     var Me = Ne(746),
+       qe = Ne(43960),
+       ye = Ne(41562);
+     async function Ye(ee) {
+       const Pe = await (0, qe.g)({
+         Helmet: Ne(43962),
+         Chestplate: Ne(43965),
+         Gauntlets: Ne(43970),
+         Leggings: Ne(43974),
+         Boots: Ne(43978)
+       } [Me.b[ee]]);
+       try {
+         return (0, ye.t)(Pe)
+       } finally {
+         Pe.close()
+       }
+ ... (52 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L86` → after: `L95-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L95-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L95-L390) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L86)

```diff
-   44111: (OO, DO, MO) => {
+   43879: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(1033),
+       qe = Ne(1024),
+       ye = Ne(5984);
+     const Ye = new class {
+       constructor(ee) {
+         this.deps = ee, this.enabled = void 0, this.restoredCount = 0
+       }
+       beforeFrame(ee, Pe) {
+         this.enabled ??= this.deps.on();
+         const Ne = this.enabled && this.restoredCount < 3 && this.deps.hidden(Pe),
+           {
+             L_: Me
+ ... (280 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L90` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L394-L395) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L90)

```diff
-       i: () => SO
+       g: () => xe,
+       h: () => Ye
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L92` → after: `L397-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L397-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L397-L498) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L92)

```diff
-     let TO = null;
+     var Me = Ne(43948),
+       qe = Ne(41553);
+     const ye = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(ee) {
+         this.change((() => {
+           this.page = ee
+         }))
+       }
+       setSessionFiles(ee) {
+         const Pe = void 0 !== this.session && void 0 === ee;
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L95` → after: `L501-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L501-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L501-L530) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L95)

```diff
-       TO = OO
+       const Pe = [Me.i.ArmourAtlas, Me.i.LifeformAtlas, Me.i.GroupAtlas, Me.i.BlockImage, Me.i.Particle];
+       ee.reload(Pe, (ee => {
+         switch (ee.kind) {
+           case Me.i.Particle:
+             return ee.index === Me.j.Item;
+           case Me.i.LifeformAtlas:
+             return ee.word !== Qe;
+           default:
+             return !0
+         }
+       }))
+     }
+   },
+   43864: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Me,
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L99-L104` → after: `L534-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L534-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L534-L563) · [Before (L99-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L99-L104)

```diff
-       TO === OO && (TO = null)
-     }
- 
-     function IO() {
-       var OO;
-       null === (OO = TO) || void 0 === OO || OO()
+       le((() => {
+         window.location.replace(ee(window.location.href))
+       }))
+     }
+ 
+     function te(ee) {
+       Promise.resolve().then((() => Ne(114))).then((Pe => {
+         let {
+           currentUrl: Ne
+         } = Pe;
+         Ye((() => Ne.mergeSearchParamsInto(ee)))
+       }), (() => {
+         Ye((() => ee))
+       }))
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L107-L111` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L566) · [Before (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L107-L111)

```diff
-   43985: (OO, DO, MO) => {
-     function TO(OO, DO) {
-       if (!Object.prototype.hasOwnProperty.call(OO, DO)) throw new TypeError("attempted to use private field on non-instance");
-       return OO
-     }
+   43992: (ee, Pe, Ne) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L113-L118` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L568) · [Before (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L113-L118)

```diff
-       b: () => TO
-     })
-   },
-   43989: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => SO
+       d: () => ye
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L120-L124` → after: `L570-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L570-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/353.js#L570-L615) · [Before (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/353.js#L120-L124)

```diff
-     var TO = 0;
- 
-     function SO(OO) {
-       return "__private_" + TO++ + "_" + OO
-     }
+     var Me = Ne(44e3),
+       qe = Ne(43986);
+     const ye = new class {
+       constructor(ee) {
+         this.pack = ee, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ee.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(ee) {
+         if (void 0 === ee && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const Pe = this.inGame();
+         if (this.game = ee, this.update(), this.inGame() !== Pe)
+           for (const Ne of this.gameListeners) Ne()
+       }
+       inGame() {
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/354.js#L4)

```diff
-   44133: (OO, DO, MO) => {
+   43888: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/354.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/354.js#L6)

```diff
-       c: () => gO,
+       b: () => Se,
+       d: () => Re,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L8` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/354.js#L9-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/354.js#L8)

```diff
-       j: () => QO
+       j: () => Fe,
+       k: () => Ve,
+       n: () => Ze
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L10-L37` → after: `L13-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/354.js#L13-L30) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/354.js#L10-L37)

```diff
-     var TO = MO(2605),
-       SO = MO(1615),
-       HO = MO(43807),
-       IO = MO(43813),
-       uO = MO(43830);
-     const kO = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(OO) {
-         const DO = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const TO of OO.FH) {
- ... (12 more removed lines; see GitHub link above)
+     var Me = Ne(900),
+       qe = Ne(23),
+       ye = Ne(29),
+       Ye = Ne(5919),
+       te = Ne(1668),
+       le = Ne(38817),
+       se = Ne(979),
+       Qe = Ne(99),
+       xe = Ne(898);
+ 
+     function Re() {
+       var ee;
+       const Pe = (0, Ye.K)(),
+         Ne = function(ee, Pe) {
+           return {
+             sampleCount: ee.antiAliasing ? 4 : 1,
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L39-L93` → after: `L32-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L32-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/354.js#L32-L77) · [Before (L39-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/354.js#L39-L93)

```diff
-         }
-         for (const TO of OO.bH) {
-           const OO = this.members.get(TO);
-           var MO;
-           if (OO) this.members.delete(TO), DO.removed.push({
-             playerId: TO,
-             name: null !== (MO = OO.name) && void 0 !== MO ? MO : void 0
-           })
-         }
-         return DO
-       }
-       has(OO) {
-         return this.members.has(OO)
-       }
-       ids() {
-         return [...this.members.keys()]
- ... (39 more removed lines; see GitHub link above)
+         }(qe.d.get("clientEscMenuOptions"), Pe);
+       return Ne.sampleCount > 1 && (0, le.c)() && (Ne.sampleCount = 1), Ne.n = null !== (ee = (0, le.o)()) && void 0 !== ee ? ee : Ne.n, Me.h.includes((0, Qe.getSoftwareRenderer)()) && (Ne.sampleCount = 1, Ne.n = Math.max(Ne.n, (0, Ye.B)(xe.r.pixelScale, Pe))), Ne
+     }
+     let Le = null,
+       me = null;
+     const he = new Set;
+     let ue = null;
+ 
+     function He() {
+       for (const ee of he) ee()
+     }
+ 
+     function Xe() {
+       if (null === Le) {
+         const ee = document.createElement("div");
+         ee.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ee.setAttribute("aria-hidden", "true"), document.body.append(ee), me = ee, Le = new Ye.e(ee, He)
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L96-L274` → after: `L258-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L258-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/354.js#L258-L291) · [Before (L96-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/354.js#L96-L274)

```diff
-           added: SO,
-           removed: uO,
-           settingChanges: aO
-         } = kO.apply(DO),
-         QO = new Set;
-       for (const TO of aO)
-         for (const OO in TO.settings) QO.add(OO);
-       const LO = MO || SO.length > 0 || uO.length > 0;
-       (LO || QO.has("hideNameSeed")) && function() {
-         const OO = new Map;
-         for (const DO of kO.ids()) {
-           const MO = kO.getName(DO),
-             TO = kO.getSetting(DO, "hideNameSeed");
-           void 0 !== MO && void 0 !== TO && null !== TO && OO.set(MO, TO)
-         }
-         TO.d.replaceAll(OO)
- ... (163 more removed lines; see GitHub link above)
+           width: Qe,
+           height: Re
+         } = se,
+         Le = He++;
+       return Me && Qe * Re * 4 >= ((0, qe.i)() ? Ye : ye) && Xe.set(Le, {
+         bytes: le.slice(),
+         url: te,
+         orientation: Ne,
+         decoding: !1,
+         failures: 0
+       }), je(Le, se), {
+         id: Le,
+         width: Qe,
+         height: Re
+       }
+     }
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L9)

```diff
-   44206: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       iconPackKib: () => gO,
-       loadIconPack: () => kO,
-       packedBlockTexture: () => QO,
-       packedItemSprite: () => LO
+   43930: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => qe,
+       h: () => ye
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L11-L15` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/355.js#L9) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/355.js#L11-L15)

```diff
-     let TO = null,
-       SO = null,
-       HO = null;
-     const IO = new Map,
-       uO = new Set;
+     let Me = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L18-L55` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/355.js#L12) · [Before (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/355.js#L18-L55)

```diff
-       const OO = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return HO ??= (async () => {
-         const DO = await fetch(`${MO.p}${OO}`, {
-           priority: "low"
-         });
-         if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
-         const HO = await DO.blob(),
-           IO = new DataView(await HO.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           uO = JSON.parse(await HO.slice(4, 4 + IO).text());
-         let kO = 4 + IO;
-         const aO = OO => {
-             const DO = new Map;
-             for (const [MO, TO] of OO) DO.set(MO, {
-               start: kO,
-               end: kO + TO
-             }), kO += TO;
- ... (22 more removed lines; see GitHub link above)
+       Me = performance.now()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L59` → after: `L16-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L16-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/355.js#L16-L53) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/355.js#L59)

```diff
-       return aO("blocks", OO, DO)
+       return Pe - Me <= ee
+     }
+   },
+   43897: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Me
+     });
+     const Me = {
+       stop: () => Me,
+       fade: () => Me,
+       rate: () => Me,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => Me,
+       setPannerAttr: () => Me,
+       setPosition: () => Me,
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L63` → after: `L57-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L57-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/355.js#L57-L99) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/355.js#L63)

```diff
-       return aO("items", OO, DO)
+       if (Ye) return !1;
+       switch (ee) {
+         case Me.M.MouseDown:
+         case Me.M.MouseUp:
+         case Me.M.TouchStart:
+         case Me.M.TouchEnd:
+         case Me.M.TouchCancel:
+         case Me.M.TouchButton:
+           return !0;
+         case Me.M.KeyDown:
+         case Me.M.KeyUp:
+           return 0 === (Pe & qe.d.Repeat) && !(0, ye.g)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L67` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/355.js#L103-L123) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/355.js#L67)

```diff
-       return null === TO ? 0 : Math.round(TO.size / 1024)
+       var ee;
+       null === (ee = Me) || void 0 === ee || ee()
+     }
+   },
+   43904: (ee, Pe, Ne) => {
+     function Me(ee, Pe) {
+       if (!Object.prototype.hasOwnProperty.call(ee, Pe)) throw new TypeError("attempted to use private field on non-instance");
+       return ee
+     }
+     Ne.d(Pe, {
+       c: () => Me
+     })
+   },
+   43913: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => qe
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   44318: (OO, DO, MO) => {
+   44052: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Re,
+       f: () => le,
+       g: () => Qe
+     });
+     var Me = Ne(2645),
+       qe = Ne(1665),
+       ye = Ne(43694),
+       Ye = Ne(43698),
+       te = Ne(43713);
+     const le = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(ee) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/356.js#L148) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/356.js#L6)

```diff
-       default: () => TO
+       packetTapSource: () => Re
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L63` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/356.js#L150-L274) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L63)

```diff
-     const TO = {
-       welcome: MO.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: MO.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: MO.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: MO.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: MO.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: MO.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: MO.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: MO.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: MO.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: MO.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: MO.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: MO.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: MO.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: MO.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: MO.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var Me = Ne(2676),
+       qe = Ne(43666),
+       ye = Ne(7832),
+       Ye = Ne(44052),
+       te = Ne(41496),
+       le = Ne(23),
+       se = (Ne(1818), Ne(41968), Ne(7847));
+ 
+     function Qe(ee) {
+       const Pe = ee.host(),
+         Ne = [],
+         Me = [NaN, NaN, NaN];
+       let ye = Number.MAX_SAFE_INTEGER,
+         Ye = !1;
+       if (null !== Pe && void 0 !== Pe && Pe.isCoreRunning)
+         if (Pe.api.readPosition(Pe.api.localId, Me)) {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/357.js#L4)

```diff
-   44623: (OO, DO, MO) => {
+   44098: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/357.js#L6-L9) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/357.js#L6-L9)

```diff
-       AchievementsMenuBody: () => RO,
-       AchievementsTabLabel: () => CO,
-       AchievementsTabShown: () => sO,
-       default: () => KO
+       iconPackKib: () => Re,
+       loadIconPack: () => le,
+       packedBlockTexture: () => Qe,
+       packedItemSprite: () => xe
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L11-L64` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/357.js#L11-L15) · [Before (L11-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/357.js#L11-L64)

```diff
-     MO(41639);
-     var TO = MO(63),
-       SO = MO(383),
-       HO = MO(1357),
-       IO = MO(1489),
-       uO = MO(1960),
-       kO = MO(44265),
-       aO = MO(44258),
-       QO = MO(44630),
-       LO = MO(44636),
-       gO = MO(44670),
-       zO = MO(44643),
-       EO = MO(44673),
-       PO = MO(41666),
-       xO = MO(44691),
-       XO = MO(38727),
- ... (38 more removed lines; see GitHub link above)
+     let Me = null,
+       qe = null,
+       ye = null;
+     const Ye = new Map,
+       te = new Set;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L67-L91` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L18-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/357.js#L18-L43) · [Before (L67-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/357.js#L67-L91)

```diff
-       const OO = (0, aO.f)(),
-         DO = !0 === OO.hidden;
-       (0, TO.useEffect)((() => {
-         DO && HO.i.openPage(SO.s.SETTINGS)
-       }), [DO]);
-       const MO = (0, aO.j)(),
-         IO = (0, zO.e)(),
-         [kO] = (0, TO.useState)(xO.g);
-       (0, TO.useEffect)((() => {
-         (0, uO.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, xO.d)()
-       }), []);
-       const QO = (0, PO.j)(MO ? null : EO.i),
-         LO = (0, EO.m)("loaded" === QO.status ? QO.response : null, EO.e);
-       return MO || null !== LO.snapshot ? (0, pO.jsx)(RO, {
- ... (9 more removed lines; see GitHub link above)
+       const ee = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return ye ??= (async () => {
+         const Pe = await fetch(`${Ne.p}${ee}`, {
+           priority: "low"
+         });
+         if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
+         const ye = await Pe.blob(),
+           Ye = new DataView(await ye.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           te = JSON.parse(await ye.slice(4, 4 + Ye).text());
+         let le = 4 + Ye;
+         const se = ee => {
+             const Pe = new Map;
+             for (const [Ne, Me] of ee) Pe.set(Ne, {
+               start: le,
+               end: le + Me
+             }), le += Me;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L94-L113` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/357.js#L46-L55) · [Before (L94-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/357.js#L94-L113)

```diff
-     function UO(OO) {
-       let {
-         failed: DO
-       } = OO;
-       const {
-         t: MO
-       } = (0, IO.E)();
-       return (0, pO.jsx)(XO.b, {
-         className: "AchievementsMenu",
-         children: (0, pO.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, pO.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: DO && (0, pO.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: MO("achievements:loadFailed")
- ... (4 more removed lines; see GitHub link above)
+     function se(ee, Pe, Ne) {
+       if (null === Ne) return null;
+       const ye = `${ee}/${Pe}`;
+       if (null === Me || null === qe) return te.add(ye), Ne;
+       const le = Ye.get(ye);
+       if (void 0 !== le) return le;
+       const se = qe[ee].get(Pe);
+       if (void 0 === se || te.has(ye)) return Ne;
+       const Qe = URL.createObjectURL(Me.slice(se.start, se.end, "image/png"));
+       return Ye.set(ye, Qe), Qe
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L116-L128` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/357.js#L58-L59) · [Before (L116-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/357.js#L116-L128)

```diff
-     function sO(OO) {
-       let {
-         children: DO
-       } = OO;
-       const {
-         hidden: MO
-       } = (0, aO.f)();
-       return !0 === MO ? null : (0, pO.jsx)(pO.Fragment, {
-         children: DO
-       })
-     }
-     async function AO(OO) {
-       if (!kO.achievementClientState.setShowcase(OO)) throw new Error("The showcase request wasn't sent")
+     function Qe(ee, Pe) {
+       return se("blocks", ee, Pe)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L131-L193` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/357.js#L62-L63) · [Before (L131-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/357.js#L131-L193)

```diff
-     function RO(OO) {
-       let {
-         snapshot: DO,
-         canChange: MO,
-         saveShowcase: TO = (MO ? AO : null),
-         claims: SO = (MO ? ZO : null),
-         friends: HO,
-         openOnKey: uO = null,
-         tabsInMenuBar: kO = !0
-       } = OO;
-       const {
-         t: zO
-       } = (0, IO.E)(), EO = {
-         claims: SO,
-         saveShowcase: TO,
-         rarities: (0, aO.d)(),
- ... (47 more removed lines; see GitHub link above)
+     function xe(ee, Pe) {
+       return se("items", ee, Pe)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L197-L201` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/357.js#L67) · [Before (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/357.js#L197-L201)

```diff
-       return SO && performance.now() - SO.atMs < TO ? SO.key : null
-     }
- 
-     function uO() {
-       SO = null
+       return null === Me ? 0 : Math.round(Me.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/358.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/358.js#L4-L6)

```diff
-   44630: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => WD
+   44201: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       default: () => Me
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L1933-L2145` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/358.js#L9-L63) · [Before (L1933-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/358.js#L1933-L2145)

```diff
-         saveShowcase: uO.e,
-         claim: IO.c
-       },
-       LO = {
-         achAll: !0
-       };
- 
-     function gO(OO, DO) {
-       const [MO, IO] = (0, TO.useState)(null), uO = (0, TO.useRef)(OO);
-       (0, TO.useEffect)((() => {
-         uO.current = OO
-       }), [OO]);
-       const QO = (0, aO.e)(),
-         LO = (0, TO.useMemo)((() => {
-           var DO;
-           if (null === OO || void 0 === OO || !OO.achView || !OO.achAll) return null;
- ... (197 more removed lines; see GitHub link above)
+       welcome: Ne.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Ne.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Ne.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Ne.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Ne.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Ne.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Ne.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Ne.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Ne.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Ne.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Ne.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Ne.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Ne.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Ne.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Ne.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: Ne.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/359.js#L4)

```diff
-   44698: (OO, DO, MO) => {
+   44515: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/359.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/359.js#L6)

```diff
-       BloxdInformation: () => zO
+       AchievementsMenuBody: () => ze,
+       AchievementsTabLabel: () => Ve,
+       AchievementsTabShown: () => je,
+       default: () => Se
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L8-L16` → after: `L11-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L11-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/359.js#L11-L64) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/359.js#L8-L16)

```diff
-     var TO = MO(1489),
-       SO = MO(63),
-       HO = MO(96),
-       IO = MO(1940),
-       uO = MO(761),
-       kO = MO(1844),
-       aO = MO(1386);
-     const QO = (0, SO.lazy)((() => Promise.all([MO.e(189), MO.e(725)]).then((() => MO(9969))))),
-       LO = (0, SO.lazy)((() => MO.e(192).then((() => MO(9991)))));
+     Ne(41603);
+     var Me = Ne(64),
+       qe = Ne(449),
+       ye = Ne(1381),
+       Ye = Ne(1535),
+       te = Ne(1993),
+       le = Ne(44136),
+       se = Ne(44133),
+       Qe = Ne(44519),
+       xe = Ne(44527),
+       Re = Ne(44554),
+       Le = Ne(44531),
+       me = Ne(44556),
+       he = Ne(41622),
+       ue = Ne(44570),
+       He = Ne(38675),
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L19-L39` → after: `L67-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L67-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/359.js#L67-L110) · [Before (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/359.js#L19-L39)

```diff
-       return (0, aO.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, aO.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, aO.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, aO.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, aO.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, aO.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (5 more removed lines; see GitHub link above)
+       const ee = (0, se.c)(),
+         Pe = !0 === ee.hidden;
+       (0, Me.useEffect)((() => {
+         Pe && ye.h.openPage(qe.k.SETTINGS)
+       }), [Pe]);
+       const Ne = (0, se.g)(),
+         Ye = (0, Le.g)(),
+         [le] = (0, Me.useState)(ue.f);
+       (0, Me.useEffect)((() => {
+         (0, te.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, ue.b)()
+       }), []);
+       const Qe = (0, he.h)(Ne ? null : me.f),
+         xe = (0, me.h)("loaded" === Qe.status ? Qe.response : null, me.e);
+       return Ne || null !== xe.snapshot ? (0, Xe.jsx)(ze, {
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L41-L70` → after: `L112-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L112-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/359.js#L112-L168) · [Before (L41-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/359.js#L41-L70)

```diff
-         }), (0, aO.jsx)("p", {
-           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
-         }), (0, aO.jsx)("p", {
-           children: (0, aO.jsx)("b", {
-             children: "Q: Can I remain anonymous?"
-           })
-         }), (0, aO.jsx)("p", {
-           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
-         }), (0, aO.jsx)("p", {
-           children: (0, aO.jsx)("b", {
-             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
-           })
-         }), (0, aO.jsx)("p", {
-           children: "A: Typically, only the first reporter will receive the reward."
-         }), (0, aO.jsx)("p", {
-           children: (0, aO.jsx)("b", {
- ... (14 more removed lines; see GitHub link above)
+         })
+       })
+     }
+ 
+     function je(ee) {
+       let {
+         children: Pe
+       } = ee;
+       const {
+         hidden: Ne
+       } = (0, se.c)();
+       return !0 === Ne ? null : (0, Xe.jsx)(Xe.Fragment, {
+         children: Pe
+       })
+     }
+     async function Ke(ee) {
+ ... (41 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L73-L80` → after: `L176-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L176-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/359.js#L176-L193) · [Before (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/359.js#L73-L80)

```diff
-         }), (0, aO.jsx)("p", {
-           children: (0, aO.jsx)("b", {
-             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
-           })
-         }), (0, aO.jsx)("p", {
-           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
-         })]
-       })
+         })
+       })
+     }
+   },
+   44570: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => te,
+       f: () => Ye,
+       j: () => ye
+     });
+     const Me = 5e3;
+     let qe = null;
+ 
+     function ye(ee) {
+       qe = {
+         key: ee,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L84-L151` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/359.js#L197-L201) · [Before (L84-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/359.js#L84-L151)

```diff
-       const {
-         t: OO
-       } = (0, TO.E)(), [DO, MO] = (0, SO.useState)("partnersAndCredits"), zO = {
-         partnersAndCredits: {
-           title: HO.featureFlags.usePartnerLinks ? OO("homePage:partnersAndCredits") : OO("homePage:credits"),
-           content: (0, aO.jsxs)(aO.Fragment, {
-             children: [(0, aO.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: HO.featureFlags.usePartnerLinks ? OO("homePage:partnersAndCredits") : OO("homePage:credits")
-             }), HO.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: OO("homePage:bloxdIngameRules"),
-           content: (0, aO.jsxs)(aO.Fragment, {
-             children: [(0, aO.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       return qe && performance.now() - qe.atMs < Me ? qe.key : null
+     }
+ 
+     function te() {
+       qe = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L7)

```diff
-   44707: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       blankPhotoCode: () => kO,
-       reportBlankPhoto: () => aO
+   44519: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => pP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L9-L13` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L27) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/360.js#L9-L13)

```diff
-     var TO = MO(2386),
-       SO = MO(1624),
-       HO = MO(96),
-       IO = MO(915),
-       uO = MO(6862);
+     var Me = Ne(64),
+       qe = Ne(80),
+       ye = Ne(1373),
+       Ye = Ne.n(ye),
+       te = Ne(4456),
+       le = Ne(41616),
+       se = Ne(1535),
+       Qe = Ne(4525),
+       xe = Ne(38682),
+       Re = Ne(7086),
+       Le = Ne(44522),
+       me = Ne(44186),
+       he = Ne(1974),
+       ue = Ne(1847),
+       He = Ne(1874),
+       Xe = Ne(44527),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L15-L16` → after: `L29-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L29-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/360.js#L29-L114) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/360.js#L15-L16)

```diff
-     function kO(OO, DO, MO, TO, SO) {
-       return `${OO}-${DO}-${null===MO?"noloss":MO>=TO?"loss_photo":`loss_${(0,uO.f)(TO-MO)}`}-${SO}`
+     function Ze(ee, Pe) {
+       return null !== Pe && ee.achName.toLowerCase() === Pe.toLowerCase()
+     }
+     var je = Ne(5535),
+       Ke = Ne(4930),
+       ze = Ne(1458),
+       We = Ne(2225),
+       ke = Ne(44531),
+       De = Ne(1411);
+ 
+     function Je(ee) {
+       let {
+         friends: Pe,
+         achievementKey: Ne,
+         companion: qe
+       } = ee;
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L20-L24` → after: `L118-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L118-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/360.js#L118-L2145) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/360.js#L20-L24)

```diff
-       var aO, QO;
-       const LO = (0, HO.getOperatingSystem)(),
-         gO = "ios" === LO ? `ios_${(0,IO.b)()}` : LO,
-         zO = kO(null !== (aO = null === (QO = (0, SO.fb)().gameRender()) || void 0 === QO ? void 0 : QO.renderer) && void 0 !== aO ? aO : "unknown", gO, uO, MO, DO);
-       (0, TO.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${OO} times on ${(0,HO.getBrowserName)()}, then ${DO}`), zO)
+       return Me ? Ne ? ee("achievements:otherFriendsHaveOne") : ee("achievements:otherFriendsHaveMany", {
+         count: Pe
+       }) : Ne ? ee("achievements:friendsHaveOne") : ee("achievements:friendsHaveMany", {
+         count: Pe
+       })
+     }
+ 
+     function pe(ee) {
+       let {
+         friend: Pe
+       } = ee;
+       const Ne = (0, Me.useRef)(null);
+       return (0, Me.useEffect)((() => () => {
+         Ke.c.release(Ne)
+       }), []), (0, De.jsx)("button", {
+         ref: Ne,
+ ... (2012 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L8)

```diff
-   44901: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => aO,
-       d: () => kO,
-       h: () => uO
+   44577: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       BloxdInformation: () => Le
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L10-L3976` → after: `L8-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L8-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L83) · [Before (L10-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/361.js#L10-L3976)

```diff
-     var TO = MO(115);
-     const SO = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let HO = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       IO = SO;
-     new Map, new Map, new Map;
- 
-     function uO(OO) {
-       var DO;
-       return null !== (DO = (0, TO.e)(HO, OO)) && void 0 !== DO ? DO : null
-     }
- 
-     function kO(OO) {
-       var DO;
-       return null !== (DO = (0, TO.e)(IO, OO)) && void 0 !== DO ? DO : null
-     }
- 
- ... (3951 more removed lines; see GitHub link above)
+     var Me = Ne(1535),
+       qe = Ne(64),
+       ye = Ne(99),
+       Ye = Ne(1974),
+       te = Ne(846),
+       le = Ne(1874),
+       se = Ne(1411);
+     const Qe = (0, qe.lazy)((() => Promise.all([Ne.e(189), Ne.e(728)]).then((() => Ne(10139))))),
+       xe = (0, qe.lazy)((() => Ne.e(192).then((() => Ne(10157)))));
+ 
+     function Re() {
+       return (0, se.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, se.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (60 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L3978-L4954` → after: `L85-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L85-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/361.js#L85-L121) · [Before (L3978-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/361.js#L3978-L4954)

```diff
-         rootId: uO,
-         rot: aO
-       } = TO.j[IO].meta, LO = (DO, MO) => {
-         let TO = DO,
-           SO = 1;
-         for (let HO = wO(OO, TO, MO, uO, aO); HO && SO < QO; HO = wO(OO, TO, MO, uO, aO)) TO = HO, SO++;
-         return {
-           end: TO,
-           cells: SO
-         }
-       }, xO = LO(LO([DO, MO, HO], gO).end, EO).end, XO = LO(xO, zO).cells, [pO, , CO] = SO.y[aO][zO];
-       let ZO = 1;
-       OO: for (; ZO < QO; ZO++)
-         for (let DO = 0; DO < XO; DO++)
-           if (!wO(OO, [xO[0] + pO * DO, xO[1] - ZO + 1, xO[2] + CO * DO], PO, uO, aO)) break OO;
-       return {
- ... (961 more removed lines; see GitHub link above)
+         t: ee
+       } = (0, Me.D)(), [Pe, Ne] = (0, qe.useState)("partnersAndCredits"), Le = {
+         partnersAndCredits: {
+           title: ye.featureFlags.usePartnerLinks ? ee("homePage:partnersAndCredits") : ee("homePage:credits"),
+           content: (0, se.jsxs)(se.Fragment, {
+             children: [(0, se.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: ye.featureFlags.usePartnerLinks ? ee("homePage:partnersAndCredits") : ee("homePage:credits")
+             }), ye.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: ee("homePage:bloxdIngameRules"),
+           content: (0, se.jsxs)(se.Fragment, {
+             children: [(0, se.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4957-L5031` → after: `L124-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L124-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/361.js#L124-L151) · [Before (L4957-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/361.js#L4957-L5031)

```diff
- 
-     function JO(OO) {
-       var DO;
-       return null === OO || void 0 === OO ? null : null !== (DO = cO[OO]) && void 0 !== DO ? DO : null
-     }
-     const BO = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
-         }
-       },
-       mO = {
-         "Wood Hang Glider": {
-           ...BO,
-           physicsState: {
- ... (59 more removed lines; see GitHub link above)
+       return (0, se.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, se.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(Le).map((Me => (0, se.jsx)(Ye.Z, {
+             active: Pe === Me,
+             onClick: () => {
+               Ne(Me)
+             },
+             children: ee(Le[Me].title)
+           }, Me))), ye.featureFlags.usePartnerLinks && (0, se.jsx)(se.Fragment, {
+             children: (0, se.jsxs)(Ye.Z, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, se.jsx)(le.b, {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L12` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L7) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L12)

```diff
-   45565: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => LO,
-       i: () => TO,
-       l: () => aO,
-       m: () => SO,
-       n: () => IO,
-       q: () => uO,
-       t: () => kO
+   44582: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       blankPhotoCode: () => le,
+       reportBlankPhoto: () => se
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L14-L225` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/362.js#L9-L13) · [Before (L14-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/362.js#L14-L225)

```diff
-     const TO = 1.001,
-       SO = .501,
-       HO = .025,
-       IO = .75,
-       uO = .375,
-       kO = 1 - (1 - IO) / (1 - uO);
-     const aO = .08,
-       QO = 4;
- 
-     function LO() {
-       const OO = SO,
-         DO = HO,
-         MO = OO - DO / 2,
-         TO = (2 * OO - 2 * DO) / (2 * QO - 1),
-         IO = [];
-       for (const SO of [-MO, MO])
- ... (196 more removed lines; see GitHub link above)
+     var Me = Ne(2429),
+       qe = Ne(1668),
+       ye = Ne(99),
+       Ye = Ne(973),
+       te = Ne(6899);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L228-L267` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/362.js#L16) · [Before (L228-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/362.js#L228-L267)

```diff
-       return DO < EO.l || DO >= EO.l + EO.m || Math.floor(OO / EO.s) === Math.floor(TO / EO.s) && Math.floor(MO / EO.s) === Math.floor(SO / EO.s)
-     }
-     const xO = "Splitter",
-       XO = "Sorting Gate",
-       pO = new Set(EO.F),
-       wO = new Set([...EO.F, "Belt Loader", "Fast Loader", XO]),
-       CO = new Set(EO.p),
-       ZO = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 0, 1],
-         [0, 0, -1],
-         [0, 1, 0],
-         [0, -1, 0]
-       ];
- 
- ... (24 more removed lines; see GitHub link above)
+       return `${ee}-${Pe}-${null===Ne?"noloss":Ne>=Me?"loss_photo":`loss_${(0,te.i)(Me-Ne)}`}-${qe}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L271-L717` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/362.js#L20-L24) · [Before (L271-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/362.js#L271-L717)

```diff
-       return jO(OO(DO, MO, TO))
-     }
- 
-     function yO(OO, DO) {
-       return null !== DO ? (0, AO.e)(AO.n, OO, DO) : 1 === OO ? AO.n : `${AO.n}|meta|rot${OO}`
-     }
- 
-     function iO(OO, DO, MO, TO, SO) {
-       let {
-         rot: HO,
-         half: IO
-       } = SO;
-       const [uO, kO] = (0, AO.j)(HO, IO), aO = eO(OO, DO + uO, MO, TO + kO);
-       return null !== aO && aO.rot === HO && aO.half === AO.q[IO]
-     }
-     var YO = MO(9698);
- ... (431 more removed lines; see GitHub link above)
+       var se, Qe;
+       const xe = (0, ye.getOperatingSystem)(),
+         Re = "ios" === xe ? `ios_${(0,Ye.c)()}` : xe,
+         Le = le(null !== (se = null === (Qe = (0, qe.eb)().gameRender()) || void 0 === Qe ? void 0 : Qe.renderer) && void 0 !== se ? se : "unknown", Re, te, Ne, Pe);
+       (0, Me.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ee} times on ${(0,ye.getBrowserName)()}, then ${Pe}`), Le)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L4)

```diff
-   45415: (OO, DO, MO) => {
+   45104: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L6-L12)

```diff
-       e: () => XO,
-       h: () => zO,
-       j: () => LO,
-       l: () => uO,
-       o: () => wO,
-       r: () => kO,
-       v: () => gO
+       c: () => Re,
+       f: () => te
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L47` → after: `L9-L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9-L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L9-L3435) · [Before (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L14-L47)

```diff
-     var TO = MO(9680),
-       SO = MO(9579);
-     const HO = TO.n.map((OO => {
-         const DO = (0, TO.l)(OO.source, OO.reach).map((OO => SO.j[OO].id)),
-           MO = "water" === OO.family;
-         return Object.freeze({
-           name: OO.kind,
-           family: OO.family,
-           reach: OO.reach,
-           stepTicks: MO ? 5 : 10,
-           slopeDistance: MO ? 4 : 2,
-           sourceId: SO.j[OO.source].id,
-           fallingId: SO.j[(0, TO.i)(OO.source)].id,
-           flowingIds: Object.freeze(DO),
-           makesSources: "placedWater" === OO.kind,
-           stillId: SO.j[OO.still].id
- ... (18 more removed lines; see GitHub link above)
+     var Me = Ne(9764),
+       qe = Ne(9736),
+       ye = Ne(459),
+       Ye = Ne(6263);
+     const te = {
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+         }, {
+           block: "_Maple Door Top",
+           x: 0,
+           y: 1,
+           z: 0
+ ... (3411 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L50` → after: `L3438-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3438-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L3438-L3595) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L50)

```diff
-       return HO.find((DO => DO.name === OO))
+       return {
+         [`${ee} Banner`]: {
+           positions: [{
+             block: `${ee} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${ee} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+         },
+         [`${ee} Banner|meta|rot2|bot`]: {
+           positions: [{
+ ... (142 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L54` → after: `L3599-L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3599-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L3599-L3693) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L54)

```diff
-       return null === OO ? void 0 : IO.get(OO)
+       const Pe = (0, ye.Xb)(ee);
+       return {
+         [Pe]: {
+           positions: [{
+             block: Pe,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${Pe} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+           }, {
+             block: `_${Pe} Top Right`,
+             x: -1,
+ ... (79 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L62-L63` → after: `L3697-L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3697-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L3697-L3801) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L62-L63)

```diff
-       var DO, MO;
-       return null !== (DO = null === (MO = kO(OO)) || void 0 === MO ? void 0 : MO.kind.family) && void 0 !== DO ? DO : gO(OO)
+       const Pe = `_${ee} Back`,
+         Ne = `_${ee} Dish`;
+       return {
+         [ee]: {
+           positions: [{
+             block: ee,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: Pe,
+             x: 0,
+             y: 0,
+             z: -1
+           }, {
+             block: Ne,
+ ... (89 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L68` → after: `L3871-L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3871-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L3871-L3916) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L68)

```diff
-       return null === OO ? null : null !== (DO = QO.get(OO)) && void 0 !== DO ? DO : null
+       Pe || (Pe = {});
+       const Me = null !== (Ne = Pe.customAttributes) && void 0 !== Ne ? Ne : {};
+       var qe, ye, Ye;
+       "Gun" === (null === ee || void 0 === ee ? void 0 : ee.type) && (Me.shotsLeft = null !== (qe = null !== (ye = Me.shotsLeft) && void 0 !== ye ? ye : null === (Ye = Me.gunStats) || void 0 === Ye ? void 0 : Ye.clipSize) && void 0 !== qe ? qe : ee.clipSize);
+       if (Me.enchantmentTier && (Me.enchantmentTier = Me.enchantmentTier.toString()), Me.enchantments)
+         for (const xe in Me.enchantments) {
+           const ee = Me.enchantments[xe];
+           if ("number" !== typeof ee) {
+             const Pe = parseInt(ee);
+             isNaN(Pe) || Pe < 0 ? Me.enchantments[xe] = void 0 : Me.enchantments[xe] = Pe > 1e9 ? 1e9 : Pe
+           }
+         }
+       if (Me.enchantmentData)
+         for (const xe in Me.enchantmentData) {
+           const ee = Me.enchantmentData[xe];
+           if (!ee) continue;
+ ... (30 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L70` → after: `L3918-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3918-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L3918-L3922) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L70)

```diff
-     SO.j.Obsidian.id, SO.j["Messy Stone"].id;
+     const se = new Uint8Array(te - Ye + 1);
+     for (let je = Ye; je <= te; je++) se[je - Ye] = (0, qe.p)(Me.e[je].meta.metaStr);
+     const Qe = 64,
+       xe = Qe * Qe,
+       [Re, Le, me, he] = [0, 1, 2, 3];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L73` → after: `L3925-L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3925-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L3925-L3926) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L73)

```diff
-       return HO.filter((DO => DO.family === OO)).flatMap((OO => [OO.stillId, OO.sourceId, OO.fallingId, ...OO.flowingIds]))
+       var Pe, Ne;
+       return "string" === typeof(null === ee || void 0 === ee || null === (Pe = ee.persisted) || void 0 === Pe || null === (Ne = Pe.shared) || void 0 === Ne ? void 0 : Ne.text)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L78` → after: `L3930-L3932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3930-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L3930-L3932) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L78)

```diff
-       return DO && "water" === OO ? EO : 0
+       let [Ne, , Me] = Pe;
+       const [ye, , Ye] = qe.u[ee][Le];
+       return Ne * ye + Me * Ye
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L80-L94` → after: `L3934-L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3934-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L3934-L4589) · [Before (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L80-L94)

```diff
-     const xO = 64,
-       XO = 15,
-       pO = 128;
- 
-     function wO() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CO() + 1,
-         DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TO.e,
-         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.b;
-       const SO = new Uint8Array(OO);
-       for (const TO of HO) {
-         const HO = ("water" === TO.family ? 1 : 2) << 4,
-           kO = DO && "water" === TO.family ? pO : 0,
-           aO = HO | kO | PO(TO.family, DO);
-         for (const DO of [TO.stillId, TO.sourceId]) DO < OO && (SO[DO] = aO);
-         for (const DO of [TO.fallingId, ...TO.flowingIds]) DO < OO && (SO[DO] = MO ? HO | kO | xO | ("flowing" !== (uO = IO.get(DO)).state ? 0 : 2 + Math.round(12 * uO.distance / uO.kind.reach)) : aO)
+ 
+     function Xe(ee, Pe, Ne) {
+       return Ne[1] - Pe[1] || He(ee, Pe) - He(ee, Ne)
+     }
+ 
+     function de(ee, Pe, Ne, ye, te) {
+       var le;
+       let Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee(Pe[0], Pe[1], Pe[2]);
+       if (!(se[Qe - Ye] & 1 << Ne)) return null;
+       const [xe, Re, Le] = qe.u[te][Ne], me = [Pe[0] + xe, Pe[1] + Re, Pe[2] + Le], he = ee(me[0], me[1], me[2]), ue = null === (le = Me.e[he]) || void 0 === le ? void 0 : le.meta;
+       return (null === ue || void 0 === ue ? void 0 : ue.rootId) === ye && ue.rot === te && se[he - Ye] & 1 << (1 ^ Ne) ? me : null
+     }
+ 
+     function Ve(ee, Pe, Ne, ye) {
+       const Ye = ee(Pe, Ne, ye);
+       if (!le(Ye)) return null;
+ ... (640 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L97` → after: `L4935-L4980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4935-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L4935-L4980) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L97)

```diff
-       return SO
+       return null === ee || void 0 === ee ? null : null !== (Pe = Ge[ee]) && void 0 !== Pe ? Pe : null
+     }
+     const Be = {
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
+       },
+       Ce = {
+         "Wood Hang Glider": {
+           ...Be,
+           physicsState: {
+             type: Me.n.GLIDER,
+             tier: Me.i.WOOD
+           }
+ ... (30 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L100-L103` → after: `L4983-L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4983-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/363.js#L4983-L5006) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/363.js#L100-L103)

```diff
-     function CO() {
-       let OO = 0;
-       for (const DO of HO) OO = Math.max(OO, DO.stillId, DO.sourceId, DO.fallingId, ...DO.flowingIds);
-       return OO
+     function Oe(ee) {
+       return !ie(ee) && ee !== Me.n.SLEEPING
+     }
+   },
+   45251: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => ye,
+       h: () => Ye,
+       k: () => qe,
+       o: () => te
+     });
+     var Me = Ne(465);
+     const qe = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Ne(749).s.map((ee => `${ee} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
+       ye = ["Obby RPG"];
+ 
+     function Ye(ee) {
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L4)

```diff
-   45678: (OO, DO, MO) => {
+   45348: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L6` → after: `L6-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L6-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L6-L184) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L6)

```diff
-       c: () => ZO,
+       d: () => xe,
+       e: () => Me,
+       i: () => se,
+       l: () => qe,
+       p: () => Ye,
+       r: () => te,
+       u: () => le
+     });
+     const Me = 1.001,
+       qe = .501,
+       ye = .025,
+       Ye = .75,
+       te = .375,
+       le = 1 - (1 - Ye) / (1 - te);
+     const se = .08,
+       Qe = 4;
+ ... (163 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L9-L19` → after: `L187-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L187-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L187-L210) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L9-L19)

```diff
-     var TO = MO(43223),
-       SO = MO(43227),
-       HO = MO(43027),
-       IO = MO(43183),
-       uO = MO(43220),
-       kO = MO(43214),
-       aO = MO(43074),
-       QO = MO(43085),
-       LO = MO(43331),
-       gO = MO(43434),
-       zO = MO(43280);
+     var Me = Ne(9736),
+       qe = Ne(9776);
+     const ye = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0],
+       [0, -1, 0]
+     ];
+     var Ye = Ne(9792),
+       te = Ne(45249),
+       le = Ne(9787);
+     const se = {
+       1: [0, -1],
+       2: [-1, 0],
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L22-L45` → after: `L213-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L213-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L213-L250) · [Before (L22-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L22-L45)

```diff
-       let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const TO = DO.width,
-         SO = DO.height;
-       if (OO instanceof Float32Array) {
-         let DO = OO.byteLength / OO.BYTES_PER_ELEMENT;
-         const MO = new Uint8Array(DO);
-         for (; --DO >= 0;) {
-           let TO = OO[DO];
-           TO < 0 ? TO = 0 : TO > 1 && (TO = 1), MO[DO] = 255 * TO
-         }
-         OO = MO
-       }
-       const HO = document.createElement("canvas");
-       HO.width = TO, HO.height = SO;
-       const IO = HO.getContext("2d");
-       if (!IO) return null;
- ... (8 more removed lines; see GitHub link above)
+       return ee[0] === Pe[0] && ee[1] === Pe[1]
+     }
+ 
+     function Re(ee, Pe) {
+       return ee[0] * Pe[0] + ee[1] * Pe[1] === 0
+     }
+     const Le = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var me = Ne(9812);
+ 
+     function he(ee, Pe, Ne, Me, qe) {
+       return Pe < me.o || Pe >= me.o + me.q || Math.floor(ee / me.y) === Math.floor(Me / me.y) && Math.floor(Ne / me.y) === Math.floor(qe / me.y)
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L49-L54` → after: `L262-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L262-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L262-L304) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L49-L54)

```diff
-       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const TO = OO.getInternalTexture();
-       if (!TO) return null;
-       const SO = OO._readPixelsSync(DO, MO);
-       return SO ? EO(SO, OO.getSize(), TO.invertY) : null
+       var Pe, Ne;
+       const qe = null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.meta;
+       return (null === qe || void 0 === qe ? void 0 : qe.rootName) !== Ke.l ? null : {
+         rot: null !== (Ne = qe.rot) && void 0 !== Ne ? Ne : 1,
+         half: (0, Ke.h)(qe.rootName, qe.metaStr)
+       }
+     }
+ 
+     function ke(ee, Pe, Ne, Me) {
+       return We(ee(Pe, Ne, Me))
+     }
+ 
+     function De(ee, Pe) {
+       return null !== Pe ? (0, Ke.e)(Ke.l, ee, Pe) : 1 === ee ? Ke.l : `${Ke.l}|meta|rot${ee}`
+     }
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L56-L62` → after: `L306-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L306-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L306-L314) · [Before (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L56-L62)

```diff
-     async function xO(OO) {
-       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const TO = OO.getInternalTexture();
-       if (!TO) return null;
-       const SO = await OO.readPixels(DO, MO);
-       return SO ? EO(SO, OO.getSize(), TO.invertY) : null
+ 
+     function Ue(ee) {
+       let {
+         root: Pe,
+         rot: Ne,
+         open: qe,
+         hingeRight: ye
+       } = ee;
+       return ye ? (0, Me.h)((0, Ae.q)(Pe, Ne, qe)) : 1 !== Ne || qe ? (0, Me.h)(`${Pe}|meta|rot${Ne}|${qe?"open":"closed"}`) : (0, Me.h)(Pe)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L64-L66` → after: `L316-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L316-L320) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L64-L66)

```diff
-     var XO = MO(43667),
-       pO = MO(43247);
-     let wO = (() => {
+     const we = [new class {
+       constructor() {
+         this.reshapeOffsets = Le
+       }
+       handles(ee) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L68-L352` → after: `L322-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L322-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L322-L420) · [Before (L68-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L68-L352)

```diff
-         let DO, MO, EO, wO, CO, ZO, KO, UO, sO, AO, RO, jO, eO, yO = uO.e,
-           iO = [],
-           YO = [],
-           WO = [],
-           fO = [],
-           NO = [],
-           lO = [],
-           dO = [],
-           qO = [],
-           hO = [],
-           rO = [],
-           cO = [],
-           JO = [],
-           BO = [],
-           mO = [],
-           FO = [],
- ... (269 more removed lines; see GitHub link above)
+         return "Stairs" === (null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.model)
+       }
+       affects(ee) {
+         return this.handles(ee)
+       }
+       shape(ee, Pe, Ne, qe, ye) {
+         const Ye = this.stairsOf(ye),
+           te = this.cornerAt(ee, Pe, Ne, qe, Ye),
+           se = Ye.half === le.d.top ? "top" : "bot";
+         return (0, Me.h)(`${Me.e[ye].meta.rootName}|meta|rot${Ye.rot}|${se}${null===te?"":`|${te}`}`)
+       }
+       stairsOf(ee) {
+         const {
+           rot: Pe,
+           halfblockPlacement: Ne
+         } = Me.e[ee].meta;
+ ... (83 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L354-L536` → after: `L422-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L422-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L422-L522) · [Before (L354-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L354-L536)

```diff
-         }, (() => {
-           const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(yO[Symbol.metadata] ?? null) : void 0;
-           DO = [(0, SO.J)()], MO = [(0, SO.J)()], EO = [(0, SO.J)()], wO = [(0, SO.J)()], CO = [(0, SO.J)()], ZO = [(0, SO.J)()], KO = [(0, SO.J)()], UO = [(0, SO.J)()], sO = [(0, SO.J)()], AO = [(0, SO.J)()], RO = [(0, SO.J)()], jO = [(0, SO.J)()], eO = [(0, SO.J)()], (0, TO.j)( … [truncated]
-             kind: "getter",
-             name: "isBlocking",
-             static: !1,
-             private: !1,
-             access: {
-               has: OO => "isBlocking" in OO,
-               get: OO => OO.isBlocking
-             },
-             metadata: HO
-           }, null, iO), (0, TO.j)(null, null, DO, {
-             kind: "field",
-             name: "url",
-             static: !1,
- ... (167 more removed lines; see GitHub link above)
+           return (0, Me.h)((0, me.ab)(ye, !1))
+         }(ee, Pe, Ne, qe, le) : (0, Me.h)((0, me.O)(te, le, function(ee, Pe, Ne, qe, ye) {
+           const [Ye, te] = me.f[ye - 1], le = (ye, Ye) => function(ee, Pe, Ne) {
+             var qe;
+             const ye = null === (qe = Me.e[ee]) || void 0 === qe ? void 0 : qe.meta;
+             if (!ye) return !1;
+             const Ye = ye.rootName,
+               te = de.has(Ye) || Ze(ee);
+             if (!te && !Ve.has(Ye) && Ye !== ue) return !1;
+             const [le, se] = me.f[ye.rot - 1];
+             if (te && le === -Pe && se === -Ne) return !0;
+             if (Ve.has(Ye)) return le === Pe && se === Ne;
+             const Qe = Me.e[ee].name;
+             return (Ye === ue ? (0, me.Y)(Qe, le, se) : Ye === He ? [(0, me.P)(Qe, le, se)] : []).some((ee => {
+               let [Me, qe] = ee;
+               return Me === -Pe && qe === -Ne
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L538-L539` → after: `L524-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L524-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/364.js#L524-L717) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/364.js#L538-L539)

```diff
-     function ZO() {
-       CO || (CO = !0, (0, kO.d)("BABYLON.Texture", wO), pO.d._TextureParser = wO.Parse)
+     function Ee(ee, Pe, Ne, Me, qe) {
+       let ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       for (const te of we)
+         if (te.handles(qe)) return te.shape(ee, Pe, Ne, Me, qe, ye, Ye);
+       return qe
+     }
+ 
+     function Te(ee) {
+       for (const Me of we) {
+         var Pe, Ne;
+         if (Me.handles(ee)) return null !== (Pe = null === (Ne = Me.placedBy) || void 0 === Ne ? void 0 : Ne.call(Me, ee)) && void 0 !== Pe ? Pe : null
+       }
+       return null
+     }
+   },
+ ... (178 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L11` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L12) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L11)

```diff
-   46388: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       RESET_AFTER_PICK_MS: () => ZO,
-       chromiumMajorOf: () => XO,
-       pageGpuClass: () => pO,
-       resetStaleWebGpuOff: () => CO,
-       scheduleWebGpuOffReset: () => UO,
-       webGpuOffResetSkip: () => xO
+   45225: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => He,
+       d: () => Le,
+       h: () => xe,
+       j: () => te,
+       m: () => de,
+       n: () => le,
+       p: () => Re
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L13-L25` → after: `L14-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/365.js#L14-L47) · [Before (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/365.js#L13-L25)

```diff
-     var TO = MO(383),
-       SO = MO(2218),
-       HO = MO(897),
-       IO = MO(96),
-       uO = MO(761),
-       kO = MO(732),
-       aO = MO(741),
-       QO = MO(27),
-       LO = MO(720),
-       gO = MO(1e3),
-       zO = MO(994),
-       EO = MO(41373);
-     const PO = 134;
+     var Me = Ne(9840),
+       qe = Ne(9736);
+     const ye = Me.r.map((ee => {
+         const Pe = (0, Me.l)(ee.source, ee.reach).map((ee => qe.e[ee].id)),
+           Ne = "water" === ee.family;
+         return Object.freeze({
+           name: ee.kind,
+           family: ee.family,
+           reach: ee.reach,
+           stepTicks: Ne ? 5 : 10,
+           slopeDistance: Ne ? 4 : 2,
+           sourceId: qe.e[ee.source].id,
+           fallingId: qe.e[(0, Me.h)(ee.source)].id,
+           flowingIds: Object.freeze(Pe),
+           makesSources: "placedWater" === ee.kind,
+           stillId: qe.e[ee.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L28-L53` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/365.js#L50) · [Before (L28-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/365.js#L28-L53)

```diff
-       if (OO.override()) return "override";
-       if (OO.heldBack()) return "webgl_holdback";
-       const DO = OO.os();
-       if ("ios" === DO) return "ios";
-       if ("windows" === DO) {
-         const DO = OO.chromiumMajor();
-         if (null !== DO && DO <= PO) return "win_old_chromium"
-       }
-       if (!0 === OO.stored(LO.F)) return "intel_gen9";
-       const MO = OO.stored(LO.H);
-       if (!0 === MO || OO.oldIntelSeen()) return "old_intel";
-       const TO = OO.stored(LO.E);
-       if ("string" === typeof TO || !0 === TO) return "gpu_class_verdict";
-       if (!0 === OO.stored(LO.L)) return "webgl_family";
-       const SO = OO.gpuClass();
-       if (null === SO) return "unknown";
- ... (10 more removed lines; see GitHub link above)
+       return ye.find((Pe => Pe.name === ee))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L57-L65` → after: `L78-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L78-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/365.js#L78-L94) · [Before (L57-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/365.js#L57-L65)

```diff
-       const MO = null === DO || void 0 === DO ? void 0 : DO.find((OO => {
-         let {
-           brand: DO
-         } = OO;
-         return "Chromium" === DO
-       }));
-       if (void 0 !== MO) {
-         const OO = Number.parseInt(MO.version, 10);
-         return Number.isFinite(OO) ? OO : null
+       return Pe && "water" === ee ? me : 0
+     }
+     const ue = 64,
+       He = 15,
+       Xe = 128;
+ 
+     function de() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ve() + 1,
+         Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.g,
+         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.e;
+       const qe = new Uint8Array(ee);
+       for (const Me of ye) {
+         const ye = ("water" === Me.family ? 1 : 2) << 4,
+           le = Pe && "water" === Me.family ? Xe : 0,
+           se = ye | le | he(Me.family, Pe);
+         for (const Pe of [Me.stillId, Me.sourceId]) Pe < ee && (qe[Pe] = se);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L67-L69` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/365.js#L96-L97) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/365.js#L67-L69)

```diff
-       if (/\b(Firefox|FxiOS|Edge)\//.test(OO)) return null;
-       const TO = /\bChrome\/(\d+)/.exec(OO);
-       return null === TO ? null : Number.parseInt(TO[1], 10)
+       var te;
+       return qe
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L73-L138` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/365.js#L101-L103) · [Before (L73-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/365.js#L73-L138)

```diff
-       var OO;
-       const DO = (0, kO.n)();
-       return "windows" === (0, IO.getOperatingSystem)() ? null === DO ? null : (0, HO.u)(DO) : (0, HO.q)(null !== (OO = null === DO || void 0 === DO ? void 0 : DO.vendor) && void 0 !== OO ? OO : "")
-     }
-     const wO = 2592e6;
- 
-     function CO() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, EO.U)(),
-           heldBack: () => gO.g,
-           os: IO.getOperatingSystem,
-           chromiumMajor: () => {
-             var OO;
-             const DO = null === (OO = navigator.userAgentData) || void 0 === OO ? void 0 : OO.brands;
-             return XO(navigator.userAgent, DO)
-           },
- ... (50 more removed lines; see GitHub link above)
+       let ee = 0;
+       for (const Pe of ye) ee = Math.max(ee, Pe.stillId, Pe.sourceId, Pe.fallingId, ...Pe.flowingIds);
+       return ee
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   55472: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       default: () => TT
+   45456: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Fe,
+       g: () => de
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L72` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L9-L19) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L72)

```diff
-     var TO = MO(55478),
-       SO = MO(55528),
-       HO = MO(55532),
-       IO = MO(63),
-       uO = MO(80),
-       kO = MO(55542),
-       aO = MO(55551),
-       QO = MO(7698),
-       LO = MO(55554),
-       gO = MO(2558),
-       zO = MO(55562),
-       EO = MO(55583),
-       PO = MO.n(EO),
-       xO = MO(55536),
-       XO = MO(55538),
-       pO = MO(1951),
- ... (49 more removed lines; see GitHub link above)
+     var Me = Ne(43148),
+       qe = Ne(43155),
+       ye = Ne(42938),
+       Ye = Ne(43110),
+       te = Ne(43141),
+       le = Ne(43137),
+       se = Ne(43e3),
+       Qe = Ne(43007),
+       xe = Ne(43251),
+       Re = Ne(43347),
+       Le = Ne(43214);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L75-L116` → after: `L22-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L22-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L22-L45) · [Before (L75-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L75-L116)

```diff
-       const MO = [],
-         TO = [];
-       for (const [, IO] of OO) {
-         const OO = DO - IO.lastMoved < cO;
-         if (MO.push({
-             pos: IO.head,
-             decoration: eO.b.widget({
-               widget: new FO(IO.colour, IO.playerName, OO),
-               side: 1
-             })
-           }), IO.anchor !== IO.head) {
-           const OO = Math.min(IO.anchor, IO.head),
-             DO = Math.max(IO.anchor, IO.head);
-           TO.push({
-             from: OO,
-             to: DO,
- ... (26 more removed lines; see GitHub link above)
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Me = Pe.width,
+         qe = Pe.height;
+       if (ee instanceof Float32Array) {
+         let Pe = ee.byteLength / ee.BYTES_PER_ELEMENT;
+         const Ne = new Uint8Array(Pe);
+         for (; --Pe >= 0;) {
+           let Me = ee[Pe];
+           Me < 0 ? Me = 0 : Me > 1 && (Me = 1), Ne[Pe] = 255 * Me
+         }
+         ee = Ne
+       }
+       const ye = document.createElement("canvas");
+       ye.width = Me, ye.height = qe;
+       const Ye = ye.getContext("2d");
+       if (!Ye) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L176-L349` → after: `L49-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L49-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L49-L66) · [Before (L176-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L176-L349)

```diff
-       return OO.field(GO)
-     }
-     const DD = jO.y.define(),
-       MD = ["CodeLineFlash", "CodeLineFlashAgain"].map((OO => eO.b.line({
-         class: "CodeLineFlash",
-         attributes: {
-           style: `animation: ${OO} 1500ms ease-out`
-         }
-       }))),
-       TD = [jO.A.define({
-         create: () => eO.b.none,
-         update(OO, DO) {
-           let MO = OO.map(DO.changes);
-           for (const TO of DO.effects)
-             if (TO.is(DD)) {
-               const OO = MD[MO.iter().value === MD[0] ? 1 : 0];
- ... (158 more removed lines; see GitHub link above)
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Me = ee.getInternalTexture();
+       if (!Me) return null;
+       const qe = ee._readPixelsSync(Pe, Ne);
+       return qe ? me(qe, ee.getSize(), Me.invertY) : null
+     }
+     async function ue(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Me = ee.getInternalTexture();
+       if (!Me) return null;
+       const qe = await ee.readPixels(Pe, Ne);
+       return qe ? me(qe, ee.getSize(), Me.invertY) : null
+     }
+     var He = Ne(43561),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L351-L514` → after: `L68-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L68-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L68-L97) · [Before (L351-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L351-L514)

```diff
-         const MO = null !== (TO = OO.getChild("FunctionDeclaration")) && void 0 !== TO ? TO : OO.getChild("VariableDeclaration");
-         return MO ? QD(MO, DO) : []
-       }
-       if ("FunctionDeclaration" === OO.name || "VariableDeclaration" === OO.name) return OO.getChildren("VariableDefinition");
-       const SO = "ExpressionStatement" === OO.name ? null === (MO = OO.getChild("AssignmentExpression")) || void 0 === MO ? void 0 : MO.firstChild : null;
-       return "VariableName" === (null === SO || void 0 === SO ? void 0 : SO.name) ? [SO] : "MemberExpression" === (null === SO || void 0 === SO ? void 0 : SO.name) && "globalThis." === DO(SO.from, SO.from + 11) && SO.lastChild ? [SO.lastChild] : []
-     }
-     var LD = MO(42234);
-     const gD = 3e3;
- 
-     function zD(OO) {
-       return OO >= 10 ? 5 * Math.round(OO / 5) : Math.max(1, Math.round(OO))
-     }
- 
-     function ED(OO) {
-       return OO < 10 ? Math.round(10 * OO) / 10 : OO < 1e3 ? Math.round(OO) : 100 * Math.round(OO / 100)
- ... (148 more removed lines; see GitHub link above)
+         let Pe, Ne, me, de, Ve, Fe, Se, Ze, je, Ke, ze, We, ke, De = te.d,
+           Je = [],
+           ve = [],
+           pe = [],
+           Ae = [],
+           ne = [],
+           Ue = [],
+           we = [],
+           Ee = [],
+           Te = [],
+           oe = [],
+           ge = [],
+           Ge = [],
+           re = [],
+           Be = [],
+           Ce = [],
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L516-L717` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L99-L100) · [Before (L516-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L516-L717)

```diff
-         }))
-       }(SO, TO())
-     }
- 
-     function YD(OO) {
-       return eO.q.fromClass(class {
-         constructor(DO) {
-           this.view = DO, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = yD(DO.state.field(eD)), this.unsubscribe = OO.source.subscribe((() => {
-             this.refresh()
-           })), this.clock = window.setInterval((() => {
-             this.refresh()
-           }), AD)
-         }
-         refresh() {
-           let DO = iD(OO);
-           const MO = this.view.state.field(eD);
- ... (186 more removed lines; see GitHub link above)
+           get noMipmap() {
+             return this._noMipmap
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L719-L849` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L102-L103) · [Before (L719-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L719-L849)

```diff
-         }
-       }, {
-         dark: !1
-       }),
-       vD = qO.b.define([{
-         tag: qD.n.keyword,
-         color: "#a626a4"
-       }, {
-         tag: [qD.n.name, qD.n.deleted, qD.n.character, qD.n.propertyName, qD.n.macroName],
-         color: hD
-       }, {
-         tag: [qD.n.function(qD.n.variableName), qD.n.labelName],
-         color: "#4078f2"
-       }, {
-         tag: [qD.n.color, qD.n.constant(qD.n.name), qD.n.standard(qD.n.name)],
-         color: JD
- ... (115 more removed lines; see GitHub link above)
+           get mimeType() {
+             return this._mimeType
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L851-L909` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L105-L106) · [Before (L851-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L851-L909)

```diff
-         }
-       }(MO, OO, DO)))]
-     }
-     var TM = MO(42320);
-     const SM = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
-       HM = {
-         n: "\n",
-         t: "\t",
-         r: "\r"
-       };
- 
-     function IM(OO, DO) {
-       const MO = OO[DO];
-       let TO = "",
-         SO = !1,
-         HO = DO + 1;
- ... (43 more removed lines; see GitHub link above)
+           set isBlocking(ee) {
+             this._isBlocking = ee
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L911-L1095` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L108-L109) · [Before (L911-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L911-L1095)

```diff
-           const MO = SM.lastIndex,
-             TO = OO[MO],
-             uO = "'" === TO || '"' === TO || "`" === TO ? IM(OO, MO).text : "";
-           DO.push({
-             pos: HO,
-             line: SO,
-             literal: "" === uO ? null : uO
-           }), HO = MO
-         }
-       }
-       return {
-         code: OO,
-         logCalls: DO,
-         closingBrace: MO
-       }
-     }
- ... (169 more removed lines; see GitHub link above)
+           get isBlocking() {
+             return this._isBlocking
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1097-L1190` → after: `L111-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L111-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L111-L141) · [Before (L1097-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1097-L1190)

```diff
-         }(DO.ran, DO.changes, TO.line);
-         return SO ? [{
-           ...TO,
-           path: OO,
-           lineNow: MO.lineAt(SO.pos).number,
-           stale: SO.stale || DO.lostEdits
-         }] : []
-       }))
-     }
- 
-     function RM(OO) {
-       return JSON.stringify(OO.map((OO => {
-         let {
-           line: DO,
-           kind: MO,
-           anchor: TO,
- ... (78 more removed lines; see GitHub link above)
+           get invertY() {
+             return this._invertY
+           }
+           constructor(Pe, Ne, qe, Ye) {
+             let te, le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.TRILINEAR_SAMPLINGMODE,
+               se = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               xe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               Re = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               Le = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               me = arguments.length > 9 ? arguments[9] : void 0,
+               he = arguments.length > 10 ? arguments[10] : void 0,
+               ue = arguments.length > 11 ? arguments[11] : void 0,
+               Xe = arguments.length > 12 ? arguments[12] : void 0,
+               de = arguments.length > 13 ? arguments[13] : void 0;
+             super(Ne), this.url = ((0, Me.l)(this, Je), (0, Me.l)(this, ve, null)), this.uOffset = ((0, Me.l)(this, pe), (0, Me.l)(this, Ae, 0)), this.vOffset = ((0, Me.l)(this, ne), (0, Me.l)(this, Ue, 0)), this.uScale = ((0, Me.l)(this, we), (0, Me.l)(this, Ee, 1)), this.vScale … [truncated]
+             let Ve = !1,
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1192-L1258` → after: `L143-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L143-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L143-L159) · [Before (L1192-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1192-L1258)

```diff
-             return {
-               ...LO,
-               placed: AM(OO, LO, TO.doc)
-             }
-           },
-           update(DO, MO) {
-             let TO = DO;
-             MO.docChanged && (TO = {
-               ...TO,
-               changes: TO.changes.compose(MO.changes)
-             });
-             for (const OO of MO.effects)
-               if (OO.is(UM)) {
-                 const {
-                   runKey: DO,
-                   notes: SO
- ... (51 more removed lines; see GitHub link above)
+             if (!this.url && !Fe) return this._delayedOnLoad = Ke, void(this._delayedOnError = ze);
+             if (this._texture = Fe ?? this._getFromCache(this.url, te, le, this._invertY, Ve, this.isCube), this._texture)
+               if (this._texture.isReady) Qe.d.SetImmediate((() => Ke()));
+               else {
+                 const ee = this._texture.onLoadedObservable.add(Ke);
+                 this._texture.onErrorObservable.add((Pe => {
+                   ze(Pe.message, Pe.exception), this._texture?.onLoadedObservable.remove(ee)
+                 }))
+               }
+             else if (Ze && Ze.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Ke, this._delayedOnError = ze;
+             else {
+               try {
+                 this._texture = je.createTexture(this.url, te, this._invertY, Ze, le, Ke, ze, this._buffer, void 0, this._format, this._forcedExtension, he, ue, Xe, Ve)
+               } catch (We) {
+                 throw ze("error loading", We), We
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1261-L1344` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L162-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L162-L170) · [Before (L1261-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1261-L1344)

```diff
-         }, IO.set(OO, DO)), DO
-       }
-       const kO = eO.q.fromClass(class {
-         constructor(OO) {
-           this.view = OO, this.eS = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = OO => {
-             const DO = this.view.state.field(HO).openLine;
-             this.view.dispatch({
-               effects: sM.of(DO === OO ? null : OO)
-             })
-           }, this.eS = this.chips(), this.unsubscribe = MO.subscribe((() => {
-             this.schedule()
-           }))
-         }
-         update(DO) {
-           const MO = DO.state.field(HO);
-           (DO.docChanged || DO.viewportChanged || DO.startState.field(HO) !== MO) && (this.eS = this.chips()), DO.docChanged && this.schedule(), SO.set(OO, MO)
- ... (68 more removed lines; see GitHub link above)
+           updateURL(ee) {
+             let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               Ne = arguments.length > 2 ? arguments[2] : void 0,
+               Me = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.W4().markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, this._buffer = Pe, this._forcedExtension = Me, this.delayLoadState = 4;
+             const qe = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               qe ? qe() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ne && Ne()
+             }, this.delayLoad()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1346-L1426` → after: `L172-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L172-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L172-L177) · [Before (L1346-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1346-L1426)

```diff
-         }
-       })]
-     }
-     var iM = MO(42293);
- 
-     function YM(OO, DO, MO) {
-       const TO = MO || "\n",
-         SO = OO.getSourceFile(DO);
-       (null === SO || void 0 === SO ? void 0 : SO.text) !== TO && (SO && OO.deleteFile(DO), OO.createFile(DO, TO))
-     }
-     const WM = new WeakMap;
- 
-     function fM(OO, DO) {
-       let MO;
-       const TO = new Map;
-       return SO => {
- ... (65 more removed lines; see GitHub link above)
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const ee = this.W4();
+             if (!ee) return;
+             let Pe = this.url;
+             !Pe && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Pe = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Pe, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1428-L1436` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L179-L180) · [Before (L1428-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1428-L1436)

```diff
-         })), MO
-       }
-     };
-     class lM {
-       constructor() {
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((OO => {
-           for (const TO of OO) {
-             var DO, MO;
-             if (TO.isIntersecting) null === (DO = this.observer) || void 0 === DO || DO.unobserve(TO.target), null === (MO = this.callbacks.get(TO.target)) || void 0 === MO || MO()
+           _prepareRowForTextureGeneration(ee, Pe, Ne, Me) {
+             ee *= this._cachedUScale, Pe *= this._cachedVScale, ee -= this.uRotationCenter * this._cachedUScale, Pe -= this.vRotationCenter * this._cachedVScale, Ne -= this.wRotationCenter, Ye.q.TransformCoordinatesFromFloatsToRef(ee, Pe, Ne, this._rowGenerationMatrix, Me), Me.x  … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1438-L1528` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L182-L189) · [Before (L1438-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1438-L1528)

```diff
-         })), this.whenVisible = (OO, DO) => {
-           this.observer ? (this.callbacks.set(OO, DO), this.observer.observe(OO)) : DO()
-         }
-       }
-       disconnect() {
-         var OO;
-         null === (OO = this.observer) || void 0 === OO || OO.disconnect()
-       }
-     }
-     var dM = MO(1386);
-     const qM = new Set(["(", "{", "[", "<"]),
-       hM = new Set([")", "}", "]", ">"]),
-       rM = {
-         text: "var(--codeTooltipText, white)",
-         parameterName: "var(--codeTooltipParameterName, orange)",
-         parameter: "var(--codeTooltipParameter, cyan)",
- ... (75 more removed lines; see GitHub link above)
+           getTextureMatrix() {
+             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+             if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ee === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && t … [truncated]
+             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ee, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
+             const Pe = this.W4();
+             if (!Pe) return this._cachedTextureMatrix;
+             const Ne = this._cachedIdentity3x2;
+             return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Ne !== this._cachedIdentity3x2 && Pe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedTextureMatrix
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1530-L1609` → after: `L191-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L191-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L191-L196) · [Before (L1530-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1530-L1609)

```diff
-         }
-       }
-     }
- 
-     function GM(OO, DO, MO) {
-       return TO => {
-         var SO;
-         if (!DO) return [];
-         const HO = null === (SO = TO.selection.nL[0]) || void 0 === SO ? void 0 : SO.head;
-         if (void 0 === HO) return [];
-         const IO = OO.languageService.getSignatureHelpItems(MO, HO, {});
-         if (!IO || !IO.items.length) return [];
-         const uO = IO.applicableSpan.start - IO.items[0].prefixDisplayParts.map((OO => OO.text)).join("").length,
-           kO = IO.applicableSpan.start,
-           aO = TO.doc.lineAt(HO),
-           QO = aO.from,
- ... (64 more removed lines; see GitHub link above)
+           getReflectionTextureMatrix() {
+             const Pe = this.W4();
+             if (!Pe) return this._cachedReflectionTextureMatrix;
+             if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
+               if (this.coordinatesMode !== ee.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
+               if (this._cachedReflectionProjectionMatrixId === Pe.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1611-L1726` → after: `L198-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L198-L208) · [Before (L1611-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1611-L1726)

```diff
-           })
-         }
-         return [{
-           pos: IO,
-           end: uO,
-           above: !0,
-           create: bM(kO)
-         }]
-       }
-     }
-     const OT = {
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
- ... (100 more removed lines; see GitHub link above)
+             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Ye.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Ye.c.Zero());
+             const Ne = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
+               case ee.PLANAR_MODE:
+                 Ye.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
+                 break;
+               case ee.PROJECTION_MODE: {
+                 Ye.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+                 const ee = Pe.getProjectionMatrix();
+                 this._cachedReflectionProjectionMatrixId = ee.updateFlag, ee.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
+                 break
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1729-L1778` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L213) · [Before (L1729-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1729-L1778)

```diff
-           } else HO.set(tM, MO || "\n"), IO.push(tM);
-           HO.set("/globals.d.ts", OO ? aO.d : kO.b), HO.set("/lib.d.ts", LO.b), IO.push("/globals.d.ts", "/lib.d.ts");
-           const uO = zO.b(HO),
-             gO = zO.d(uO, IO, PO(), SO);
-           LD({
-             RL: gO,
-             fsMap: HO
-           })
-         }()
-       }), []), (0, IO.useEffect)((() => {
-         var OO, TO;
-         if (!QD || !DO) return;
-         const {
-           RL: SO,
-           fsMap: HO
-         } = QD;
- ... (34 more removed lines; see GitHub link above)
+             return Ne && Pe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedReflectionTextureMatrix
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1780-L1815` → after: `L215-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L215-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L215-L230) · [Before (L1780-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1780-L1815)

```diff
-         }), !0
-       })), () => {
-         xD.current = null, CD.current = null, SD(null)
-       })), [SD, OD]);
-       const fD = DO ? OD ? null : null !== GO && void 0 !== GO ? GO : CO.d : bD.c,
-         ND = HD(xD, fD);
-       kD(xD, EO), (0, UO.f)("FormatCode", (() => {
-         if (!QD || !xD.current || OD) return;
-         const {
-           RL: OO,
-           fsMap: MO
-         } = QD, TO = OO.getSourceFile(WD).getFullText();
-         let SO = 0;
-         if (DO && bO)
-           for (const [DO, uO] of Object.entries(bO)) DO !== (null !== GO && void 0 !== GO ? GO : CO.d) && (SO += uO.length);
-         const HO = function(OO, DO, MO, TO, SO) {
- ... (20 more removed lines; see GitHub link above)
+           clone() {
+             const Pe = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return Xe.e.Clone((() => new ee(this._texture ? this._texture.url : null, this.W4(), Pe)), this)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1817-L1856` → after: `L232-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L232-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L232-L254) · [Before (L1817-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1817-L1856)

```diff
-         }), YM(OO, WD, IO), uO(IO))
-       }));
-       const lD = (0, IO.useMemo)((() => {
-         if (!QD) return [];
-         const {
-           RL: OO,
-           fsMap: MO
-         } = QD;
-         ! function(OO, DO, MO, TO) {
-           if (OO.getSourceFile(MO)) return;
-           const SO = TO || "\n";
-           DO.set(MO, SO), OO.createFile(MO, SO)
-         }(OO, MO, WD, (OD ? AD.current : sD.current) || "\n");
-         const IO = DO && vM(OD ? null !== DD && void 0 !== DD ? DD : "index.ts" : GO),
-           uO = [(0, SO.c)({
-             jsx: !1,
- ... (24 more removed lines; see GitHub link above)
+           serialize() {
+             const Pe = this.name;
+             ee.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+             const Ne = super.serialize(ee._SerializeInternalTextureUniqueId);
+             if (!Ne) return null;
+             if (ee.SerializeBuffers || ee.ForceSerializeBuffers)
+               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Ne.base64String = this._buffer, Ne.name = Ne.name.replace("data:", "");
+               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+               const ee = this.mimeType || "image/png";
+               Ne.base64String = `data:${ee};base64,${(0,Le.g)(this._buffer)}`
+             } else(ee.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Ne.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? he(this) : ue(this));
+             return Ne.invertY = this._invertY, Ne.samplingMode = this.samplingMode, Ne._creationFlags = this._creationFlags, Ne._useSRGBBuffer = this._useSRGBBuffer, ee._SerializeInternalTextureUniqueId && (Ne.internalTextureUniqueId = this._texture?.uniqueId), Ne.internalTexture … [truncated]
+           }
+           getClassName() {
+             return "Texture"
+           }
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1858-L1867` → after: `L256-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L256-L266) · [Before (L1858-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1858-L1867)

```diff
-           }), ...nO, ...TD, HO.d.lineWrapping, HO.o.define({
-             create: GM(OO, FO, WD),
-             update(DO, MO) {
-               const TO = MO.effects.some((OO => OO.is(DT)));
-               return MO.docChanged || MO.selection || TO ? (YM(OO, WD, MO.state.doc.toString()), GM(OO, FO, WD)(MO.state)) : DO
-             },
-             provide: OO => HO.w.computeN([OO], (DO => DO.field(OO)))
-           }), (0, HO.u)(nM(OO, WD)), (0, XO.f)(VM(DO, OO, WD)), HO.q.fromClass(class {
-             constructor(OO) {
-               this.view = OO, this.searchPanel = null
+             if (Pe.isCube && !Pe.isRenderTarget) return ee._CubeTextureParser(Pe, Ne, Me);
+             const qe = void 0 !== Pe.internalTextureUniqueId;
+             if (!Pe.name && !Pe.isRenderTarget && !qe) return null;
+             let ye;
+             if (qe) {
+               const ee = Ne.IH().getLoadedTexturesCache();
+               for (const Ne of ee)
+                 if (Ne.uniqueId === Pe.internalTextureUniqueId) {
+                   ye = Ne;
+                   break
+                 }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1869-L1875` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L268-L271) · [Before (L1869-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1869-L1875)

```diff
-             update(OO) {
-               const DO = OO.view.dom.querySelector(".cm-search");
-               if (DO !== this.searchPanel) {
-                 if (this.searchPanel = DO, !this.searchPanel) return;
-                 this.searchPanel.addEventListener("keydown", (OO => {
-                   "Escape" === OO.key && (0, xO.c)(this.view), OO.stopPropagation()
-                 }))
+             const Ye = ee => {
+               if (ee && ee._texture && (ee._texture._cachedWrapU = null, ee._texture._cachedWrapV = null, ee._texture._cachedWrapR = null), Pe.samplingMode) {
+                 const Ne = Pe.samplingMode;
+                 ee && ee.samplingMode !== Ne && ee.updateSamplingMode(Ne)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1877-L1987` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L273-L277) · [Before (L1877-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1877-L1987)

```diff
-             }
-           })];
-         var kO;
-         DO && !OD && yD && uO.push((kO = {
-           source: fO.f,
-           now: Date.now,
-           translate: pD,
-           plainWords: wD
-         }, [eD.init((() => iD(kO))), YD(kO), dD(kO)])), ID && !OD && uO.push(MM(DO ? null !== GO && void 0 !== GO ? GO : CO.d : bD.c, uD)), aD && !OD && uO.push(yM(DO ? null !== GO && void 0 !== GO ? GO : CO.d : bD.c, {
-           errors: RD,
-           logs: jD
-         }, aD));
-         const aO = XD.current;
-         if (aO && !OD) {
-           uO.push(... function(OO, DO, MO, TO, SO) {
-             let HO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
- ... (95 more removed lines; see GitHub link above)
+               if (ee && Pe.animations)
+                 for (let Ne = 0; Ne < Pe.animations.length; Ne++) {
+                   const Me = Pe.animations[Ne],
+                     qe = (0, le.d)("BABYLON.Animation");
+                   qe && ee.animations.push(qe.Parse(Me))
```
