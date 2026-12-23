# Changed — Bundle Modifications Report (Part 036 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `36 / 99` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 28. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L862-L864` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L372-L376) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: Gk,
-               unsentEntries: Qk
+             return 1 === GV.registrationStatus ? {
+               installationEntry: GV,
+               registrationPromise: kG(VV)
+             } : {
+               installationEntry: GV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L866-L871` → after: `L378-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L378-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L378-L385) · [Before (L866-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L866-L871)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           Qk = (0, ck.p)(JSON.stringify({
-             version: 2,
-             heartbeats: mk
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = kk, Gk.length > 0 ? (this._heartbeatsCache.heartbeats = Gk, await this.SGk.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.SGk.overwrite(this._heartbeatsCache)), Qk
+           }(VV, kV);
+         return GV = iV.registrationPromise, iV.installationEntry
+       }));
+       return "" === FV.fid ? {
+         installationEntry: await GV
+       } : {
+         installationEntry: FV,
+         registrationPromise: GV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L875-L876` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L401-L405) · [Before (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L875-L876)

```diff
-     function im() {
-       return (new Date).toISOString().substring(0, 10)
+     function iG(VV) {
+       return GG(VV, (VV => {
+         if (!VV) throw mV.create("installation-not-found");
+         return lG(VV)
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L878-L880` → after: `L407-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L407-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L407-L432) · [Before (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L878-L880)

```diff
-     class Im {
-       constructor(kk) {
-         this.app = kk, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+ 
+     function lG(VV) {
+       return 1 === (GV = VV).registrationStatus && GV.registrationTime + TV < Date.now() ? {
+         fid: VV.fid,
+         registrationStatus: 0
+       } : VV;
+       var GV
+     }
+     async function fG(VV, GV) {
+       let {
+         appConfig: FV,
+         heartbeatServiceProvider: kV
+       } = VV;
+       const iV = function(VV, GV) {
+           let {
+             fid: FV
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L882-L883` → after: `L434-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L434-L447) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L882-L883)

```diff
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, ck.X)() && (0, ck.gb)().then((() => !0)).catch((() => !1))
+       const KV = {
+           installation: {
+             sdkVersion: cV,
+             appId: FV.appId
+           }
+         },
+         yV = {
+           method: "POST",
+           headers: lV,
+           body: JSON.stringify(KV)
+         },
+         IV = await rV((() => fetch(iV, yV)));
+       if (IV.ok) {
+         return UV(await IV.json())
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L885-L887` → after: `L449-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L449-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L449-L479) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L885-L887)

```diff
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(kk) {
+       throw await JV("Generate Auth Token", IV)
+     }
+     async function KG(VV) {
+       let GV, FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const kV = await GG(VV.appConfig, (kV => {
+         if (!IG(kV)) throw mV.create("not-registered");
+         const iV = kV.authToken;
+         if (!FV && function(VV) {
+             return 2 === VV.requestStatus && ! function(VV) {
+               const GV = Date.now();
+               return GV < VV.creationTime || VV.creationTime + VV.expiresIn < GV + aV
+             }(VV)
+           }(iV)) return kV;
+         if (1 === iV.requestStatus) return GV = async function(VV, GV) {
+           let FV = await yG(VV.appConfig);
+           for (; 1 === FV.authToken.requestStatus;) await ZV(100), FV = await yG(VV.appConfig);
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L889-L890` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L481-L485) · [Before (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L889-L890)

```diff
-               const mk = await om();
-               return await mk.transaction(qm).objectStore(qm).get(Pm(kk))
+               const FV = await fG(VV, GV),
+                 kV = Object.assign(Object.assign({}, GV), {
+                   authToken: FV
+                 });
+               return await QV(VV.appConfig, kV), FV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L892-L895` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L487-L491) · [Before (L892-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L892-L895)

```diff
-               if (mk instanceof ck.d) ik.warn(mk.message);
-               else {
-                 const kk = Zm.create("idb-get", {
-                   originalErrorMessage: null === mk || void 0 === mk ? void 0 : mk.message
+               if (!DV(FV) || 401 !== FV.customData.serverCode && 404 !== FV.customData.serverCode) {
+                 const FV = Object.assign(Object.assign({}, GV), {
+                   authToken: {
+                     requestStatus: 0
+                   }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L897-L898` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L493-L495) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L897-L898)

```diff
-                 ik.warn(kk.message)
-               }
+                 await QV(VV.appConfig, FV)
+               } else await VG(VV.appConfig);
+               throw FV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L900-L902` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L497) · [Before (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L900-L902)

```diff
-           }(this.app) || {
-             heartbeats: []
-           }
+           }(VV, FV), FV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L905` → after: `L553-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L553-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L553-L556) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L905)

```diff
-           heartbeats: []
+           app: GV,
+           appConfig: FV,
+           heartbeatServiceProvider: (0, kV.x)(GV, "heartbeat"),
+           _delete: () => Promise.resolve()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L907-L925` → after: `L558-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L558-L571) · [Before (L907-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L907-L925)

```diff
-       }
-       async overwrite(kk) {
-         var mk;
-         if (await this._canUseIndexedDBPromise) {
-           const Gk = await this.read();
-           return Rm(this.app, {
-             lastSentHeartbeatDate: null !== (mk = kk.lastSentHeartbeatDate) && void 0 !== mk ? mk : Gk.lastSentHeartbeatDate,
-             heartbeats: kk.heartbeats
-           })
-         }
-       }
-       async add(kk) {
-         var mk;
-         if (await this._canUseIndexedDBPromise) {
-           const Gk = await this.read();
-           return Rm(this.app, {
- ... (3 more removed lines; see GitHub link above)
+       },
+       jG = VV => {
+         const GV = VV.getProvider("app").getImmediate(),
+           FV = (0, kV.x)(GV, MG).getImmediate();
+         return {
+           getId: () => async function(VV) {
+             const GV = VV,
+               {
+                 installationEntry: FV,
+                 registrationPromise: kV
+               } = await FG(GV);
+             return kV ? kV.catch(console.error) : KG(GV).catch(console.error), FV.fid
+           }(FV),
+           getToken: VV => dG(FV, VV)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L931-L934` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L605) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L931-L934)

```diff
-       return (0, ck.p)(JSON.stringify({
-         version: 2,
-         heartbeats: kk
-       })).length
+       return Promise.all(VV.map((VV => VV.catch((VV => VV)))))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L936-L960` → after: `L607-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L607-L617) · [Before (L936-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L936-L960)

```diff
-     var Sm;
-     Sm = "", cm(new Qk.i("platform-logger", (kk => new Rk(kk)), "PRIVATE")), cm(new Qk.i("heartbeat", (kk => new Lm(kk)), "PRIVATE")), gm(Pk, Lk, Sm), gm(Pk, Lk, "esm2017"), gm("fire-js", "")
-   },
-   43934: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Hk,
-       i: () => hk
-     });
-     var Qk = Gk(43939);
-     class hk {
-       constructor(kk, mk, Gk) {
-         this.name = kk, this.instanceFactory = mk, this.type = Gk, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(kk) {
-         return this.instantiationMode = kk, this
-       }
- ... (9 more removed lines; see GitHub link above)
+ 
+     function tG(VV, GV) {
+       const FV = function(VV, GV) {
+           let FV;
+           return window.trustedTypes && (FV = window.trustedTypes.createPolicy(VV, GV)), FV
+         }("firebase-js-sdk-policy", {
+           createScriptURL: oG
+         }),
+         kV = document.createElement("script"),
+         iV = `${eG}?l=${VV}&id=${GV}`;
+       kV.src = FV ? null === FV || void 0 === FV ? void 0 : FV.createScriptURL(iV) : iV, kV.async = !0, document.head.appendChild(kV)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L962-L987` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L619-L621) · [Before (L962-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L962-L987)

```diff
-     const ck = "[DEFAULT]";
-     class xk {
-       constructor(kk, mk) {
-         this.name = kk, this.container = mk, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(kk) {
-         const mk = this.normalizeInstanceIdentifier(kk);
-         if (!this.instancesDeferred.has(mk)) {
-           const kk = new Qk.b;
-           if (this.instancesDeferred.set(mk, kk), this.isInitialized(mk) || this.shouldAutoInitialize()) try {
-             const Gk = this.getOrInitializeService({
-               instanceIdentifier: mk
-             });
-             Gk && kk.resolve(Gk)
-           } catch (Gk) {}
-         }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function qG(VV, GV, FV, kV) {
+       return async function(iV) {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L989-L991` → after: `L623-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L623-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L623-L672) · [Before (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L989-L991)

```diff
-           return this.getOrInitializeService({
-             instanceIdentifier: Gk
-           })
+           for (var lV = arguments.length, fV = new Array(lV > 1 ? lV - 1 : 0), KV = 1; KV < lV; KV++) fV[KV - 1] = arguments[KV];
+           if ("event" === iV) {
+             const [kV, iV] = fV;
+             await async function(VV, GV, FV, kV, iV) {
+               try {
+                 let lV = [];
+                 if (iV && iV.send_to) {
+                   let VV = iV.send_to;
+                   Array.isArray(VV) || (VV = [VV]);
+                   const kV = await OG(FV);
+                   for (const FV of VV) {
+                     const VV = kV.find((VV => VV.measurementId === FV)),
+                       iV = VV && GV[VV.appId];
+                     if (!iV) {
+                       lV = [];
+                       break
+ ... (34 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L993-L1019` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L674) · [Before (L993-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L993-L1019)

```diff
-           if (Qk) return null;
-           throw hk
-         }
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(kk) {
-         if (kk.name !== this.name) throw Error(`Mismatching Component ${kk.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = kk, this.shouldAutoInitialize()) {
-           if (function(kk) {
-               return "EAGER" === kk.instantiationMode
-             }(kk)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: ck
- ... (11 more removed lines; see GitHub link above)
+           gG.error(yV)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1022-L1028` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L677-L682) · [Before (L1022-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1022-L1028)

```diff
-       clearInstance() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
-         this.instancesDeferred.delete(kk), this.instancesOptions.delete(kk), this.instances.delete(kk)
-       }
-       async delete() {
-         const kk = Array.from(this.instances.values());
-         await Promise.all([...kk.filter((kk => "INTERNAL" in kk)).map((kk => kk.INTERNAL.delete())), ...kk.filter((kk => "_delete" in kk)).map((kk => kk._delete()))])
+     }
+     const AG = new class {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = VV, this.intervalMillis = GV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1030-L1031` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L684-L685) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getThrottleMetadata(VV) {
+         return this.throttleMetadata[VV]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1033-L1035` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L687-L688) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1033-L1035)

```diff
-       isInitialized() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
-         return this.instances.has(kk)
+       setThrottleMetadata(VV, GV) {
+         this.throttleMetadata[VV] = GV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1037-L1039` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L690-L691) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1037-L1039)

```diff
-       getOptions() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
-         return this.instancesOptions.get(kk) || {}
+       deleteThrottleMetadata(VV) {
+         delete this.throttleMetadata[VV]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1041-L1055` → after: `L693-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L693-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L693-L758) · [Before (L1041-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1041-L1055)

```diff
-       initialize() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: mk = {}
-         } = kk, Gk = this.normalizeInstanceIdentifier(kk.instanceIdentifier);
-         if (this.isInitialized(Gk)) throw Error(`${this.name}(${Gk}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const Qk = this.getOrInitializeService({
-           instanceIdentifier: Gk,
-           options: mk
-         });
-         for (const [hk, ck] of this.instancesDeferred.entries()) {
-           Gk === this.normalizeInstanceIdentifier(hk) && ck.resolve(Qk)
-         }
-         return Qk
+     };
+ 
+     function TG(VV) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": VV
+       })
+     }
+     async function cG(VV) {
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AG,
+         FV = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: kV,
+         apiKey: iV,
+         measurementId: lV
+       } = VV.options;
+ ... (50 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1057-L1064` → after: `L760-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L760-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L760-L795) · [Before (L1057-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1057-L1064)

```diff
-       QM(kk, mk) {
-         var Gk;
-         const Qk = this.normalizeInstanceIdentifier(mk),
-           hk = null !== (Gk = this.onInitCallbacks.get(Qk)) && void 0 !== Gk ? Gk : new Set;
-         hk.add(kk), this.onInitCallbacks.set(Qk, hk);
-         const ck = this.instances.get(Qk);
-         return ck && kk(ck, Qk), () => {
-           hk.delete(kk)
+       try {
+         const GV = await async function(VV) {
+           var GV;
+           const {
+             appId: FV,
+             apiKey: kV
+           } = VV, iV = {
+             method: "GET",
+             headers: TG(kV)
+           }, lV = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", FV), fV = await fetch(lV, iV);
+           if (200 !== fV.status && 304 !== fV.status) {
+             let VV = "";
+             try {
+               const FV = await fV.json();
+               (null === (GV = FV.error) || void 0 === GV ? void 0 : GV.message) && (VV = FV.error.message)
+             } catch (KV) {}
+ ... (20 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1066-L1093` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L797-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L797-L802) · [Before (L1066-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1066-L1093)

```diff
-       }
-       invokeOnInitCallbacks(kk, mk) {
-         const Gk = this.onInitCallbacks.get(mk);
-         if (Gk)
-           for (const hk of Gk) try {
-             hk(kk, mk)
-           } catch (Qk) {}
-       }
-       getOrInitializeService(kk) {
-         let {
-           instanceIdentifier: mk,
-           options: Gk = {}
-         } = kk, Qk = this.instances.get(mk);
-         if (!Qk && this.component && (Qk = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (hk = mk, hk === ck ? void 0 : hk),
-             options: Gk
- ... (12 more removed lines; see GitHub link above)
+         const kV = 503 === Number(null === (KV = null === GV || void 0 === GV ? void 0 : GV.customData) || void 0 === KV ? void 0 : KV.httpStatus) ? (0, lV.s)(iV, fV.intervalMillis, 30) : (0, lV.s)(iV, fV.intervalMillis),
+           XV = {
+             throttleEndTimeMillis: Date.now() + kV,
+             backoffCount: iV + 1
+           };
+         return fV.setThrottleMetadata(yV, XV), gG.debug(`Calling attemptFetch again in ${kV} millis`), pG(VV, XV, FV, fV)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1097-L1106` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L806-L807) · [Before (L1097-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1097-L1106)

```diff
-       constructor(kk) {
-         this.name = kk, this.providers = new Map
-       }
-       vGk(kk) {
-         const mk = this.getProvider(kk.name);
-         if (mk.isComponentSet()) throw new Error(`Component ${kk.name} has already been registered with ${this.name}`);
-         mk.setComponent(kk)
-       }
-       addOrOverwriteComponent(kk) {
-         this.getProvider(kk.name).isComponentSet() && this.providers.delete(kk.name), this.vGk(kk)
+       constructor() {
+         this.listeners = []
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1108-L1111` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L809-L810) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1108-L1111)

```diff
-       getProvider(kk) {
-         if (this.providers.has(kk)) return this.providers.get(kk);
-         const mk = new xk(kk, this);
-         return this.providers.set(kk, mk), mk
+       addEventListener(VV) {
+         this.listeners.push(VV)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1113-L1114` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L812-L813) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       abort() {
+         this.listeners.forEach((VV => VV()))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1117-L1153` → after: `L816-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L816-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L816-L852) · [Before (L1117-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1117-L1153)

```diff
-   },
-   43946: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => hk,
-       f: () => dk,
-       h: () => Zk,
-       i: () => jk
-     });
-     const Qk = [];
-     var hk;
-     ! function(kk) {
-       kk[kk.DEBUG = 0] = "DEBUG", kk[kk.VERBOSE = 1] = "VERBOSE", kk[kk.INFO = 2] = "INFO", kk[kk.WARN = 3] = "WARN", kk[kk.ERROR = 4] = "ERROR", kk[kk.SILENT = 5] = "SILENT"
-     }(hk || (hk = {}));
-     const ck = {
-         debug: hk.DEBUG,
-         verbose: hk.VERBOSE,
- ... (21 more removed lines; see GitHub link above)
+     let BG, mG;
+ 
+     function DG(VV) {
+       mG = VV
+     }
+ 
+     function CG(VV) {
+       BG = VV
+     }
+     async function UG(VV, GV, FV, kV, iV, fV, KV) {
+       var yV;
+       const IV = cG(VV);
+       IV.then((GV => {
+         FV[GV.measurementId] = GV.appId, VV.options.measurementId && GV.measurementId !== VV.options.measurementId && gG.warn(`The measurement ID in the local Firebase config (${VV.options.measurementId}) does not match the measurement ID fetched from the server (${GV.measurement … [truncated]
+       })).catch((VV => gG.error(VV))), GV.push(IV);
+       const dV = async function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1156-L1166` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L855) · [Before (L1156-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1156-L1166)

```diff
-         this.name = kk, this._logLevel = xk, this._logHandler = Jk, this._userLogHandler = null, Qk.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(kk) {
-         if (!(kk in hk)) throw new TypeError(`Invalid value "${kk}" assigned to \`logLevel\``);
-         this._logLevel = kk
-       }
-       setLogLevel(kk) {
-         this._logLevel = "string" === typeof kk ? ck[kk] : kk
+         this.app = VV
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1168-L1169` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L857-L858) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       _delete() {
+         return delete EG[this.app.options.appId], Promise.resolve()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1171-L1199` → after: `L860-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L860-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L860-L911) · [Before (L1171-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1171-L1199)

```diff
-       set logHandler(kk) {
-         if ("function" !== typeof kk) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = kk
-       }
-       get userLogHandler() {
-         return this._userLogHandler
-       }
-       set userLogHandler(kk) {
-         this._userLogHandler = kk
-       }
-       debug() {
-         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
-         this._userLogHandler && this._userLogHandler(this, hk.DEBUG, ...mk), this._logHandler(this, hk.DEBUG, ...mk)
-       }
-       log() {
-         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
- ... (13 more removed lines; see GitHub link above)
+     }
+     let EG = {},
+       uG = [];
+     const rG = {};
+     let ZG, WG, vG = "dataLayer",
+       SG = "gtag",
+       PG = !1;
+ 
+     function HG(VV) {
+       if (PG) throw wG.create("already-initialized");
+       VV.dataLayerName && (vG = VV.dataLayerName), VV.gtagName && (SG = VV.gtagName)
+     }
+ 
+     function nG(VV, GV, FV) {
+       ! function() {
+         const VV = [];
+ ... (36 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1204-L1206` → after: `L925-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L925-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L925-L992) · [Before (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1204-L1206)

```diff
-       Qk.forEach((mk => {
-         mk.setLogLevel(kk)
-       }))
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const FV = (0, kV.x)(VV, RG);
+       if (FV.isInitialized()) {
+         const VV = FV.getImmediate();
+         if ((0, lV.x)(GV, FV.getOptions())) return VV;
+         throw wG.create("already-initialized")
+       }
+       return FV.initialize({
+         options: GV
+       })
+     }
+     async function NG() {
+       if ((0, lV.P)()) return !1;
+       if (!(0, lV.j)()) return !1;
+       if (!(0, lV.Y)()) return !1;
+       try {
+ ... (52 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1210-L1230` → after: `L996-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L996-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L996-L1013) · [Before (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1210-L1230)

```diff
-       for (const Gk of Qk) {
-         let Qk = null;
-         mk && mk.level && (Qk = ck[mk.level]), Gk.userLogHandler = null === kk ? null : function(mk, Gk) {
-           for (var ck = arguments.length, xk = new Array(ck > 2 ? ck - 2 : 0), Hk = 2; Hk < ck; Hk++) xk[Hk - 2] = arguments[Hk];
-           const Jk = xk.map((kk => {
-             if (null == kk) return null;
-             if ("string" === typeof kk) return kk;
-             if ("number" === typeof kk || "boolean" === typeof kk) return kk.toString();
-             if (kk instanceof Error) return kk.message;
-             try {
-               return JSON.stringify(kk)
-             } catch (mk) {
-               return null
-             }
-           })).filter((kk => kk)).join(" ");
-           Gk >= (null !== Qk && void 0 !== Qk ? Qk : mk.logLevel) && kk({
- ... (5 more removed lines; see GitHub link above)
+       VV = (0, lV.H)(VV), async function(VV, GV) {
+         const FV = await VV;
+         window[`ga-disable-${FV}`] = !GV
+       }(EG[VV.app.options.appId], GV).catch((VV => gG.error(VV)))
+     }
+ 
+     function GF(VV) {
+       WG ? WG("set", VV) : CG(VV)
+     }
+ 
+     function FF(VV, GV, FV, kV) {
+       VV = (0, lV.H)(VV), async function(VV, GV, FV, kV, iV) {
+         if (iV && iV.global) VV("event", FV, kV);
+         else {
+           const iV = await GV;
+           VV("event", FV, Object.assign(Object.assign({}, kV), {
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1232` → after: `L1015-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1015-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L1015-L1019) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1232)

```diff
-       }
+       }(WG, EG[VV.app.options.appId], GV, FV, kV).catch((VV => gG.error(VV)))
+     }
+ 
+     function kF(VV) {
+       WG ? WG("consent", "update", VV) : DG(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see n07lhx.340.b12590e7.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.340.ebdc8532.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L68` → after: `L5-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L2364) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L68)

```diff
-   43948: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       getAnalytics: () => ym,
-       getGoogleAnalyticsClientId: () => sm,
-       initializeAnalytics: () => Fm,
-       isSupported: () => fm,
-       logEvent: () => hG,
-       setAnalyticsCollectionEnabled: () => GG,
-       setConsent: () => cG,
-       setCurrentScreen: () => rm,
-       setDefaultEventParameters: () => QG,
-       setUserId: () => kG,
-       setUserProperties: () => mG,
-       settings: () => zm
-     });
-     var Qk = Gk(43929),
- ... (48 more removed lines; see GitHub link above)
+     43925: (VV, GV, FV) => {
+         FV.r(GV), FV.d(GV, {
+           ActionCodeOperation: () => MV,
+           ActionCodeURL: () => bG,
+           AuthCredential: () => rG,
+           AuthErrorCodes: () => gV,
+           EmailAuthCredential: () => nG,
+           EmailAuthProvider: () => QG,
+           FacebookAuthProvider: () => kF,
+           FactorId: () => yV,
+           GithubAuthProvider: () => lF,
+           GoogleAuthProvider: () => iF,
+           OAuthCredential: () => sG,
+           OAuthProvider: () => FF,
+           OperationType: () => XV,
+           PhoneAuthCredential: () => zG,
+ ... (2344 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L70-L81` → after: `L2366-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2366-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2366-L2413) · [Before (L70-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L70-L81)

```diff
-           kk.addEventListener("complete", hk), kk.addEventListener("error", ck), kk.addEventListener("abort", ck)
-         }));
-         Zk.set(kk, mk)
-       }(kk), mk = kk, (Hk || (Hk = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((kk => mk instanceof kk)) ? new Proxy(kk, ek) : kk);
-       var mk
-     }
- 
-     function gk(kk) {
-       if (kk instanceof IDBRequest) return function(kk) {
-         const mk = new Promise(((mk, Gk) => {
-           const Qk = () => {
-               kk.removeEventListener("success", hk), kk.removeEventListener("error", ck)
+           if (null === (kV = iV._getRecaptchaConfig()) || void 0 === kV ? void 0 : kV.emailPasswordEnabled) {
+             const VV = await aG(iV, lV, "getOobCode", !0);
+             FV && aF(iV, VV, FV), await PG(iV, VV)
+           } else FV && aF(iV, lV, FV), await PG(iV, lV).catch((async VV => {
+             if ("auth/missing-recaptcha-token" !== VV.code) return Promise.reject(VV);
+             {
+               console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
+               const VV = await aG(iV, lV, "getOobCode", !0);
+               FV && aF(iV, VV, FV), await PG(iV, VV)
+             }
+           }))
+         }
+         async function mF(VV, GV, FV) {
+           await ZG((0, kV.H)(VV), {
+             oobCode: GV,
+             newPassword: FV
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L83-L84` → after: `L2415-L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2415-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2415-L2490) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L83-L84)

```diff
-             hk = () => {
-               mk(gk(kk.result)), Qk()
+             operation: lV
+           }
+         }
+         async function UF(VV, GV) {
+           const {
+             data: FV
+           } = await CF((0, kV.H)(VV), GV);
+           return FV.email
+         }
+         async function JF(VV, GV, FV) {
+           var kV;
+           const iV = DG(VV),
+             lV = {
+               returnSecureToken: !0,
+               email: GV,
+               password: FV,
+ ... (60 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L86-L87` → after: `L2492-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2492-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2492-L2518) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L86-L87)

```diff
-             ck = () => {
-               Gk(kk.error), Qk()
+             {
+               signinMethods: iV
+             } = await async function(VV, GV) {
+               return rV(VV, "POST", "/v1/accounts:createAuthUri", uV(VV, GV))
+             }((0, kV.H)(VV), FV);
+           return iV || []
+         }
+         async function vF(VV, GV) {
+           const FV = (0, kV.H)(VV),
+             iV = {
+               requestType: "VERIFY_EMAIL",
+               idToken: await VV.getIdToken()
+             };
+           GV && aF(FV.auth, iV, GV);
+           const {
+             email: lV
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L89-L207` → after: `L2520-L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2520-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2520-L2737) · [Before (L89-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L89-L207)

```diff
-           kk.addEventListener("success", hk), kk.addEventListener("error", ck)
-         }));
-         return mk.then((mk => {
-           mk instanceof IDBCursor && dk.set(mk, kk)
-         })).catch((() => {})), nk.set(mk, kk), mk
-       }(kk);
-       if (Mk.has(kk)) return Mk.get(kk);
-       const mk = Uk(kk);
-       return mk !== kk && (Mk.set(kk, mk), nk.set(mk, kk)), mk
-     }
-     const lk = kk => nk.get(kk);
-     const pk = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       qk = ["put", "add", "delete", "clear"],
-       Ck = new Map;
- 
-     function Rk(kk, mk) {
- ... (103 more removed lines; see GitHub link above)
+           FV && aF(iV.auth, lV, FV);
+           const {
+             email: fV
+           } = await async function(VV, GV) {
+             return SG(VV, GV)
+           }(iV.auth, lV);
+           fV !== VV.email && await VV.reload()
+         }
+         async function PF(VV, GV) {
+           let {
+             displayName: FV,
+             photoURL: iV
+           } = GV;
+           if (void 0 === FV && void 0 === iV) return;
+           const lV = (0, kV.H)(VV),
+             fV = {
+ ... (202 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L209-L229` → after: `L2739-L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2739-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2739-L3074) · [Before (L209-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L209-L229)

```diff
-           return mk.substr(0, 22)
-         }(kk);
-         return tk.test(mk) ? mk : ""
-       } catch (kk) {
-         return ""
-       }
-     }
- 
-     function Nk(kk) {
-       return `${kk.appName}!${kk.appId}`
-     }
-     const Wk = new Map;
- 
-     function Vk(kk, mk) {
-       const Gk = Nk(kk);
-       zk(Gk, mk),
- ... (5 more removed lines; see GitHub link above)
+           const iV = (0, kV.H)(VV),
+             lV = GV;
+           return TV(GV.customData.operationType, iV, "argument-error"), TV(null === (FV = lV.customData._serverResponse) || void 0 === FV ? void 0 : FV.mfaPendingCredential, iV, "argument-error"), Xk._fromError(iV, lV)
+         }
+         class Lk {
+           constructor(VV) {
+             this.user = VV, this.enrolledFactors = [], VV._onReload((GV => {
+               GV.mfaInfo && (this.enrolledFactors = GV.mfaInfo.map((GV => TF._fromServerResponse(VV.auth, GV))))
+             }))
+           }
+           static _fromUser(VV) {
+             return new Lk(VV)
+           }
+           async getSession() {
+             return dk._fromIdtoken(await this.user.getIdToken(), this.user.auth)
+           }
+ ... (320 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L231-L310` → after: `L3076-L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3076-L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3076-L3115) · [Before (L231-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L231-L310)

```diff
-           Fk()
-         }(Gk, mk)
-     }
- 
-     function zk(kk, mk) {
-       const Gk = Wk.get(kk);
-       if (Gk)
-         for (const Qk of Gk) Qk(mk)
-     }
-     let Ak = null;
- 
-     function yk() {
-       return !Ak && "BroadcastChannel" in self && (Ak = new BroadcastChannel("[Firebase] FID Change"), Ak.onmessage = kk => {
-         zk(kk.data.key, kk.data.fid)
-       }), Ak
-     }
- ... (64 more removed lines; see GitHub link above)
+           return new Dk(kV).toPromise()
+         }
+ 
+         function Ek(VV, GV) {
+           const FV = Ck(VV, !0).delete(GV);
+           return new Dk(FV).toPromise()
+         }
+         class uk {
+           constructor() {
+             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
+           }
+           async _openDb() {
+             return this.db || (this.db = await Uk()), this.db
+           }
+           async _withRetries(VV) {
+             let GV = 0;
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L313-L369` → after: `L3175-L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3175-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3175-L3363) · [Before (L313-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L313-L369)

```diff
-               const Gk = {
-                   fid: mk.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 Qk = async function(kk, mk) {
-                   try {
-                     const Gk = await async function(kk, mk) {
-                       let {
-                         appConfig: Gk,
-                         heartbeatServiceProvider: Qk
-                       } = kk, {
-                         fid: hk
-                       } = mk;
-                       const ck = ak(Gk),
-                         xk = Yk(Gk),
- ... (41 more removed lines; see GitHub link above)
+               of VV) FV.add(kV), JSON.stringify(this.localCache[kV]) !== JSON.stringify(iV) && (this.notifyListeners(kV, iV), GV.push(kV));
+             for (const kV of Object.keys(this.localCache)) this.localCache[kV] && !FV.has(kV) && (this.notifyListeners(kV, null), GV.push(kV));
+             return GV
+           }
+           notifyListeners(VV, GV) {
+             this.localCache[VV] = GV;
+             const FV = this.listeners[VV];
+             if (FV)
+               for (const kV of Array.from(FV)) kV(GV)
+           }
+           startPolling() {
+             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
+           }
+           stopPolling() {
+             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
+           }
+ ... (173 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L372-L376` → after: `L3366-L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3366-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3366-L3377) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L372-L376)

```diff
-             return 1 === mk.registrationStatus ? {
-               installationEntry: mk,
-               registrationPromise: hm(kk)
-             } : {
-               installationEntry: mk
+           }
+           assertNotDestroyed() {
+             TV(!this.destroyed, this.auth, "internal-error")
+           }
+           async makeRenderPromise() {
+             if (await this.init(), !this.widgetId) {
+               let VV = this.container;
+               if (!this.isInvisible) {
+                 const GV = document.createElement("div");
+                 VV.appendChild(GV), VV = GV
+               }
+               this.widgetId = this.getAssertedRecaptcha().render(VV, this.parameters)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L378-L422` → after: `L3379-L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3379-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3379-L3549) · [Before (L378-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L378-L422)

```diff
-           }(kk, Qk);
-         return mk = hk.registrationPromise, hk.installationEntry
-       }));
-       return "" === Gk.fid ? {
-         installationEntry: await mk
-       } : {
-         installationEntry: Gk,
-         registrationPromise: mk
-       }
-     }
-     async function hm(kk) {
-       let mk = await cm(kk.appConfig);
-       for (; 1 === mk.registrationStatus;) await bk(100), mk = await cm(kk.appConfig);
-       if (0 === mk.registrationStatus) {
-         const {
-           installationEntry: mk,
- ... (29 more removed lines; see GitHub link above)
+             return this.widgetId
+           }
+           async init() {
+             TV(BV() && !pk(), this.auth, "internal-error"), await
+             function() {
+               let VV = null;
+               return new Promise((GV => {
+                 "complete" !== document.readyState ? (VV = () => GV(), window.addEventListener("load", VV)) : GV()
+               })).catch((GV => {
+                 throw VV && window.removeEventListener("load", VV), GV
+               }))
+             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
+             const VV = await async function(VV) {
+               return (await rV(VV, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
+             }(this.auth);
+             TV(VV, this.auth, "internal-error"), this.parameters.sitekey = VV
+ ... (155 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L424-L470` → after: `L3551-L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3551-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3551-L3587) · [Before (L424-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L424-L470)

```diff
-           return `${ak(kk)}/${Gk}/authTokens:generate`
-         }(Gk, mk),
-         ck = Ok(Gk, mk),
-         xk = Qk.getImmediate({
-           optional: !0
-         });
-       if (xk) {
-         const kk = await xk.getHeartbeatsHeader();
-         kk && ck.append("x-firebase-client", kk)
-       }
-       const Hk = {
-           installation: {
-             sdkVersion: Ik,
-             appId: Gk.appId
-           }
-         },
- ... (31 more removed lines; see GitHub link above)
+           return TV(FV, GV, "internal-error"), wF(FV, new ii(VV), VV.bypassAuthState)
+         }
+         async function Ki(VV) {
+           const {
+             auth: GV,
+             user: FV
+           } = VV;
+           return TV(FV, GV, "internal-error"), gF(FV, new ii(VV), VV.bypassAuthState)
+         }
+         class yi {
+           constructor(VV, GV, FV, kV) {
+             let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+             this.auth = VV, this.resolver = FV, this.user = kV, this.bypassAuthState = iV, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(GV) ? GV : [GV]
+           }
+           execute() {
+             return new Promise((async (VV, GV) => {
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L472-L473` → after: `L3589-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3589-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3589-L3595) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L472-L473)

```diff
-               requestStatus: 1,
-               requestTime: Date.now()
+               auth: this.auth,
+               requestUri: GV,
+               sessionId: FV,
+               tenantId: iV || void 0,
+               postBody: kV || void 0,
+               user: this.user,
+               bypassAuthState: this.bypassAuthState
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L481-L485` → after: `L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3598) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L481-L485)

```diff
-               const Gk = await Hm(kk, mk),
-                 Qk = Object.assign(Object.assign({}, mk), {
-                   authToken: Gk
-                 });
-               return await km(kk.appConfig, Qk), Gk
+               this.resolve(await this.getIdpTask(fV)(KV))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L487-L495` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3600) · [Before (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L487-L495)

```diff
-               if (!Dk(Gk) || 401 !== Gk.customData.serverCode && 404 !== Gk.customData.serverCode) {
-                 const Gk = Object.assign(Object.assign({}, mk), {
-                   authToken: {
-                     requestStatus: 0
-                   }
-                 });
-                 await km(kk.appConfig, Gk)
-               } else await mm(kk.appConfig);
-               throw Gk
+               this.reject(yV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L497-L549` → after: `L3602-L3709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3602-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3602-L3709) · [Before (L497-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L497-L549)

```diff
-           }(kk, Gk), Gk
-         }
-       }));
-       return mk ? await mk : Qk.authToken
-     }
- 
-     function dm(kk) {
-       return Gm(kk, (kk => {
-         if (!Zm(kk)) throw uk.create("not-registered");
-         const mk = kk.authToken;
-         return 1 === (Gk = mk).requestStatus && Gk.requestTime + ik < Date.now() ? Object.assign(Object.assign({}, kk), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : kk;
-         var Gk
- ... (37 more removed lines; see GitHub link above)
+           }
+           onError(VV) {
+             this.reject(VV)
+           }
+           getIdpTask(VV) {
+             switch (VV) {
+               case "signInViaPopup":
+               case "signInViaRedirect":
+                 return li;
+               case "linkViaPopup":
+               case "linkViaRedirect":
+                 return Ki;
+               case "reauthViaPopup":
+               case "reauthViaRedirect":
+                 return fi;
+               default:
+ ... (92 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L552-L602` → after: `L3854-L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3854-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3854-L3858) · [Before (L552-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L552-L602)

```diff
-         return {
-           app: mk,
-           appConfig: Gk,
-           heartbeatServiceProvider: (0, Qk.q)(mk, "heartbeat"),
-           _delete: () => Promise.resolve()
-         }
-       },
-       Xm = kk => {
-         const mk = kk.getProvider("app").getImmediate(),
-           Gk = (0, Qk.q)(mk, nm).getImmediate();
-         return {
-           getId: () => async function(kk) {
-             const mk = kk,
-               {
-                 installationEntry: Gk,
-                 registrationPromise: Qk
- ... (35 more removed lines; see GitHub link above)
+           for (const kV of GV) try {
+             if (Ji(kV)) return
+           } catch (FV) {}
+           oV(VV, "unauthorized-domain")
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L604-L606` → after: `L3860-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3860-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3860-L3875) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L604-L606)

```diff
-     function om(kk) {
-       return Promise.all(kk.map((kk => kk.catch((kk => kk)))))
-     }
+         function Ji(VV) {
+           const GV = aV(),
+             {
+               protocol: FV,
+               hostname: kV
+             } = new URL(GV);
+           if (VV.startsWith("chrome-extension://")) {
+             const iV = new URL(VV);
+             return "" === iV.hostname && "" === kV ? "chrome-extension:" === FV && VV.replace("chrome-extension://", "") === GV.replace("chrome-extension://", "") : "chrome-extension:" === FV && iV.hostname === kV
+           }
+           if (!Ci.test(FV)) return !1;
+           if (Di.test(VV)) return kV === VV;
+           const iV = VV.replace(/\./g, "\\.");
+           return new RegExp("^(.+\\." + iV + "|" + iV + ")$", "i").test(kV)
+         }
+         const Ei = new DV(3e4, 6e4);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L608-L645` → after: `L3877-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3877-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3877-L3900) · [Before (L608-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L608-L645)

```diff
-     function Rm(kk, mk) {
-       const Gk = function(kk, mk) {
-           let Gk;
-           return window.trustedTypes && (Gk = window.trustedTypes.createPolicy(kk, mk)), Gk
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Cm
-         }),
-         Qk = document.createElement("script"),
-         hk = `${gm}?l=${kk}&id=${mk}`;
-       Qk.src = Gk ? null === Gk || void 0 === Gk ? void 0 : Gk.createScriptURL(hk) : hk, Qk.async = !0, document.head.appendChild(Qk)
-     }
- 
-     function Pm(kk, mk, Gk, Qk) {
-       return async function(hk) {
-         try {
-           for (var ck = arguments.length, xk = new Array(ck > 1 ? ck - 1 : 0), Hk = 1; Hk < ck; Hk++) xk[Hk - 1] = arguments[Hk];
- ... (22 more removed lines; see GitHub link above)
+         function ui() {
+           const VV = ck().___jsl;
+           if (null === VV || void 0 === VV ? void 0 : VV.H)
+             for (const GV of Object.keys(VV.H))
+               if (VV.H[GV].r = VV.H[GV].r || [], VV.H[GV].L = VV.H[GV].L || [], VV.H[GV].r = [...VV.H[GV].L], VV.CP)
+                 for (let FV = 0; FV < VV.CP.length; FV++) VV.CP[FV] = null
+         }
+         let ri = null;
+ 
+         function Zi(VV) {
+           return ri = ri || function(VV) {
+             return new Promise(((GV, FV) => {
+               var kV, iV, lV;
+ 
+               function fV() {
+                 ui(), gapi.load("gapi.iframes", {
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L647-L656` → after: `L3902-L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3902-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3902-L3908) · [Before (L647-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L647-L656)

```diff
-             }(kk, mk, Gk, Qk, hk)
-           } else if ("config" === hk) {
-             const [hk, ck] = xk;
-             await async function(kk, mk, Gk, Qk, hk, ck) {
-               const xk = Qk[hk];
-               try {
-                 if (xk) await mk[xk];
-                 else {
-                   const kk = (await om(Gk)).find((kk => kk.measurementId === hk));
-                   kk && await mk[kk.appId]
+               if (null === (iV = null === (kV = ck().gapi) || void 0 === kV ? void 0 : kV.iframes) || void 0 === iV ? void 0 : iV.Iframe) GV(gapi.iframes.getContext());
+               else {
+                 if (!(null === (lV = ck().gapi) || void 0 === lV ? void 0 : lV.load)) {
+                   const GV = cG("iframefcb");
+                   return ck()[GV] = () => {
+                     gapi.load ? fV() : FV(OV(VV, "network-request-failed"))
+                   }, TG(`https://apis.google.com/js/api.js?onload=${GV}`).catch((VV => FV(VV)))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L658-L659` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3910) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L658-L659)

```diff
-               } catch (Hk) {
-                 lm.error(Hk)
+                 fV()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L661-L749` → after: `L3912-L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3912-L3913) · [Before (L661-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L661-L749)

```diff
-               kk("config", hk, ck)
-             }(kk, mk, Gk, Qk, hk, ck)
-           } else if ("consent" === hk) {
-             const [mk] = xk;
-             kk("consent", "update", mk)
-           } else if ("get" === hk) {
-             const [mk, Gk, Qk] = xk;
-             kk("get", mk, Gk, Qk)
-           } else if ("set" === hk) {
-             const [mk] = xk;
-             kk("set", mk)
-           } else kk(hk, ...xk)
-         } catch (Jk) {
-           lm.error(Jk)
-         }
-       }
- ... (73 more removed lines; see GitHub link above)
+             })).catch((VV => {
+               throw ri = null, VV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L751-L756` → after: `L3915-L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3915-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3915-L3952) · [Before (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L751-L756)

```diff
-           }))
-         }(Gk, Qk)
-       } catch (Zk) {
-         if (dk) return lm.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${dk} provided in the "measurementId" field in the local Firebase config. [${null===Zk||void 0===Zk?void 0:Zk.message}]`), {
-           appId: Jk,
-           measurementId: dk
+           }(VV), ri
+         }
+         const Wi = new DV(5e3, 15e3),
+           vi = {
+             style: {
+               position: "absolute",
+               top: "-100px",
+               width: "1px",
+               height: "1px"
+             },
+             "aria-hidden": "true",
+             tabindex: "-1"
+           },
+           Si = new Map([
+             ["identitytoolkit.googleapis.com", "p"],
+             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L758-L774` → after: `L3954-L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3954-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3954-L3960) · [Before (L758-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L758-L774)

```diff
-         throw Zk
-       }
-       try {
-         const mk = await async function(kk) {
-           var mk;
-           const {
-             appId: Gk,
-             apiKey: Qk
-           } = kk, hk = {
-             method: "GET",
-             headers: im(Qk)
-           }, ck = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Gk), xk = await fetch(ck, hk);
-           if (200 !== xk.status && 304 !== xk.status) {
-             let kk = "";
-             try {
-               const Gk = await xk.json();
- ... (1 more removed lines; see GitHub link above)
+         class ni {
+           constructor(VV) {
+             this.window = VV, this.associatedEvent = null
+           }
+           close() {
+             if (this.window) try {
+               this.window.close()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L797-L1013` → after: `L3964-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3964-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3964-L3997) · [Before (L797-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L797-L1013)

```diff
-         const Qk = 503 === Number(null === (Hk = null === mk || void 0 === mk ? void 0 : mk.customData) || void 0 === Hk ? void 0 : Hk.httpStatus) ? (0, ck.r)(hk, xk.intervalMillis, 30) : (0, ck.r)(hk, xk.intervalMillis),
-           jk = {
-             throttleEndTimeMillis: Date.now() + Qk,
-             backoffCount: hk + 1
-           };
-         return xk.setThrottleMetadata(Jk, jk), lm.debug(`Calling attemptFetch again in ${Qk} millis`), Tm(kk, jk, Gk, xk)
-       }
-     }
-     class Sm {
-       constructor() {
-         this.listeners = []
-       }
-       addEventListener(kk) {
-         this.listeners.push(kk)
-       }
-       abort() {
- ... (201 more removed lines; see GitHub link above)
+ 
+         function xi(VV, GV, FV) {
+           let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
+             lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
+           const fV = Math.max((window.screen.availHeight - lV) / 2, 0).toString(),
+             KV = Math.max((window.screen.availWidth - iV) / 2, 0).toString();
+           let yV = "";
+           const IV = Object.assign(Object.assign({}, Hi), {
+               width: iV.toString(),
+               height: lV.toString(),
+               top: fV,
+               left: KV
+             }),
+             dV = (0, kV.L)().toLowerCase();
+           FV && (yV = LG(dV) ? "_blank" : FV), XG(dV) && (GV = GV || "http://localhost", IV.scrollbars = "yes");
+           const XV = Object.entries(IV).reduce(((VV, GV) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1015-L1043` → after: `L3999-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3999-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3999-L4026) · [Before (L1015-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/340.js#L1015-L1043)

```diff
-       }(Bm, Om[kk.app.options.appId], mk, Gk, Qk).catch((kk => lm.error(kk)))
-     }
- 
-     function cG(kk) {
-       Bm ? Bm("consent", "update", kk) : am(kk)
-     }
-     const xG = "@firebase/analytics",
-       HG = "0.10.0";
-     (0, Qk.s)(new xk.i(Um, ((kk, mk) => {
-       let {
-         options: Gk
-       } = mk;
-       return Am(kk.getProvider("app").getImmediate(), kk.getProvider("installations-internal").getImmediate(), Gk)
-     }), "PUBLIC")), (0, Qk.s)(new xk.i("analytics-internal", (function(kk) {
-       try {
-         const mk = kk.getProvider(Um).getImmediate();
- ... (13 more removed lines; see GitHub link above)
+         const si = "__/auth/handler",
+           Ni = "emulator/auth/handler",
+           zi = encodeURIComponent("fac");
+         async function bi(VV, GV, FV, lV, fV, KV) {
+             TV(VV.config.authDomain, VV, "auth-domain-config-required"), TV(VV.config.apiKey, VV, "invalid-api-key");
+             const yV = {
+               apiKey: VV.config.apiKey,
+               appName: VV.name,
+               authType: FV,
+               redirectUrl: lV,
+               v: iV.f,
+               eventId: fV
+             };
+             if (GV instanceof VF) {
+               GV.setDefaultLanguage(VV.languageCode), yV.providerId = GV.providerId || "", (0, kV.T)(GV.getCustomParameters()) || (yV.customParameters = JSON.stringify(GV.getCustomParameters()));
+               for (const [VV, GV] of Object.entries(KV || {})) yV[VV] = GV
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L5-L536` → after: `L4-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L47) · [Before (L5-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/341.js#L5-L536)

```diff
-     43956: (kk, mk, Gk) => {
-         Gk.r(mk), Gk.d(mk, {
-           ActionCodeOperation: () => Mk,
-           ActionCodeURL: () => sm,
-           AuthCredential: () => bm,
-           AuthErrorCodes: () => gk,
-           EmailAuthCredential: () => Am,
-           EmailAuthProvider: () => mG,
-           FacebookAuthProvider: () => cG,
-           FactorId: () => Jk,
-           GithubAuthProvider: () => HG,
-           GoogleAuthProvider: () => xG,
-           OAuthCredential: () => Fm,
-           OAuthProvider: () => hG,
-           OperationType: () => jk,
-           PhoneAuthCredential: () => rm,
- ... (516 more removed lines; see GitHub link above)
+   43932: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       VenatusHashedEmailId: () => XV,
+       hashEmailForVenatus: () => dV,
+       normaliseEmailForVenatus: () => IV,
+       startVenatusHashedEmailId: () => MV
+     });
+     var kV = FV(1103),
+       iV = FV(1227),
+       lV = FV(1832),
+       fV = FV(6223),
+       KV = FV(27),
+       yV = FV(1475);
+ 
+     function IV(VV) {
+       const GV = VV.trim().toLowerCase(),
+ ... (28 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L538-L1173` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/341.js#L49-L51) · [Before (L538-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/341.js#L538-L1173)

```diff
-         }
-         async function bk(kk, mk, Gk) {
-           kk._canInitEmulator = !1;
-           const hk = Object.assign(Object.assign({}, Ek), mk);
-           try {
-             const mk = new Nk(kk),
-               Qk = await Promise.race([Gk(), mk.promise]);
-             mk.clearNetworkTimeout();
-             const ck = await Qk.json();
-             if ("needConfirmation" in ck) throw Wk(kk, "account-exists-with-different-credential", ck);
-             if (Qk.ok && !("errorMessage" in ck)) return ck;
-             {
-               const mk = Qk.ok ? ck.errorMessage : ck.error.message,
-                 [Gk, xk] = mk.split(" : ");
-               if ("FEDERATED_USER_ID_ALREADY_LINKED" === Gk) throw Wk(kk, "credential-already-in-use", ck);
-               if ("EMAIL_EXISTS" === Gk) throw Wk(kk, "email-already-in-use", ck);
- ... (620 more removed lines; see GitHub link above)
+         }), (() => {
+           window.__VM.push(((VV, GV) => {
+             GV.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1175-L3068` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/341.js#L53-L56) · [Before (L1175-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/341.js#L1175-L3068)

```diff
-         }
- 
-         function Im(kk) {
-           return `__${kk}${Math.floor(1e6*Math.random())}`
-         }
-         class Tm {
-           constructor(kk) {
-             this.type = "recaptcha-enterprise", this.auth = am(kk)
-           }
-           async verify() {
-             let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
-               mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- 
-             function Gk(mk, Gk, Qk) {
-               const hk = window.grecaptcha;
-               Pm(hk) ? hk.enterprise.ready((() => {
- ... (1878 more removed lines; see GitHub link above)
+         })),
+         GV = GV => {
+           VV.onLogin(GV.type).catch((VV => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", VV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3070-L4026` → after: `L58-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L58-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/341.js#L58-L65) · [Before (L3070-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/341.js#L3070-L4026)

```diff
-         }
-         async function EQ(kk, mk, Gk) {
-           const Qk = aQ(kk, !0).put({
-             [uQ]: mk,
-             value: Gk
-           });
-           return new DQ(Qk).toPromise()
-         }
- 
-         function YQ(kk, mk) {
-           const Gk = aQ(kk, !0).delete(mk);
-           return new DQ(Gk).toPromise()
-         }
-         class OQ {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
- ... (941 more removed lines; see GitHub link above)
+         },
+         FV = yV.userContextManager.peekCurrentUserContext();
+       null !== FV && GV(FV), KV.i.subscribe("userContextUpdated", GV)
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const VV in modules) Object.freeze(modules[VV]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L9` → after: `L4-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L145) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L9)

```diff
-   43963: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       VenatusHashedEmailId: () => jk,
-       hashEmailForVenatus: () => Zk,
-       normaliseEmailForVenatus: () => dk,
-       startVenatusHashedEmailId: () => Mk
+   43945: (VV, GV, FV) => {
+     FV.d(GV, {
+       $c: () => RV,
+       $e: () => WF,
+       Ab: () => ZV,
+       Ac: () => kG,
+       Ad: () => nG,
+       Ae: () => CF,
+       B: () => HV,
+       Bb: () => FF,
+       Bf: () => Kk,
+       Bg: () => nF,
+       Cb: () => GF,
+       Df: () => Fk,
+       Ec: () => XG,
+       Ed: () => WV,
+ ... (126 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11-L16` → after: `L147-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L147-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/342.js#L147-L920) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/342.js#L11-L16)

```diff
-     var Qk = Gk(1055),
-       hk = Gk(1143),
-       ck = Gk(1707),
-       xk = Gk(6213),
-       Hk = Gk(27),
-       Jk = Gk(1362);
+     const kV = -2147483648,
+       iV = 12,
+       lV = 12,
+       fV = 4095,
+       KV = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       yV = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (758 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L19-L21` → after: `L923-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L923-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/342.js#L923-L941) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/342.js#L19-L21)

```diff
-       const mk = kk.trim().toLowerCase(),
-         Gk = mk.lastIndexOf("@");
-       return "gmail.com" !== mk.slice(Gk + 1) ? mk : `${mk.slice(0,Gk).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       return dF.buffer !== VV.buffer && (dF = new Uint8Array(VV.buffer)), dF
+     }
+ 
+     function MF(VV, GV, FV) {
+       const kV = VV.EX(66, GV, 4);
+       if (kV < 0) return !1;
+       return VV.view.setUint8(kV + 0, FV), !0
+     }
+ 
+     function LF(VV, GV, FV) {
+       const kV = VV.EX(67, GV, 4);
+       if (kV < 0) return !1;
+       return VV.view.setUint32(kV + 0, FV, !0), !0
+     }
+ 
+     function jF(VV, GV, FV) {
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L23-L25` → after: `L943-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L943-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/342.js#L943-L1281) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/342.js#L23-L25)

```diff
-     async function Zk(kk) {
-       const mk = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(dk(kk)));
-       return (0, xk.j)(new Uint8Array(mk))
+ 
+     function RF(VV, GV, FV, kV) {
+       const iV = VV.EX(69, GV, 4 + kV.length);
+       if (iV < 0) return !1;
+       const lV = VV.view;
+       return lV.setUint8(iV + 0, FV), XF(lV).set(kV, lV.byteOffset + iV + 4), !0
+     }
+ 
+     function eF(VV, GV, FV, kV, iV) {
+       const lV = VV.EX(128, GV, 4 + iV.length);
+       if (lV < 0) return !1;
+       const fV = VV.view;
+       return fV.setUint8(lV + 0, FV), fV.setUint16(lV + 2, kV, !0), XF(fV).set(iV, fV.byteOffset + lV + 4), !0
+     }
+ 
+     function gF(VV, GV, FV) {
+ ... (323 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L28-L60` → after: `L1284-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1284-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/342.js#L1284-L1430) · [Before (L28-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/342.js#L28-L60)

```diff
-       constructor(kk, mk, Gk) {
-         this.firebaseSdk = kk, this.setHashedEmail = mk, this.clearHashedEmail = Gk, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(kk) {
-         const mk = ++this.latestUpdate,
-           Gk = (0, Qk.k)(hk.p, kk) ? await this.emailOf(kk) : null,
-           ck = null === Gk ? null : await Zk(Gk);
-         mk === this.latestUpdate && ck !== this.sentHash && (this.sentHash = ck, null === ck ? this.clearHashedEmail() : this.setHashedEmail(ck))
-       }
-       async emailOf(kk) {
-         var mk, Gk;
-         const Qk = null !== (mk = await (null === (Gk = await this.firebaseSdk()) || void 0 === Gk ? void 0 : Gk.getCurrentUserEmail(kk))) && void 0 !== mk ? mk : null;
-         return null === Qk && console.warn(`AD: The ${kk} login has no email to hash for Venatus`), Qk
-       }
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       constructor(VV, GV) {
+         this.core = VV, this.afterCall = GV
+       }
+       canModify(VV, GV, FV) {
+         const kV = this.core.N7(VV, GV, FV);
+         return this.afterCall(), kV
+       }
+       terrainBlocked(VV, GV, FV, kV, iV) {
+         const lV = this.core.DVV(VV, GV, FV, kV, iV);
+         return this.afterCall(), lV
+       }
+       tM(VV, GV, FV, kV) {
+         const iV = this.core.yVV(VV, GV, FV, kV);
+         return this.afterCall(), iV
+       }
+       blockData(VV, GV, FV) {
+ ... (131 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L4-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L457) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L4)

```diff
-   43969: (kk, mk, Gk) => {
+   43970: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => KV,
+       i: () => fV
+     });
+     var kV = FV(43974),
+       iV = FV(7861),
+       lV = FV(43977);
+ 
+     function fV(VV) {
+       return VV.payloadKind === iV.vc.Msgpack ? (0, kV.e)(VV.payload) : void 0
+     }
+ 
+     function KV(VV, GV) {
+       if (GV.payloadKind === iV.vc.Bytes || GV.payloadKind === iV.vc.MsgpackBin) return (0, lV.b)(VV, GV.payload)
+ ... (438 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L7-L16` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L460) · [Before (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L7-L16)

```diff
-       $b: () => rk,
-       $e: () => iG,
-       A: () => ym,
-       Ae: () => kQ,
-       Af: () => QQ,
-       Bb: () => hG,
-       Cc: () => Bk,
-       Dc: () => zk,
-       Dd: () => Jk,
-       De: () => aG,
+       C: () => pV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L22-L53` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L463-L467) · [Before (L22-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L22-L53)

```diff
-       Fc: () => hm,
-       Ff: () => HQ,
-       Gb: () => em,
-       Gd: () => Zk,
-       Hc: () => Mm,
-       He: () => tG,
-       Id: () => gm,
-       J: () => Tk,
-       Jb: () => Jm,
-       Jc: () => Ik,
-       Jd: () => Am,
-       Je: () => DG,
-       Jf: () => rG,
-       Kd: () => tk,
-       Kf: () => PG,
-       Lc: () => Zm,
- ... (16 more removed lines; see GitHub link above)
+       I: () => LV,
+       L: () => TV,
+       O: () => AV,
+       P: () => tV,
+       R: () => dV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L55-L62` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L469) · [Before (L55-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L55-L62)

```diff
-       Sf: () => bG,
-       Tc: () => ik,
-       Td: () => km,
-       Te: () => BG,
-       Tf: () => CG,
-       U: () => nk,
-       Ub: () => fk,
-       Vd: () => Nk,
+       T: () => cV,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L66-L80` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L472-L473) · [Before (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L66-L80)

```diff
-       Xb: () => GG,
-       Xc: () => qk,
-       Xd: () => Ck,
-       Xe: () => ZQ,
-       Yb: () => uk,
-       Yd: () => jk,
-       Zb: () => sk,
-       Zf: () => gG,
-       _c: () => Qk,
-       ae: () => ZG,
-       af: () => SG,
-       bd: () => Lk,
-       bg: () => OG,
-       cc: () => Gm,
-       ce: () => JQ,
+       Y: () => RV,
+       cb: () => aV,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L82-L102` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L475) · [Before (L82-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L82-L102)

```diff
-       db: () => Fk,
-       e: () => xk,
-       eb: () => sm,
-       ec: () => Um,
-       ef: () => IG,
-       eg: () => LG,
-       f: () => Pk,
-       fd: () => Hm,
-       gc: () => Ak,
-       gd: () => Uk,
-       ge: () => mQ,
-       hb: () => kG,
-       hd: () => Xk,
-       i: () => Ok,
-       ib: () => yk,
-       ic: () => Dk,
- ... (5 more removed lines; see GitHub link above)
+       g: () => eV,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L108-L114` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L478) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L108-L114)

```diff
-       mb: () => rm,
-       mc: () => xm,
-       me: () => VG,
-       mg: () => qG,
-       ng: () => AG,
-       od: () => HG,
-       of: () => GQ,
+       o: () => qV,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L134-L145` → after: `L482-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L482-L484) · [Before (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L134-L145)

```diff
-       vb: () => xG,
-       vd: () => ak,
-       vg: () => UG,
-       wd: () => Yk,
-       we: () => EG,
-       xb: () => bk,
-       yc: () => dk,
-       yd: () => Ek,
-       yf: () => xQ,
-       z: () => Vk,
-       zc: () => zm,
-       zd: () => Xm
+       w: () => MV,
+       x: () => IV,
+       z: () => fV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L147-L148` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L486) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L147-L148)

```diff
-     const Qk = -2147483648,
-       hk = 12,
+     const kV = 2,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L150-L777` → after: `L488-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L488-L491) · [Before (L150-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L150-L777)

```diff
-       xk = 4095,
-       Hk = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       Jk = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
-         Spectating: 16,
-         AttemptingBreak: 32,
-         Aiming: 64,
- ... (612 more removed lines; see GitHub link above)
+       lV = 27,
+       fV = 40,
+       KV = 52,
+       yV = 59,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L779-L808` → after: `L493-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L493-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L493-L512) · [Before (L779-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L779-L808)

```diff
-       dG = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
-         SoundPos: 41,
-         SoundSet: 42,
- ... (14 more removed lines; see GitHub link above)
+       dV = 83,
+       XV = 84,
+       MV = 89,
+       LV = 91,
+       jV = 93,
+       RV = 94,
+       eV = 95,
+       gV = 97,
+       YV = 101,
+       wV = 102,
+       oV = 73,
+       OV = 16,
+       tV = 86,
+       qV = 60,
+       AV = 17,
+       TV = 56,
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L810-L859` → after: `L514-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L514-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L514-L679) · [Before (L810-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L810-L859)

```diff
-         case 32:
-           return 4 === Qk && (null === (ck = hk.tickEnd) || void 0 === ck || ck.call(hk, lm.kM(mk, Gk)), !0);
-         case 33:
-           return 12 === Qk && (null === (xk = hk.entitySpawned) || void 0 === xk || xk.call(hk, pm.serverId(mk, Gk), pm.index(mk, Gk), pm.kind(mk, Gk)), !0);
-         case 34:
-           return 12 === Qk && (null === (Hk = hk.entityDespawned) || void 0 === Hk || Hk.call(hk, pm.serverId(mk, Gk), pm.index(mk, Gk), pm.kind(mk, Gk)), !0);
-         case 39:
-           return !(Qk < 20) && (null === (Jk = hk.changeBlockFail) || void 0 === Jk || Jk.call(hk, qm.pos(mk, Gk, 0), qm.pos(mk, Gk, 1), qm.pos(mk, Gk, 2), qm.actual(mk, Gk), qm.dataLen(mk, Gk), Gk + 20, Qk - 20), !0);
-         case 46:
-           return 0 === Qk && (null === (dk = hk.changeBlockFailEnd) || void 0 === dk || dk.call(hk), !0);
-         case 48:
-           return 20 === Qk && (null === (Zk = hk.inventoryEvent) || void 0 === Zk || Zk.call(hk, Cm.what(mk, Gk), Cm.value(mk, Gk), Cm.pos(mk, Gk, 0), Cm.pos(mk, Gk, 1), Cm.pos(mk, Gk, 2), Cm.block(mk, Gk)), !0);
-         case 49:
-           return 4 === Qk && (null === (jk = hk.heldItemChanged) || void 0 === jk || jk.call(hk, om.item(mk, Gk), om.slot(mk, Gk)), !0);
-         case 50:
-           return 16 === Qk && (null === (Mk = hk.shotDamage) || void 0 === Mk || Mk.call(hk, Rm.target(mk, Gk), Rm.damage(mk, Gk), Rm.distance(mk, Gk), Rm.crit(mk, Gk)), !0);
- ... (34 more removed lines; see GitHub link above)
+         case kV:
+           return function(VV) {
+             return {
+               Ei: NV(VV),
+               Zi: VV.float(),
+               Wi: VV.long()
+             }
+           }(GV);
+         case iV:
+           return function(VV) {
+             return {
+               rG: UV(VV),
+               ZG: UV(VV)
+             }
+           }(GV);
+         case lV:
+ ... (150 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L861` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L681) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L861)

```diff
-           return !1
+           throw new Error(`no reader for to-client message ${VV}`)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L996-L999` → after: `L685-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L685-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L685-L688) · [Before (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L996-L999)

```diff
-     function LG(kk, mk, Gk) {
-       const Qk = kk.Vj(258, mk, 4);
-       if (Qk < 0) return !1;
-       return kk.view.setUint8(Qk + 0, Gk), !0
+     function BV(VV) {
+       return {
+         entityName: VV.str()
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1002-L1009` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L691-L693) · [Before (L1002-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1002-L1009)

```diff
-     function iG(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
-       const dk = kk.Vj(320, mk, 48 + Jk.length);
-       if (dk < 0) return !1;
-       const Zk = kk.view;
-       Zk.setUint32(dk + 0, Gk, !0), Zk.setUint16(dk + 4, Qk, !0), Zk.setUint16(dk + 6, hk, !0), Zk.setUint32(dk + 8, ck, !0);
-       for (let jk = 0; jk < 3; jk++) Zk.setFloat64(dk + 12 + 8 * jk, xk[jk], !0);
-       for (let jk = 0; jk < 3; jk++) Zk.setFloat32(dk + 36 + 4 * jk, Hk[jk], !0);
-       return nG(Zk).set(Jk, Zk.byteOffset + dk + 48), !0
+     function mV(VV) {
+       const GV = VV.index(4);
+       return 0 === GV ? VV.str() : 1 === GV ? VV.long() : 2 === GV ? VV.bool() : BV(VV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1012-L1019` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L696-L699) · [Before (L1012-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1012-L1019)

```diff
-     function IG(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
-       const dk = kk.Vj(321, mk, 48 + Jk.length);
-       if (dk < 0) return !1;
-       const Zk = kk.view;
-       Zk.setUint32(dk + 0, Gk, !0), Zk.setInt32(dk + 4, Qk, !0), Zk.setUint16(dk + 8, hk, !0), Zk.setUint16(dk + 10, ck, !0);
-       for (let jk = 0; jk < 3; jk++) Zk.setFloat64(dk + 12 + 8 * jk, xk[jk], !0);
-       for (let jk = 0; jk < 3; jk++) Zk.setFloat32(dk + 36 + 4 * jk, Hk[jk], !0);
-       return nG(Zk).set(Jk, Zk.byteOffset + dk + 48), !0
+     function DV(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return VV.map(mV)
+       }(VV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1022-L1029` → after: `L702-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L702-L706) · [Before (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1022-L1029)

```diff
-     function TG(kk, mk, Gk, Qk, hk, ck, xk) {
-       const Hk = kk.Vj(322, mk, 44 + xk.length);
-       if (Hk < 0) return !1;
-       const Jk = kk.view;
-       Jk.setUint32(Hk + 0, Gk, !0), Jk.setUint32(Hk + 4, Qk, !0);
-       for (let dk = 0; dk < 3; dk++) Jk.setFloat64(Hk + 8 + 8 * dk, hk[dk], !0);
-       for (let dk = 0; dk < 3; dk++) Jk.setFloat32(Hk + 32 + 4 * dk, ck[dk], !0);
-       return nG(Jk).set(xk, Jk.byteOffset + Hk + 44), !0
+     function CV(VV) {
+       return {
+         translationKey: VV.str(),
+         params: DV(VV)
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1032-L1035` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L709-L710) · [Before (L1032-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1032-L1035)

```diff
-     function vG(kk, mk, Gk) {
-       const Qk = kk.Vj(323, mk, 4);
-       if (Qk < 0) return !1;
-       return kk.view.setUint32(Qk + 0, Gk, !0), !0
+     function UV(VV) {
+       return 0 === VV.index(2) ? null : VV.str()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1038-L1044` → after: `L713-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L713-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L713-L720) · [Before (L1038-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1038-L1044)

```diff
-     function SG(kk, mk, Gk, Qk, hk, ck) {
-       const xk = kk.Vj(324, mk, 32 + ck.length);
-       if (xk < 0) return !1;
-       const Hk = kk.view;
-       Hk.setUint32(xk + 0, Gk, !0), Hk.setUint32(xk + 4, Qk, !0);
-       for (let Jk = 0; Jk < 3; Jk++) Hk.setFloat64(xk + 8 + 8 * Jk, hk[Jk], !0);
-       return nG(Hk).set(ck, Hk.byteOffset + xk + 32), !0
+     function JV(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           color: UV(VV),
+           colour: UV(VV),
+           fontSize: UV(VV)
+         }
+       }(VV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1047-L1048` → after: `L723-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L723-L727) · [Before (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1047-L1048)

```diff
-     function uG(kk, mk) {
-       return !(kk.Vj(325, mk, 0) < 0)
+     function EV(VV) {
+       return {
+         icon: VV.str(),
+         style: JV(VV)
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1051-L1055` → after: `L730-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L730-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L730-L738) · [Before (L1051-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1051-L1055)

```diff
-     function DG(kk, mk, Gk, Qk, hk, ck) {
-       const xk = kk.Vj(384, mk, 16);
-       if (xk < 0) return !1;
-       const Hk = kk.view;
-       return Hk.setUint32(xk + 0, Gk, !0), Hk.setUint32(xk + 4, Qk, !0), Hk.setFloat32(xk + 8, hk, !0), Hk.setFloat32(xk + 12, ck, !0), !0
+     function uV(VV) {
+       const GV = VV.index(3);
+       return 0 === GV ? {
+         string: VV.str()
+       } : 1 === GV ? {
+         styledEntityName: BV(VV)
+       } : {
+         styledTranslatedText: CV(VV)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1058-L1064` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L741-L743) · [Before (L1058-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1058-L1064)

```diff
-     function aG(kk, mk, Gk, Qk, hk, ck, xk) {
-       const Hk = kk.Vj(385, mk, 36 + xk.length);
-       if (Hk < 0) return !1;
-       const Jk = kk.view;
-       Jk.setUint32(Hk + 0, Gk, !0), Jk.setUint32(Hk + 4, Qk, !0);
-       for (let dk = 0; dk < 3; dk++) Jk.setFloat64(Hk + 8 + 8 * dk, hk[dk], !0);
-       return Jk.setUint32(Hk + 32, ck, !0), nG(Jk).set(xk, Jk.byteOffset + Hk + 36), !0
+     function rV(VV) {
+       const GV = VV.index(3);
+       return 0 === GV ? null : 1 === GV ? VV.str() : VV.long()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1067-L1074` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L746-L747) · [Before (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1067-L1074)

```diff
-     function wG(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
-       const dk = kk.Vj(386, mk, 56 + Jk.length);
-       if (dk < 0) return !1;
-       const Zk = kk.view;
-       Zk.setUint32(dk + 0, Gk, !0), Zk.setUint8(dk + 4, Qk);
-       for (let jk = 0; jk < 4; jk++) Zk.setFloat32(dk + 8 + 4 * jk, hk[jk], !0);
-       for (let jk = 0; jk < 3; jk++) Zk.setFloat64(dk + 24 + 8 * jk, ck[jk], !0);
-       return Zk.setUint32(dk + 48, xk, !0), Zk.setUint32(dk + 52, Hk, !0), nG(Zk).set(Jk, Zk.byteOffset + dk + 56), !0
+     function ZV(VV) {
+       return 0 === VV.index(2) ? null : VV.float()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1077-L1086` → after: `L750-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L750-L760) · [Before (L1077-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1077-L1086)

```diff
-     function EG(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
-       const dk = kk.Vj(387, mk, 56);
-       if (dk < 0) return !1;
-       const Zk = kk.view;
-       Zk.setUint32(dk + 0, Gk, !0), Zk.setUint16(dk + 4, Qk, !0), Zk.setUint8(dk + 6, hk);
-       for (let jk = 0; jk < 3; jk++) Zk.setFloat64(dk + 8 + 8 * jk, ck[jk], !0);
-       for (let jk = 0; jk < 2; jk++) Zk.setFloat32(dk + 32 + 4 * jk, xk[jk], !0);
-       Zk.setFloat32(dk + 40, Hk, !0);
-       for (let jk = 0; jk < 3; jk++) Zk.setFloat32(dk + 44 + 4 * jk, Jk[jk], !0);
-       return !0
+     function WV(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           color: UV(VV),
+           colour: UV(VV),
+           fontWeight: rV(VV),
+           fontStyle: UV(VV),
+           fontSize: UV(VV),
+           opacity: ZV(VV)
+         }
+       }(VV)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1089-L1092` → after: `L763-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L763-L768) · [Before (L1089-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1089-L1092)

```diff
-     function YG(kk, mk, Gk) {
-       const Qk = kk.Vj(388, mk, 4);
-       if (Qk < 0) return !1;
-       return kk.view.setUint32(Qk + 0, Gk, !0), !0
+     function vV(VV) {
+       return {
+         str: uV(VV),
+         style: WV(VV),
+         clickableUrl: UV(VV)
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1095-L1099` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L771-L772) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1095-L1099)

```diff
-     function OG(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(389, mk, 8);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       return ck.setInt32(hk + 0, Gk, !0), ck.setFloat32(hk + 4, Qk, !0), !0
+     function SV(VV) {
+       return VV.str()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1102-L1106` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L775-L776) · [Before (L1102-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1102-L1106)

```diff
-     function KG(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(390, mk, 8);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       return ck.setInt32(hk + 0, Gk, !0), ck.setFloat32(hk + 4, Qk, !0), !0
+     function PV(VV) {
+       return VV.TX(SV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1109-L1113` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L779-L780) · [Before (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1109-L1113)

```diff
-     function bG(kk, mk, Gk, Qk, hk, ck) {
-       const xk = kk.Vj(391, mk, 12);
-       if (xk < 0) return !1;
-       const Hk = kk.view;
-       return Hk.setFloat32(xk + 0, Gk, !0), Hk.setFloat32(xk + 4, Qk, !0), Hk.setUint8(xk + 8, hk), Hk.setUint8(xk + 9, ck), !0
+     function HV(VV) {
+       return 0 === VV.index(2) ? null : PV(VV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1116-L1119` → after: `L783-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L783-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L783-L791) · [Before (L1116-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1116-L1119)

```diff
-     function tG(kk, mk, Gk) {
-       const Qk = kk.Vj(392, mk, 4);
-       if (Qk < 0) return !1;
-       return kk.view.setUint32(Qk + 0, Gk, !0), !0
+     function nV(VV) {
+       return {
+         type: VV.str(),
+         progress: VV.float(),
+         width: UV(VV),
+         height: UV(VV),
+         colours: HV(VV),
+         backgroundColour: UV(VV)
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1122-L1126` → after: `L794-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L794-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L794-L799) · [Before (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1122-L1126)

```diff
-     function BG(kk, mk, Gk, Qk, hk) {
-       const ck = kk.Vj(393, mk, 12);
-       if (ck < 0) return !1;
-       const xk = kk.view;
-       return xk.setUint32(ck + 0, Gk, !0), xk.setUint16(ck + 4, Qk, !0), xk.setFloat32(ck + 8, hk, !0), !0
+     function xV(VV) {
+       return {
+         type: VV.str(),
+         action: VV.str(),
+         style: WV(VV)
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1129-L1137` → after: `L802-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L802-L818) · [Before (L1129-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1129-L1137)

```diff
-     function NG(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk) {
-       const nk = kk.Vj(394, mk, 60 + Mk.length);
-       if (nk < 0) return !1;
-       const ek = kk.view;
-       ek.setUint32(nk + 0, Gk, !0), ek.setUint16(nk + 4, Qk, !0), ek.setUint8(nk + 6, hk), ek.setUint8(nk + 7, ck);
-       for (let Xk = 0; Xk < 3; Xk++) ek.setFloat64(nk + 8 + 8 * Xk, xk[Xk], !0);
-       ek.setFloat32(nk + 32, Hk, !0), ek.setInt32(nk + 36, Jk, !0);
-       for (let Xk = 0; Xk < 3; Xk++) ek.setFloat32(nk + 40 + 4 * Xk, dk[Xk], !0);
-       return ek.setFloat32(nk + 52, Zk, !0), ek.setFloat32(nk + 56, jk, !0), nG(ek).set(Mk, ek.byteOffset + nk + 60), !0
+     function sV(VV) {
+       const GV = VV.index(7);
+       return 0 === GV ? {
+         string: VV.str()
+       } : 1 === GV ? {
+         entityName: BV(VV)
+       } : 2 === GV ? {
+         translatedText: CV(VV)
+       } : 3 === GV ? {
+         styledIcon: EV(VV)
+       } : 4 === GV ? {
+         ui: vV(VV)
+       } : 5 === GV ? {
+         styledProgressBar: nV(VV)
+       } : {
+         styledKeyBinding: xV(VV)
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1140-L1143` → after: `L821-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L821-L822) · [Before (L1140-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1140-L1143)

```diff
-     function WG(kk, mk, Gk) {
-       const Qk = kk.Vj(398, mk, 4);
-       if (Qk < 0) return !1;
-       return kk.view.setUint32(Qk + 0, Gk, !0), !0
+     function NV(VV) {
+       return VV.TX(sV)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1146-L1150` → after: `L826-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L826-L827) · [Before (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1146-L1150)

```diff
-     function VG(kk, mk, Gk, Qk, hk) {
-       const ck = kk.Vj(399, mk, 12);
-       if (ck < 0) return !1;
-       const xk = kk.view;
-       return xk.setUint32(ck + 0, Gk, !0), xk.setUint32(ck + 4, Qk, !0), xk.setFloat32(ck + 8, hk, !0), !0
+     function bV(VV) {
+       return zV[VV.index(5)]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1153-L1158` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L830-L831) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1153-L1158)

```diff
-     function zG(kk, mk, Gk) {
-       const Qk = kk.Vj(400, mk, 128);
-       if (Qk < 0) return !1;
-       const hk = kk.view;
-       for (let ck = 0; ck < 32; ck++) hk.setFloat32(Qk + 0 + 4 * ck, Gk[ck], !0);
-       return !0
+     function hV(VV) {
+       return 0 === VV.index(2) ? null : VV.double()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1161-L1164` → after: `L834-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L834-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L834-L846) · [Before (L1161-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1161-L1164)

```diff
-     function AG(kk, mk, Gk) {
-       const Qk = kk.Vj(448, mk, 4);
-       if (Qk < 0) return !1;
-       return kk.view.setFloat32(Qk + 0, Gk, !0), !0
+     function QV(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           bi: hV(VV),
+           Qi: VV.double(),
+           Vl: VV.double(),
+           Gl: VV.bool(),
+           description: NV(VV),
+           Fl: VV.str(),
+           scale: hV(VV),
+           rotation: hV(VV)
+         }
+       }(VV)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1167-L1172` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L849-L850) · [Before (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1167-L1172)

```diff
-     function yG(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(450, mk, 12);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       for (let xk = 0; xk < 2; xk++) ck.setFloat32(hk + 0 + 4 * xk, Gk[xk], !0);
-       return ck.setUint8(hk + 8, Qk), !0
+     function VG(VV) {
+       return 0 === VV.index(2) ? null : VV.bool()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1175-L1179` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L853-L864) · [Before (L1175-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1175-L1179)

```diff
-     function FG(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(452, mk, 8);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       return ck.setFloat32(hk + 0, Gk, !0), ck.setUint8(hk + 4, Qk), !0
+     function GG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           il: VV.double(),
+           icon: VV.str(),
+           label: NV(VV),
+           fl: VV.bool(),
+           scale: hV(VV),
+           rotation: hV(VV),
+           Kl: VG(VV)
+         }
+       }(VV)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1182-L1186` → after: `L867-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L867-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L867-L882) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1182-L1186)

```diff
-     function fG(kk, mk, Gk, Qk, hk) {
-       const ck = kk.Vj(454, mk, 4);
-       if (ck < 0) return !1;
-       const xk = kk.view;
-       return xk.setUint8(ck + 0, Gk), xk.setUint8(ck + 1, Qk), xk.setUint8(ck + 2, hk), !0
+     function FG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           bi: hV(VV),
+           Il: VV.double(),
+           dl: VV.double(),
+           Xl: VV.double(),
+           gravity: VV.double(),
+           Ml: VV.double(),
+           Ll: VV.double(),
+           jl: VV.double(),
+           Gl: VV.bool(),
+           description: NV(VV),
+           icon: UV(VV)
+         }
+       }(VV)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1189-L1194` → after: `L885-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L885-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L885-L895) · [Before (L1189-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1189-L1194)

```diff
-     function rG(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(455, mk, 40);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       for (let xk = 0; xk < 9; xk++) ck.setInt32(hk + 0 + 4 * xk, Gk[xk], !0);
-       return ck.setUint32(hk + 36, Qk, !0), !0
+     function kG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           speed: VV.double(),
+           el: VV.double(),
+           label: NV(VV),
+           icon: UV(VV),
+           scale: hV(VV),
+           rotation: hV(VV)
+         }
+       }(VV)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1197-L1201` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L898-L899) · [Before (L1197-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1197-L1201)

```diff
-     function sG(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(456, mk, 8);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       return ck.setFloat32(hk + 0, Gk, !0), ck.setUint8(hk + 4, Qk), !0
+     function iG(VV) {
+       return 0 === VV.index(2) ? null : VV.long()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1204-L1210` → after: `L902-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L902-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L902-L912) · [Before (L1204-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1204-L1210)

```diff
-     function kQ(kk, mk, Gk, Qk, hk) {
-       const ck = kk.Vj(457, mk, 16);
-       if (ck < 0) return !1;
-       const xk = kk.view;
-       for (let Hk = 0; Hk < 3; Hk++) xk.setInt32(ck + 0 + 4 * Hk, Gk[Hk], !0);
-       for (let Hk = 0; Hk < 3; Hk++) xk.setInt8(ck + 12 + 1 * Hk, Qk[Hk]);
-       return xk.setUint8(ck + 15, hk), !0
+     function lG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           Yl: VV.long(),
+           wl: VV.double(),
+           ol: VV.double(),
+           Ol: iG(VV),
+           label: NV(VV),
+           icon: UV(VV)
+         }
+       }(VV)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1213-L1218` → after: `L915-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L915-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L915-L923) · [Before (L1213-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1213-L1218)

```diff
-     function mQ(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(458, mk, 16);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       for (let xk = 0; xk < 3; xk++) ck.setFloat32(hk + 0 + 4 * xk, Gk[xk], !0);
-       return ck.setFloat32(hk + 12, Qk, !0), !0
+     function fG(VV) {
+       return {
+         type: bV(VV),
+         progressBar: QV(VV),
+         timedClick: GG(VV),
+         gravityBar: FG(VV),
+         precisionBar: kG(VV),
+         rhythmClick: lG(VV)
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1221-L1225` → after: `L927-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L927-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L927-L930) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1221-L1225)

```diff
-     function GQ(kk, mk, Gk, Qk, hk) {
-       const ck = kk.Vj(459, mk, 12);
-       if (ck < 0) return !1;
-       const xk = kk.view;
-       return xk.setInt32(ck + 0, Gk, !0), xk.setUint32(ck + 4, Qk, !0), xk.setUint8(ck + 8, hk), !0
+     function yG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return KG[VV.index(2)]
+       }(VV)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1228-L1232` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L933-L934) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1228-L1232)

```diff
-     function QQ(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(530, mk, 4 + Qk.length);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       return ck.setUint8(hk + 0, Gk), nG(ck).set(Qk, ck.byteOffset + hk + 4), !0
+     function IG(VV) {
+       return VV.float()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1235-L1239` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L937-L938) · [Before (L1235-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1235-L1239)

```diff
-     function hQ(kk, mk, Gk, Qk, hk, ck) {
-       const xk = kk.Vj(531, mk, 12 + ck.length);
-       if (xk < 0) return !1;
-       const Hk = kk.view;
-       return Hk.setFloat32(xk + 0, Gk, !0), Hk.setFloat32(xk + 4, Qk, !0), Hk.setUint32(xk + 8, hk, !0), nG(Hk).set(ck, Hk.byteOffset + xk + 12), !0
+     function dG(VV) {
+       return VV.TX(IG)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1242-L1246` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L941-L942) · [Before (L1242-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1242-L1246)

```diff
-     function cQ(kk, mk, Gk, Qk, hk, ck) {
-       const xk = kk.Vj(532, mk, 12 + ck.length);
-       if (xk < 0) return !1;
-       const Hk = kk.view;
-       return Hk.setInt32(xk + 0, Gk, !0), Hk.setInt32(xk + 4, Qk, !0), Hk.setUint32(xk + 8, hk, !0), nG(Hk).set(ck, Hk.byteOffset + xk + 12), !0
+     function XG(VV) {
+       return 0 === VV.index(2) ? null : dG(VV)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1249-L1253` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L945-L946) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1249-L1253)

```diff
-     function xQ(kk, mk, Gk, Qk, hk) {
-       const ck = kk.Vj(533, mk, 8 + hk.length);
-       if (ck < 0) return !1;
-       const xk = kk.view;
-       return xk.setInt32(ck + 0, Gk, !0), xk.setInt32(ck + 4, Qk, !0), nG(xk).set(hk, xk.byteOffset + ck + 8), !0
+     function MG(VV) {
+       return 0 === VV.index(2) ? null : NV(VV)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1256-L1257` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L949-L950) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1256-L1257)

```diff
-     function HQ(kk, mk) {
-       return !(kk.Vj(576, mk, 0) < 0)
+     function LG(VV) {
+       return VV.long()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1260-L1267` → after: `L953-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L953-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L953-L956) · [Before (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1260-L1267)

```diff
-     function JQ(kk, mk, Gk, Qk, hk, ck) {
-       const xk = kk.Vj(577, mk, 36 + ck.length);
-       if (xk < 0) return !1;
-       const Hk = kk.view;
-       Hk.setUint8(xk + 0, Gk);
-       for (let Jk = 0; Jk < 16; Jk++) Hk.setUint8(xk + 4 + 1 * Jk, Qk[Jk]);
-       for (let Jk = 0; Jk < 16; Jk++) Hk.setUint8(xk + 20 + 1 * Jk, hk[Jk]);
-       return nG(Hk).set(ck, Hk.byteOffset + xk + 36), !0
+     function jG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return VV.TX(LG)
+       }(VV)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1270-L1274` → after: `L959-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L959-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L959-L965) · [Before (L1270-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1270-L1274)

```diff
-     function dQ(kk, mk, Gk, Qk) {
-       const hk = kk.Vj(578, mk, 4 + Qk.length);
-       if (hk < 0) return !1;
-       const ck = kk.view;
-       return ck.setUint8(hk + 0, Gk), nG(ck).set(Qk, ck.byteOffset + hk + 4), !0
+     function RG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           LV: VV.str(),
+           wV: VV.long()
+         }
+       }(VV)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1277-L1281` → after: `L968-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L968-L970) · [Before (L1277-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1277-L1281)

```diff
-     function ZQ(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
-       const Jk = kk.Vj(579, mk, 36);
-       if (Jk < 0) return !1;
-       const dk = kk.view;
-       return dk.setFloat64(Jk + 0, Gk, !0), dk.setFloat64(Jk + 8, Qk, !0), dk.setFloat64(Jk + 16, hk, !0), dk.setFloat64(Jk + 24, ck, !0), dk.setUint16(Jk + 32, xk, !0), dk.setUint8(Jk + 34, Hk), !0
+     function eG(VV) {
+       const GV = VV.index(3);
+       return 0 === GV ? null : 1 === GV ? VV.str() : CV(VV)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1283-L1397` → after: `L972-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L972-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L972-L977) · [Before (L1283-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1283-L1397)

```diff
-     class jQ {
-       constructor(kk, mk) {
-         this.core = kk, this.afterCall = mk
-       }
-       canModify(kk, mk, Gk) {
-         const Qk = this.core.JF(kk, mk, Gk);
-         return this.afterCall(), Qk
-       }
-       terrainBlocked(kk, mk, Gk, Qk, hk) {
-         const ck = this.core.Rkk(kk, mk, Gk, Qk, hk);
-         return this.afterCall(), ck
-       }
-       IM(kk, mk, Gk, Qk) {
-         const hk = this.core.Gkk(kk, mk, Gk, Qk);
-         return this.afterCall(), hk
-       }
- ... (99 more removed lines; see GitHub link above)
+ 
+     function gG(VV) {
+       return {
+         yi: VV.str(),
+         Ii: VV.str(),
+         di: VV.str()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1399-L1401` → after: `L979-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L979-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L979-L986) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1399-L1401)

```diff
-       salvageRecipe(kk) {
-         const mk = this.core.I5(kk);
-         return this.afterCall(), mk
+     }
+ 
+     function YG(VV) {
+       return {
+         qV: VV.str(),
+         AV: UV(VV),
+         TV: UV(VV),
+         cV: PV(VV)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1403-L1405` → after: `L988-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L988-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L988-L999) · [Before (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1403-L1405)

```diff
-       craftingView(kk, mk, Gk) {
-         const Qk = this.core.uF(kk, mk, Gk);
-         return this.afterCall(), Qk
+     }
+ 
+     function wG(VV) {
+       return VV.TX(YG)
+     }
+ 
+     function oG(VV) {
+       return {
+         pF: VV.str(),
+         x: VV.long(),
+         y: VV.long(),
+         z: VV.long()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1407-L1409` → after: `L1001-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1001-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L1001-L1026) · [Before (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1407-L1409)

```diff
-       directorView() {
-         const kk = this.core.o4();
-         return this.afterCall(), kk
+     }
+ 
+     function OG(VV) {
+       return VV.TX(oG)
+     }
+ 
+     function tG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           zF: VV.float(),
+           bF: VV.long(),
+           hF: VV.long()
+         }
+       }(VV)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1411-L1413` → after: `L1028-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1028-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L1028-L1039) · [Before (L1411-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1411-L1413)

```diff
-       directorDefaultPose() {
-         const kk = this.core.YF();
-         return this.afterCall(), kk
+     }
+ 
+     function AG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return VV.TX(qG)
+       }(VV)
+     }
+ 
+     function TG(VV) {
+       return {
+         rF: VV.str(),
+         ZF: AG(VV)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1415-L1417` → after: `L1041-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1041-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L1041-L1046) · [Before (L1415-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1415-L1417)

```diff
-       directorEntity(kk) {
-         const mk = this.core.B3(kk);
-         return this.afterCall(), mk
+     }
+ 
+     function cG(VV) {
+       return {
+         blockName: VV.str(),
+         frequency: VV.float()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1419-L1421` → after: `L1048-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1048-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L1048-L1059) · [Before (L1419-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1419-L1421)

```diff
-       directorPose(kk, mk, Gk, Qk, hk, ck) {
-         const xk = this.core.q4(kk, mk, Gk, Qk, hk, ck);
-         return this.afterCall(), xk
+     }
+ 
+     function pG(VV) {
+       return VV.TX(cG)
+     }
+ 
+     function aG(VV) {
+       return {
+         Gk: VV.str(),
+         Fk: VV.str(),
+         frequency: VV.float(),
+         kk: pG(VV)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1423-L1425` → after: `L1061-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1061-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L1061-L1074) · [Before (L1423-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1423-L1425)

```diff
-       passTimings(kk) {
-         const mk = this.core.R_(kk);
-         return this.afterCall(), mk
+     }
+ 
+     function BG(VV) {
+       return VV.TX(aG)
+     }
+ 
+     function mG(VV) {
+       return {
+         blockName: VV.str(),
+         radius: VV.long(),
+         Kk: VV.long(),
+         DF: VV.long(),
+         CF: VV.long(),
+         yk: VV.float()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1427-L1429` → after: `L1076-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1076-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/343.js#L1076-L1090) · [Before (L1427-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/343.js#L1427-L1429)

```diff
-       drawCensus() {
-         const kk = this.core.O4();
-         return this.afterCall(), kk
+     }
+ 
+     function DG(VV) {
+       return VV.TX(mG)
+     }
+ 
+     function CG(VV) {
+       return {
+         DF: VV.long(),
+         CF: VV.long(),
+         UF: VV.long(),
+         JF: VV.bool(),
+         EF: TG(VV),
+         QF: BG(VV),
+         lk: DG(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L4)

```diff
-   44002: (kk, mk, Gk) => {
+   44201: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L8)

```diff
-       h: () => xk
+       f: () => gV,
+       j: () => eV,
+       m: () => RV,
+       n: () => LV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L10-L23` → after: `L13-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L13-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L13-L68) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L10-L23)

```diff
-     var Qk = Gk(44004),
-       hk = Gk(7786),
-       ck = Gk(44008);
- 
-     function xk(kk) {
-       return kk.payloadKind === hk.Dc.Msgpack ? (0, Qk.e)(kk.payload) : void 0
-     }
- 
-     function Hk(kk, mk) {
-       if (mk.payloadKind === hk.Dc.Bytes || mk.payloadKind === hk.Dc.MsgpackBin) return (0, ck.c)(kk, mk.payload)
-     }
- 
-     function Jk(kk) {
-       return null !== kk && "object" === typeof kk
+     const kV = 4,
+       iV = 1e4;
+     let lV = 0,
+       fV = 0,
+       KV = 0,
+       yV = 0,
+       IV = 0,
+       dV = 0,
+       XV = !1;
+     const MV = [];
+ 
+     function LV(VV) {
+       MV.push(VV), jV()
+     }
+ 
+     function jV() {
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L26` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L71) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L26)

```diff
-   44010: (kk, mk, Gk) => {
+   44142: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L28` → after: `L73-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L73-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L73-L158) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L28)

```diff
-       e: () => jk,
+       b: () => tV,
+       f: () => MV,
+       g: () => wV,
+       j: () => OV,
+       m: () => oV,
+       o: () => qV
+     });
+     var kV = FV(922),
+       iV = FV(21),
+       lV = FV(27),
+       fV = FV(6031),
+       KV = FV(1695),
+       yV = FV(39167),
+       IV = FV(1e3),
+       dV = FV(116),
+       XV = FV(913);
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L31-L32` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L161-L165) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L31-L32)

```diff
-       p: () => Zk,
-       t: () => Uk
+       n: () => rV,
+       q: () => wV,
+       u: () => uV,
+       y: () => EV,
+       z: () => WV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L34-L35` → after: `L167-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L167-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L167-L260) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L34-L35)

```diff
-     var Qk = Gk(7786),
-       hk = Gk(41746);
+     var kV = FV(3376),
+       iV = FV(5913),
+       lV = FV(5921),
+       fV = FV(44201);
+     const KV = 8388608,
+       yV = 65536;
+     const IV = 1e3,
+       dV = 3e4,
+       XV = fV.b,
+       MV = 2,
+       LV = 6e4,
+       jV = 2;
+     class RV extends Error {
+       constructor(VV, GV, FV) {
+         super(`${"fetch"===VV?"fetching":"decoding"} ${GV} failed`, FV), this.stage = VV, this.source = GV, this.name = "ShellImageError"
+       }
+ ... (78 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L37-L211` → after: `L262-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L262-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L262-L374) · [Before (L37-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L37-L211)

```diff
-       xk = new Set,
-       Hk = new Set;
-     let Jk = 0,
-       dk = 0;
- 
-     function Zk(kk, mk) {
-       let Gk = ck.get(kk);
-       return Gk || (Gk = new Set, ck.set(kk, Gk)), Gk.add(mk), () => {
-         Gk.delete(mk)
-       }
-     }
- 
-     function jk() {
-       return 0 !== Jk
-     }
- 
- ... (159 more removed lines; see GitHub link above)
+       pV = new Map;
+     let aV = null;
+ 
+     function BV(VV) {
+       var GV;
+       if (tV = VV, null !== VV) {
+         null === (GV = VV.fn) || void 0 === GV || GV.call(VV, CV);
+         for (const [GV, FV] of qV) mV(VV, GV, FV);
+         qV.clear()
+       }
+     }
+ 
+     function mV(VV, GV, FV) {
+       TV.has(GV) && void 0 !== VV.vx ? VV.vx(GV, FV) : VV.Rx(GV, FV)
+     }
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L214-L257` → after: `L377-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L377-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L377-L391) · [Before (L214-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L214-L257)

```diff
-         }
-         return Qk.decode(Gk.subarray(mk, mk + kk))
-       }
-       bin(kk) {
-         const mk = this.take(kk);
-         return this.bytes.subarray(mk, mk + kk)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(kk) {
-         this.enter();
-         const mk = [];
-         for (let Gk = 0; Gk < kk; Gk++) mk.push(this.value());
-         return this.depth--, mk
-       }
- ... (28 more removed lines; see GitHub link above)
+         }()) {
+         const kV = function(VV, GV, FV, kV) {
+           const iV = `${FV} ${VV}`,
+             lV = cV.get(iV);
+           if (void 0 === lV) {
+             const lV = {
+               key: iV,
+               holders: new Set([kV]),
+               loaded: ZV(VV, GV, FV, !0)
+             };
+             return cV.set(iV, lV), lV.loaded.then((VV => {
+               pV.set(VV.id, lV)
+             }), (() => {
+               cV.get(iV) === lV && cV.delete(iV)
+             })), lV.loaded
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L259-L1122` → after: `L393-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L393-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/344.js#L393-L455) · [Before (L259-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/344.js#L259-L1122)

```diff
-           throw new Error(`msgpack: ext type ${mk} of ${kk} bytes`)
-         }
-       }
-     }
-     const xk = new TextEncoder,
-       Hk = -(2n ** 63n),
-       Jk = 2n ** 63n - 1n,
-       dk = 2n ** 64n - 1n;
- 
-     function Zk(kk) {
-       const mk = new jk;
-       return mk.value(kk, 0), mk.bytes()
-     }
-     class jk {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
- ... (848 more removed lines; see GitHub link above)
+           if (lV.holders.has(kV)) return null;
+           return lV.holders.add(kV), lV.loaded.catch((() => ZV(VV, GV, FV, !0)))
+         }(GV, FV, iV, VV);
+         if (null !== kV) return kV
+       }
+       return ZV(GV, FV, iV, lV)
+     }
+     async function ZV(VV, GV, FV, kV) {
+       const IV = "string" === typeof VV ? VV : null,
+         dV = await gV(VV, GV),
+         XV = await oV(dV, IV, FV),
+         {
+           width: MV,
+           height: LV
+         } = XV,
+         jV = AV++,
+ ... (47 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L5` → after: `L4-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L129) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L5)

```diff
-   44231: (kk, mk, Gk) => {
-     Gk.d(mk, {
+   44150: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV
+     });
+     var kV = FV(1930),
+       iV = FV(897);
+ 
+     function lV() {
+       return Date.now() - performance.now()
+     }
+     class fV {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = lV(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
+           for (const GV of VV) this.viewChanges.push([GV.time, GV.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+ ... (110 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L7-L20` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/345.js#L131-L136) · [Before (L7-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/345.js#L7-L20)

```diff
-       g: () => lk,
-       k: () => gk,
-       l: () => Uk,
-       p: () => Xk,
-       r: () => nk
-     });
-     const Qk = 4,
-       hk = 1e4;
-     let ck = 0,
-       xk = 0,
-       Hk = 0,
-       Jk = 0,
-       dk = 0,
-       Zk = 0,
+       h: () => yV
+     });
+     var kV = FV(7867),
+       iV = FV(4268),
+       lV = FV(7735);
+     let fV = !1,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L22-L44` → after: `L138-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/345.js#L138-L144) · [Before (L22-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/345.js#L22-L44)

```diff
-     const Mk = [];
- 
-     function nk(kk) {
-       Mk.push(kk), ek()
-     }
- 
-     function ek() {
-       if (!jk) {
-         jk = !0;
-         try {
-           for (; Zk < Qk && Mk.length > 0;) {
-             const kk = Mk.shift();
-             Zk++;
-             let mk = !1;
-             const Gk = () => {
-                 mk || (mk = !0, clearTimeout(Qk), Zk--, ek())
- ... (7 more removed lines; see GitHub link above)
+ 
+     function yV(VV) {
+       fV = !0;
+       try {
+         VV()
+       } finally {
+         fV = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L49-L71` → after: `L149-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L149-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/345.js#L149-L178) · [Before (L49-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/345.js#L49-L71)

```diff
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       ck += Gk, xk += Gk * kk, Hk += Gk * mk
-     }
- 
-     function Uk() {
-       Jk++
-     }
- 
-     function gk() {
-       dk++
-     }
- 
-     function lk() {
-       return {
-         keptImages: ck,
-         keptImageKiB: Math.round(xk / 1024),
- ... (7 more removed lines; see GitHub link above)
+       if (fV) return !1;
+       switch (VV) {
+         case kV.T.MouseDown:
+         case kV.T.MouseUp:
+         case kV.T.TouchStart:
+         case kV.T.TouchEnd:
+         case kV.T.TouchCancel:
+         case kV.T.TouchButton:
+           return !0;
+         case kV.T.KeyDown:
+         case kV.T.KeyUp:
+           return 0 === (GV & iV.e.Repeat) && !(0, lV.i)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L76-L88` → after: `L182-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/345.js#L182-L192) · [Before (L76-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/345.js#L76-L88)

```diff
-       i: () => Ck,
-       j: () => qk,
-       n: () => Pk
-     });
-     var Qk = Gk(885),
-       hk = Gk(19),
-       ck = Gk(27),
-       xk = Gk(6029),
-       Hk = Gk(1553),
-       Jk = Gk(39030),
-       dk = Gk(960),
-       Zk = Gk(110),
-       jk = Gk(880);
+       k: () => iV
+     });
+     let kV = null;
+ 
+     function iV(VV) {
+       kV = VV
+     }
+ 
+     function lV(VV) {
+       kV === VV && (kV = null)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L92-L115` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/345.js#L196-L201) · [Before (L92-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/345.js#L92-L115)

```diff
-       const mk = (0, xk.G)(),
-         Gk = function(kk, mk) {
-           return {
-             sampleCount: kk.antiAliasing ? 4 : 1,
-             n: (0, xk.A)(kk.pixelScale, mk),
-             pixelated: (0, xk.x)(kk.pixelSmoothing)
-           }
-         }(hk.b.get("clientEscMenuOptions"), mk);
-       return Gk.sampleCount > 1 && (0, Jk.e)() && (Gk.sampleCount = 1), Gk.n = null !== (kk = (0, Jk.s)()) && void 0 !== kk ? kk : Gk.n, Qk.k.includes((0, Zk.getSoftwareRenderer)()) && (Gk.sampleCount = 1, Gk.n = Math.max(Gk.n, (0, xk.A)(jk.m.pixelScale, mk))), Gk
-     }
-     let nk = null,
-       ek = null;
-     const Xk = new Set;
-     let Uk = null;
- 
-     function gk() {
- ... (8 more removed lines; see GitHub link above)
+       null === (VV = kV) || void 0 === VV || VV()
+     }
+   },
+   44152: (VV, GV, FV) => {
+     function kV(VV, GV) {
+       if (!Object.prototype.hasOwnProperty.call(VV, GV)) throw new TypeError("attempted to use private field on non-instance");
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L118-L455` → after: `L204-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L204-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/345.js#L204-L215) · [Before (L118-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/345.js#L118-L455)

```diff
- 
-     function pk(kk) {
-       const mk = (0, xk.k)(),
-         [Gk, Qk] = lk().size(mk);
-       return (0, xk.g)(Gk, Qk, mk, kk.n)
-     }
- 
-     function qk(kk) {
-       var mk, Gk, Qk, hk;
-       const ck = (0, xk.k)(),
-         [Jk, dk] = lk().size(ck);
-       if (Jk <= 0 || dk <= 0) return null;
-       const Zk = (0, xk.g)(Jk, dk, ck, Mk().n);
-       return (0, xk.e)(kk, Zk), kk.style.left = `${null!==(mk=null===(Gk=Uk)||void 0===Gk?void 0:Gk.rect.left)&&void 0!==mk?mk:0}px`, kk.style.top = `${null!==(Qk=null===(hk=Uk)||void 0===hk?void 0:hk.rect.top)&&void 0!==Qk?Qk:0}px`, (0, Hk.ib)(kk.style, Uk), Zk
-     }
- 
- ... (322 more removed lines; see GitHub link above)
+     FV.d(GV, {
+       e: () => kV
+     })
+   },
+   44155: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV
+     });
+     var kV = 0;
+ 
+     function iV(VV) {
+       return "__private_" + kV++ + "_" + VV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L127` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/346.js#L4) · [Before (L4-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L127)

```diff
-   44169: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk
-     });
-     var Qk = Gk(1858),
-       hk = Gk(862);
- 
-     function ck() {
-       return Date.now() - performance.now()
-     }
-     class xk {
-       constructor() {
-         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = ck(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
-           for (const mk of kk) this.viewChanges.push([mk.time, mk.isIntersecting]);
-           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
-         }, this.onHeartbeat = () => {
- ... (108 more removed lines; see GitHub link above)
+   44293: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L184-L197` → after: `L10-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L10-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/346.js#L10-L144) · [Before (L184-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/346.js#L184-L197)

```diff
-     let Qk = null;
- 
-     function hk(kk) {
-       Qk = kk
-     }
- 
-     function ck(kk) {
-       Qk === kk && (Qk = null)
-     }
- 
-     function xk() {
-       var kk;
-       null === (kk = Qk) || void 0 === kk || kk()
-     }
+     var kV = FV(2653),
+       iV = FV(1692),
+       lV = FV(43966),
+       fV = FV(43970),
+       KV = FV(43980);
+     const yV = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(VV) {
+         const GV = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const kV of VV.tV) {
+ ... (119 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L199-L210` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/346.js#L146-L148) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/346.js#L199-L210)

```diff
-   44174: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       if (!Object.prototype.hasOwnProperty.call(kk, mk)) throw new TypeError("attempted to use private field on non-instance");
-       return kk
-     }
-     Gk.d(mk, {
-       d: () => Qk
-     })
-   },
-   44176: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => hk
+   55260: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       packetTapSource: () => MV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L212-L215` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/346.js#L150-L274) · [Before (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/346.js#L212-L215)

```diff
-     var Qk = 0;
- 
-     function hk(kk) {
-       return "__private_" + Qk++ + "_" + kk
+     var kV = FV(2674),
+       iV = FV(43945),
+       lV = FV(7847),
+       fV = FV(44293),
+       KV = FV(41823),
+       yV = FV(21),
+       IV = (FV(1837), FV(42346), FV(7861));
+ 
+     function dV(VV) {
+       const GV = VV.host(),
+         FV = [],
+         kV = [NaN, NaN, NaN];
+       let lV = Number.MAX_SAFE_INTEGER,
+         fV = !1;
+       if (null !== GV && void 0 !== GV && GV.isCoreRunning)
+         if (GV.api.readPosition(GV.api.localId, kV)) {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L8)

```diff
-   44317: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       h: () => Jk,
-       i: () => Zk
+   44347: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       iconPackKib: () => MV,
+       loadIconPack: () => yV,
+       packedBlockTexture: () => dV,
+       packedItemSprite: () => XV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L10-L72` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/347.js#L11-L15) · [Before (L10-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/347.js#L10-L72)

```diff
-     var Qk = Gk(2581),
-       hk = Gk(1544),
-       ck = Gk(43995),
-       xk = Gk(44002),
-       Hk = Gk(44010);
-     const Jk = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(kk) {
-         const mk = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const Qk of kk.OQ) {
- ... (47 more removed lines; see GitHub link above)
+     let kV = null,
+       iV = null,
+       lV = null;
+     const fV = new Map,
+       KV = new Set;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L74-L80` → after: `L17-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/347.js#L17-L43) · [Before (L74-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/347.js#L74-L80)

```diff
-     function Zk(kk) {
-       return dk[kk]
-     }
-     const jk = new hk.e;
- 
-     function Mk(kk) {
-       return jk.add(kk)
+     function yV() {
+       const VV = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return lV ??= (async () => {
+         const GV = await fetch(`${FV.p}${VV}`, {
+           priority: "low"
+         });
+         if (!GV.ok) throw new Error(`HTTP ${GV.status}`);
+         const lV = await GV.blob(),
+           fV = new DataView(await lV.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           KV = JSON.parse(await lV.slice(4, 4 + fV).text());
+         let yV = 4 + fV;
+         const IV = VV => {
+             const GV = new Map;
+             for (const [FV, kV] of VV) GV.set(FV, {
+               start: yV,
+               end: yV + kV
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L83-L156` → after: `L46-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L46-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/347.js#L46-L56) · [Before (L83-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/347.js#L83-L156)

```diff
-     function nk(kk) {
-       jk.callEach(kk, "a roster listener")
-     }(0, Hk.p)(ck.V, (kk => {
-       const mk = (0, xk.d)(ck.V, kk);
-       if (void 0 === mk) return;
-       const Gk = mk.OQ.some((kk => {
-           let {
-             KQ: mk,
-             bQ: Gk
-           } = kk;
-           return null !== Gk && Jk.has(mk) && Jk.getName(mk) !== Gk
-         })),
-         {
-           added: hk,
-           removed: Hk,
-           settingChanges: dk
- ... (58 more removed lines; see GitHub link above)
+     function IV(VV, GV, FV) {
+       if (null === FV) return null;
+       const lV = `${VV}/${GV}`;
+       if (null === kV || null === iV) return KV.add(lV), FV;
+       const yV = fV.get(lV);
+       if (void 0 !== yV) return yV;
+       const IV = iV[VV].get(GV);
+       if (void 0 === IV || KV.has(lV)) return FV;
+       const dV = URL.createObjectURL(kV.slice(IV.start, IV.end, "image/png"));
+       return fV.set(lV, dV), dV
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L158-L191` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/347.js#L58-L59) · [Before (L158-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/347.js#L158-L191)

```diff
-     function Zk(kk) {
-       const mk = kk.host(),
-         Gk = [],
-         Qk = [NaN, NaN, NaN];
-       let ck = Number.MAX_SAFE_INTEGER,
-         xk = !1;
-       if (null !== mk && void 0 !== mk && mk.isCoreRunning)
-         if (mk.api.readPosition(mk.api.localId, Qk)) {
-           xk = mk.chunks.isLoaded(Qk[0], Qk[1], Qk[2]);
-           const kk = mk.api.apiView;
-           ck = Math.max(Math.abs(hk.r.localVel(kk, 0, 0)), Math.abs(hk.r.localVel(kk, 0, 1)), Math.abs(hk.r.localVel(kk, 0, 2))), xk || Gk.push("the player's chunk isn't stored")
-         } else Gk.push("the local player hasn't spawned");
-       else Gk.push("no game session");
-       const Hk = kk.header();
-       let Zk = !0;
-       if (kk.rendererBound()) {
- ... (18 more removed lines; see GitHub link above)
+     function dV(VV, GV) {
+       return IV("blocks", VV, GV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L203-L274` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/347.js#L62-L67) · [Before (L203-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/347.js#L203-L274)

```diff
-     function Mk(kk) {
-       const mk = () => {
-           const kk = (0, Hk.i)();
-           return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
-         },
-         Gk = [0, 0, 0];
-       return {
-         loadState: () => {
-           const Gk = Zk({
-               host: Hk.i,
-               ...kk
-             }),
-             Qk = mk(),
-             [ck, xk, Jk] = Gk.playerPosition;
-           let dk = 0;
-           if (Qk && Number.isFinite(ck) && Number.isFinite(xk) && Number.isFinite(Jk))
- ... (56 more removed lines; see GitHub link above)
+     function XV(VV, GV) {
+       return IV("items", VV, GV)
+     }
+ 
+     function MV() {
+       return null === kV ? 0 : Math.round(kV.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L9)

```diff
-   44373: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       iconPackKib: () => Mk,
-       loadIconPack: () => Jk,
-       packedBlockTexture: () => Zk,
-       packedItemSprite: () => jk
+   44526: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => ZG
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L11-L15` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L8-L26) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L11-L15)

```diff
-     let Qk = null,
-       hk = null,
-       ck = null;
-     const xk = new Map,
-       Hk = new Set;
+     var kV = FV(76),
+       iV = FV(89),
+       lV = FV(1414),
+       fV = FV.n(lV),
+       KV = FV(4500),
+       yV = FV(41970),
+       IV = FV(1565),
+       dV = FV(39069),
+       XV = FV(7080),
+       MV = FV(44528),
+       LV = FV(44458),
+       jV = FV(1979),
+       RV = FV(1878),
+       eV = FV(1897),
+       gV = FV(44531),
+       YV = FV(44450),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L17-L21` → after: `L28-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L28-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L28-L1083) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L17-L21)

```diff
-     function Jk() {
-       const kk = "static/media/iconpack.9b4697e6c1340f86.bin";
-       return ck ??= (async () => {
-         const mk = await fetch(`${Gk.p}${kk}`, {
-           priority: "low"
+     function tV(VV, GV) {
+       return null !== GV && VV.achName.toLowerCase() === GV.toLowerCase()
+     }
+     var qV = FV(5580),
+       AV = FV(4973),
+       TV = FV(1472),
+       cV = FV(2235),
+       pV = FV(44537),
+       aV = FV(1444);
+ 
+     function BV(VV) {
+       let {
+         friends: GV,
+         achievementKey: FV,
+         companion: iV
+       } = VV;
+ ... (1040 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L23-L34` → after: `L1085-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1085-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L1085-L1208) · [Before (L23-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L23-L34)

```diff
-         if (!mk.ok) throw new Error(`HTTP ${mk.status}`);
-         const ck = await mk.blob(),
-           xk = new DataView(await ck.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           Hk = JSON.parse(await ck.slice(4, 4 + xk).text());
-         let Jk = 4 + xk;
-         const dk = kk => {
-             const mk = new Map;
-             for (const [Gk, Qk] of kk) mk.set(Gk, {
-               start: Jk,
-               end: Jk + Qk
-             }), Jk += Qk;
-             return mk
+         (0, kV.useEffect)((() => {
+           const GV = VV.current;
+           if (null === GV) return;
+           const FV = new AbortController,
+             {
+               signal: kV
+             } = FV;
+           return GV.addEventListener("scroll", (() => {
+             fV.current.lastScrollAt = performance.now()
+           }), {
+             passive: !0,
+             signal: kV
+           }), GV.addEventListener("pointercancel", (() => {
+             fV.current.swiped = !0
+           }), {
+             signal: kV
+ ... (108 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L36-L43` → after: `L1210-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1210-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L1210-L1224) · [Before (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L36-L43)

```diff
-           Zk = dk(Hk.blocks),
-           jk = dk(Hk.items);
-         if (Jk !== ck.size) throw new Error(`its header lists ${Jk} bytes of its ${ck.size}`);
-         return Qk = ck, hk = {
-           blocks: Zk,
-           items: jk
-         }, !0
-       })().catch((kk => (ck = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", kk), !1))), ck
+           dragged: "showcase" === (null === iV || void 0 === iV ? void 0 : iV.from) && iV.index === VV,
+           target: null !== RV(VV),
+           over: fV === VV
+         }),
+         row: () => null === GV ? {} : {
+           [wG]: TG("row"),
+           onDragOver: VV => {
+             VV.stopPropagation(), KV(null)
+           },
+           onDrop: VV => {
+             VV.stopPropagation()
+           }
+         },
+         off: () => null === GV ? {} : eV("off")
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L46-L55` → after: `L1231-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1231-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L1231-L1523) · [Before (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L46-L55)

```diff
-     function dk(kk, mk, Gk) {
-       if (null === Gk) return null;
-       const ck = `${kk}/${mk}`;
-       if (null === Qk || null === hk) return Hk.add(ck), Gk;
-       const Jk = xk.get(ck);
-       if (void 0 !== Jk) return Jk;
-       const dk = hk[kk].get(mk);
-       if (void 0 === dk || Hk.has(ck)) return Gk;
-       const Zk = URL.createObjectURL(Qk.slice(dk.start, dk.end, "image/png"));
-       return xk.set(ck, Zk), Zk
+     function rG(VV, GV) {
+       return GV.offsetHeight + (parseFloat(getComputedStyle(VV).rowGap) || 0)
+     }
+ 
+     function ZG(VV) {
+       let {
+         snapshot: GV,
+         context: FV,
+         openOnKey: lV = null,
+         tabsInMenuBar: jV
+       } = VV;
+       const {
+         t: RV
+       } = (0, IV.D)(), [eV, gV] = (0, kV.useState)(null), YV = (0, kV.useRef)(null), wV = (0, kV.useRef)(null), oV = (0, kV.useRef)(null), OV = (0, kV.useRef)(null), tV = (0, kV.useRef)(null), qV = (0, kV.useRef)(null), AV = (0, JV.p)(GV.shown.sets), TV = (0, kV.useMemo)((() => ( … [truncated]
+         const [FV, iV] = (0, kV.useState)(null), lV = GV && !1 !== FV, {
+           cabinet: fV,
+ ... (277 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L59` → after: `L1862-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1862-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L1862-L1912) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L59)

```diff
-       return dk("blocks", kk, mk)
+       let FV = 0;
+       for (const lV in VV.unlocks) {
+         var iV;
+         (null === (iV = (0, kV.n)(lV)) || void 0 === iV ? void 0 : iV.scope) === GV && FV++
+       }
+       return FV
+     }
+ 
+     function lV(VV) {
+       const {
+         creatorSet: GV
+       } = VV, FV = [];
+       if (GV) {
+         const {
+           scope: lV,
+           name: fV
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L63` → after: `L1916-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1916-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L1916-L1922) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L63)

```diff
-       return dk("items", kk, mk)
+       const FV = (0, kV.n)(GV);
+       if (!FV || !(0, kV.j)(FV.scope)) return null;
+       const [iV] = lV(VV), fV = null !== iV && void 0 !== iV && iV.current && iV.scope === FV.scope ? iV.achievements.find((VV => VV.key === GV)) : void 0;
+       return fV ? {
+         ...fV,
+         gameName: iV.name
+       } : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L67` → after: `L1937-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1937-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/348.js#L1937-L2202) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/348.js#L67)

```diff
-       return null === Qk ? 0 : Math.round(Qk.size / 1024)
+       const {
+         userContext: VV,
+         isUserContextUpdating: GV
+       } = (0, lV.e)(), [FV, yV] = (0, kV.useState)(null);
+       return (0, kV.useEffect)((() => {
+         if (GV) return;
+         let FV = !0;
+         return yV(null),
+           function(VV, GV) {
+             var FV;
+             if ((null === (FV = KV) || void 0 === FV ? void 0 : FV.userContext) === VV && GV - KV.requestedAtMs < fV) return KV.response;
+             const kV = iV.e.makeSocialApiRequest("/social/get-friends-achievements", VV, {}),
+               lV = {
+                 userContext: VV,
+                 response: kV,
+                 requestedAtMs: GV
+ ... (250 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L6)

```diff
-   44511: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => tm
+   44549: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       AchievementsMenuBody: () => cV,
+       AchievementsTabLabel: () => oV,
+       AchievementsTabShown: () => AV,
+       default: () => tV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L168` → after: `L11-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L11-L28) · [Before (L8-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L8-L168)

```diff
-     var Qk = Gk(68),
-       hk = Gk(87),
-       ck = Gk(1291),
-       xk = Gk.n(ck),
-       Hk = Gk(4458),
-       Jk = Gk(41946),
-       dk = Gk(1424),
-       Zk = Gk(38949),
-       jk = Gk(7014),
-       Mk = Gk(44519),
-       nk = Gk(44460),
-       ek = Gk(1913),
-       Xk = Gk(1770),
-       Uk = Gk(1807),
-       gk = Gk(44527),
-       lk = Gk(44447),
- ... (145 more removed lines; see GitHub link above)
+     FV(41924);
+     var kV = FV(76),
+       iV = FV(481),
+       lV = FV(1422),
+       fV = FV(1565),
+       KV = FV(1996),
+       yV = FV(44411),
+       IV = FV(44403),
+       dV = FV(44526),
+       XV = FV(44531),
+       MV = FV(44489),
+       LV = FV(44537),
+       jV = FV(44506),
+       RV = FV(41979),
+       eV = FV(44556),
+       gV = FV(39062),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L172-L178` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L33-L34) · [Before (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L172-L178)

```diff
-         badge: mk,
-         snapshot: Gk,
-         context: hk,
-         shownKey: ck,
-         onShowTier: Hk,
-         onClose: Jk,
-         nowMs: Zk
+         nameClassName: kV,
+         short: iV = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L183-L203` → after: `L39-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L39-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L39-L46) · [Before (L183-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L183-L203)

```diff
-       } = (0, dk.F)(), pk = (0, nk.D)(mk, ck), qk = (0, nk.x)(mk, pk), Ck = null === pk.unlockedAt, Rk = (0, bk.k)(Mk, pk), Pk = Ck ? pk : mk.next, Lk = null === Pk || null === Pk.countsIn || Pk.hidden ? null : (0, bk.g)(Mk, Pk.countsIn, Pk.scope, Pk.countsInMaxPerMinute), ik = h … [truncated]
-         after: ak
-       } = (0, jk.d)(uk, "y", pk.key), Yk = (0, Qk.useRef)(!0);
-       return (0, Qk.useEffect)((() => {
-         var kk;
-         null === ck || Yk.current || (null === (kk = Dk.current) || void 0 === kk || kk.focus());
-         Yk.current = !1
-       }), [ck]), (0, vk.jsxs)(tk.c, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         ref: uk,
-         className: xk()("AchievementCabinetDetail", (0, lk.c)(pk.difficulty), {
-           MoreBelow: ak
-         }),
-         children: [(0, vk.jsx)(ek.S, {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), {
+         claimable: yV
+       } = (0, IV.d)(), dV = (0, IV.e)(), XV = (0, RV.usePlayerAchievements)(dV ? null : jV.f), MV = (0, jV.i)("loaded" === XV.status ? XV.response : null, null), LV = dV ? yV.length : null !== (GV = null === (FV = MV.snapshot) || void 0 === FV ? void 0 : FV.claimable.length) && v … [truncated]
+       return (0, YV.jsxs)(YV.Fragment, {
+         children: [(0, YV.jsx)("span", {
+           className: kV,
+           children: (0, YV.jsx)("span", {
+             children: lV(iV ? "achievements:tabShort" : "achievements:tab")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L205-L260` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L48-L52) · [Before (L205-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L205-L260)

```diff
-         }), (0, vk.jsxs)("div", {
-           ref: Dk,
-           className: "AchievementCabinetDetailHead",
-           tabIndex: -1,
-           children: [(0, vk.jsx)(wk.e, {
-             className: "AchievementCabinetDetailIcon",
-             scope: pk.scope,
-             id: pk.id,
-             locked: Ck,
-             hidden: pk.hidden
-           }), (0, vk.jsxs)("div", {
-             className: "AchievementCabinetDetailHeading",
-             children: [(0, vk.jsx)("span", {
-               className: "AchievementCabinetDetailTitle",
-               children: (0, bk.z)(Mk, pk)
-             }), (0, vk.jsxs)("span", {
- ... (40 more removed lines; see GitHub link above)
+         }), LV > 0 && (0, YV.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+           "aria-label": lV("achievements:toClaim", {
+             count: LV.toLocaleString(eV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L262-L356` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L54) · [Before (L262-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L262-L356)

```diff
-           children: [hk.claims && (0, vk.jsx)(gk.c, {
-             badge: mk,
-             claims: hk.claims,
-             className: "AchievementCabinetDetailAction",
-             failedClassName: "AchievementCabinetDetailActionFailed"
-           }), null !== mk.face.unlockedAt && hk.saveShowcase && (0, vk.jsx)(zk, {
-             badge: mk,
-             snapshot: Gk,
-             save: hk.saveShowcase
-           })]
-         }), qk.length > 0 && (0, vk.jsx)("ol", {
-           className: "AchievementCabinetTiers",
-           children: qk.map((kk => (0, vk.jsx)("li", {
-             children: (0, vk.jsx)(Wk, {
-               view: kk,
-               next: kk === mk.next,
- ... (79 more removed lines; see GitHub link above)
+           children: LV > wV ? `${wV.toLocaleString(eV)}+` : LV.toLocaleString(eV)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L361-L380` → after: `L69-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L69-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L69-L93) · [Before (L361-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L361-L380)

```diff
-     function Vk(kk) {
-       let {
-         text: mk
-       } = kk;
-       return (0, vk.jsx)(Xk.h, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, vk.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: mk
-         }),
-         children: (0, vk.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
-           "aria-label": mk,
- ... (4 more removed lines; see GitHub link above)
+     function tV() {
+       const VV = (0, IV.d)(),
+         GV = !0 === VV.hidden;
+       (0, kV.useEffect)((() => {
+         GV && lV.f.openPage(iV.j.SETTINGS)
+       }), [GV]);
+       const FV = (0, IV.e)(),
+         fV = (0, LV.h)(),
+         [yV] = (0, kV.useState)(eV.f);
+       (0, kV.useEffect)((() => {
+         (0, KV.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, eV.c)()
+       }), []);
+       const dV = (0, RV.usePlayerAchievements)(FV ? null : jV.f),
+         XV = (0, jV.i)("loaded" === dV.status ? dV.response : null, jV.b);
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L386-L388` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L99) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L386-L388)

```diff
-         badge: mk,
-         snapshot: Gk,
-         save: hk
+         failed: GV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L392-L458` → after: `L103-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L103-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L103-L112) · [Before (L392-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L392-L458)

```diff
-       } = (0, dk.F)(), [xk, Hk] = (0, Qk.useState)(!1), Zk = (0, Yk.g)(), [jk, Mk] = (0, Qk.useState)(null), gk = kk => (0, nk.e)(mk, kk), lk = Gk.showcase.some(gk), pk = !lk && Gk.showcase.length >= Jk.h;
-       return (0, vk.jsxs)(vk.Fragment, {
-         children: [(0, vk.jsx)(Xk.h, {
-           tooltipInner: ck("achievements:showcaseFull"),
-           hideTooltip: !pk,
-           children: (0, vk.jsxs)(ek.ab, {
-             className: "AchievementCabinetDetailAction",
-             active: lk,
-             disabled: pk || xk || Zk,
-             onClick: () => {
-               const kk = mk.face.key;
-               Hk(!0), Mk(null), hk(lk ? Gk.showcase.filter((kk => !gk(kk))) : [...Gk.showcase, kk]).catch((mk => {
-                 console.warn("Couldn't save the achievement showcase", mk), Mk(kk)
-               })).finally((() => {
-                 Hk(!1)
-               }))
- ... (51 more removed lines; see GitHub link above)
+       } = (0, fV.D)();
+       return (0, YV.jsx)(gV.c, {
+         className: "AchievementsMenu",
+         children: (0, YV.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, YV.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: GV && (0, YV.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: FV("achievements:loadFailed")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L580-L662` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L115) · [Before (L580-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L580-L662)

```diff
-         }), mk.map((kk => {
-           var mk;
-           let {
-             set: Jk,
-             badges: dk
-           } = kk;
-           return (0, vk.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [Jk && (0, vk.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, bk.s)(xk, Jk.scope)
-             }), (0, vk.jsx)(tk.c, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: dk.map((kk => {
- ... (67 more removed lines; see GitHub link above)
+         })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L668-L669` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L121) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L668-L669)

```diff
-         direction: mk,
-         onClick: Gk
+         children: GV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L672-L684` → after: `L124-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L124-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L124-L127) · [Before (L672-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L672-L684)

```diff
-         t: Qk
-       } = (0, dk.F)();
-       return (0, vk.jsx)("button", {
-         type: "button",
-         className: xk()("AchievementSetPickerArrow", mk < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": Qk(mk < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: kk => {
-           Gk(mk, kk.currentTarget)
-         },
-         children: (0, vk.jsx)(Uk.c, {
-           name: mk < 0 ? "caret-left" : "caret-right"
-         })
+         hidden: FV
+       } = (0, IV.d)();
+       return !0 === FV ? null : (0, YV.jsx)(YV.Fragment, {
+         children: GV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L687-L1232` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L130-L131) · [Before (L687-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L687-L1232)

```diff
-     var hm = Gk(44543);
-     const cm = "Held";
- 
-     function xm(kk) {
-       return kk.classList.contains(cm)
-     }
- 
-     function Hm(kk) {
-       kk.classList.remove(cm), kk.style.flexBasis = ""
-     }
- 
-     function Jm(kk, mk, Gk) {
-       const Qk = function(kk, mk, Gk) {
-         const Qk = kk.scrollHeight - mk.offsetHeight - Gk;
-         return kk.scrollTop + kk.clientHeight - Qk
-       }(kk, mk, Gk);
- ... (530 more removed lines; see GitHub link above)
+     async function TV(VV) {
+       if (!yV.achievementClientState.setShowcase(VV)) throw new Error("The showcase request wasn't sent")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1238` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L137-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L137-L140) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1238)

```diff
-         context: Gk,
+         canChange: FV,
+         saveShowcase: kV = (FV ? TV : null),
+         claims: iV = (FV ? OV : null),
+         friends: lV,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1240` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L142) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1240)

```diff
-         tabsInMenuBar: ek
+         tabsInMenuBar: yV = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1244-L1417` → after: `L146-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L146-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L146-L155) · [Before (L1244-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1244-L1417)

```diff
-       } = (0, dk.F)(), [Uk, gk] = (0, Qk.useState)(null), lk = (0, Qk.useRef)(null), pk = (0, Qk.useRef)(null), qk = (0, Qk.useRef)(null), Ck = (0, Qk.useRef)(null), Rk = (0, Qk.useRef)(null), Pk = (0, Qk.useRef)(null), Lk = (0, Ek.s)(mk.shown.sets), ik = (0, Qk.useMemo)((() => ( … [truncated]
-         const [Gk, hk] = (0, Qk.useState)(null), ck = mk && !1 !== Gk, {
-           cabinet: xk,
-           column: Hk,
-           showcase: Jk,
-           shelves: dk
-         } = kk;
-         (0, Qk.useLayoutEffect)((() => {
-           const kk = xk.current,
-             mk = Hk.current,
-             Gk = Jk.current;
-           if (null === kk || null === mk || null === Gk) return;
-           const Qk = () => {
-             const Qk = window.matchMedia(Em).matches ? kk.clientHeight * Ym : 0;
-             hk(mk.clientHeight - Qk - bm(mk, Gk) >= Om)
-           };
- ... (158 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), jV = {
+         claims: iV,
+         saveShowcase: kV,
+         rarities: (0, IV.c)(),
+         friends: lV
+       };
+       return (0, YV.jsx)(gV.c, {
+         className: "AchievementsMenu",
+         children: (0, YV.jsxs)("div", {
+           className: "AchievementsMenuInner",
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1419-L1476` → after: `L157-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L157-L171) · [Before (L1419-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1419-L1476)

```diff
-             ...Kk.off(),
-             ref: qk,
-             className: "AchievementCabinetShelvesColumn",
-             children: [Sk && nm, (0, vk.jsx)("div", {
-               ...Zm.scrollerProps,
-               onScroll: () => {
-                 Qm.onShelvesScroll(), Zm.scrollerProps.onScroll()
-               },
-               ref: lk,
-               className: xk()("AchievementCabinetShelves", {
-                 MoreBelow: Dk
-               }),
-               children: (0, vk.jsxs)("div", {
-                 ref: pk,
-                 className: "AchievementCabinetShelvesInner",
-                 children: [ek && (0, vk.jsx)(Zk.e, {
- ... (42 more removed lines; see GitHub link above)
+             className: "AchievementsMenuHeader",
+             children: [(0, YV.jsx)(MV.d, {
+               level: GV.level,
+               wide: !0
+             }), iV && (0, YV.jsx)(XV.b, {
+               snapshot: GV,
+               claims: iV,
+               className: "AchievementsMenuClaimAll",
+               failedClassName: "AchievementsMenuNotice"
+             }), !GV.hasRecord && (0, YV.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: LV("achievements:noRecordYet")
+             }), !FV && 0 === GV.claimable.length && GV.unclaimed.length > 0 && (0, YV.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: LV("achievements:readOnly")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1478-L1479` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L173) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1478-L1479)

```diff
-           }), Hm && (0, vk.jsx)(Bk, {
-             badge: Hm,
+           }), (0, YV.jsx)(dV.b, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1482-L1709` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L176-L177) · [Before (L1482-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1482-L1709)

```diff
-             shownKey: (null === Vk || void 0 === Vk ? void 0 : Vk.badgeKey) === Hm.key ? Vk.tierKey : null,
-             onShowTier: kk => {
-               zk({
-                 badgeKey: Hm.key,
-                 tierKey: kk
-               })
-             },
-             onClose: () => {
-               Qm.closing(), yk(!1)
-             },
-             nowMs: Lk
-           }, Hm.key)]
-         })]
-       })
-     }
-   },
- ... (212 more removed lines; see GitHub link above)
+             openOnKey: KV,
+             tabsInMenuBar: yV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1711-L1772` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L179) · [Before (L1711-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1711-L1772)

```diff
-         })]
-       })
-     }
-   },
-   44487: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Zk
-     });
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(41512),
-       xk = Gk(1424),
-       Hk = Gk(1807),
-       Jk = Gk(41939),
-       dk = Gk(1322);
- 
- ... (46 more removed lines; see GitHub link above)
+         })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1776-L1854` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L183) · [Before (L1776-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1776-L1854)

```diff
-   44489: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Jk
-     });
-     const Qk = 64;
-     var hk = Gk(1958),
-       ck = Gk(1362),
-       xk = Gk(5399),
-       Hk = Gk(41951);
-     async function Jk(kk) {
-       const mk = await ck.userContextManager.getCurrentUserContext(),
-         Gk = [];
-       try {
-         for (let ck = 0; ck < kk.length; ck += Qk) {
-           const Hk = {
-               achKeys: kk.slice(ck, ck + Qk)
- ... (63 more removed lines; see GitHub link above)
+   44556: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1857-L1928` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L186-L187) · [Before (L1857-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1857-L1928)

```diff
-       d: () => ck
-     });
-     var Qk = Gk(4454);
- 
-     function hk(kk, mk) {
-       let Gk = 0;
-       for (const ck in kk.unlocks) {
-         var hk;
-         (null === (hk = (0, Qk.j)(ck)) || void 0 === hk ? void 0 : hk.scope) === mk && Gk++
-       }
-       return Gk
-     }
- 
-     function ck(kk) {
-       const {
-         creatorSet: mk
- ... (56 more removed lines; see GitHub link above)
+       f: () => fV,
+       g: () => lV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1930-L1933` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L189) · [Before (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1930-L1933)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1958),
-       ck = Gk(1355);
-     const xk = 6e4;
+     const kV = 5e3;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1936-L1992` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L192) · [Before (L1936-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1936-L1992)

```diff
-     function Jk() {
-       const {
-         userContext: kk,
-         isUserContextUpdating: mk
-       } = (0, ck.b)(), [Gk, Jk] = (0, Qk.useState)(null);
-       return (0, Qk.useEffect)((() => {
-         if (mk) return;
-         let Gk = !0;
-         return Jk(null),
-           function(kk, mk) {
-             var Gk;
-             if ((null === (Gk = Hk) || void 0 === Gk ? void 0 : Gk.userContext) === kk && mk - Hk.requestedAtMs < xk) return Hk.response;
-             const Qk = hk.b.makeSocialApiRequest("/social/get-friends-achievements", kk, {}),
-               ck = {
-                 userContext: kk,
-                 response: Qk,
- ... (41 more removed lines; see GitHub link above)
+     function lV(VV) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1994-L2089` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L194-L195) · [Before (L1994-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L1994-L2089)

```diff
-         achAll: !0
-       };
- 
-     function Mk(kk, mk) {
-       const [Gk, xk] = (0, Qk.useState)(null), Hk = (0, Qk.useRef)(kk);
-       (0, Qk.useEffect)((() => {
-         Hk.current = kk
-       }), [kk]);
-       const Zk = (0, dk.c)(),
-         jk = (0, Qk.useMemo)((() => {
-           var mk;
-           if (null === kk || void 0 === kk || !kk.achView || !kk.achAll) return null;
-           const Qk = (null === Gk || void 0 === Gk ? void 0 : Gk.over) === kk ? Gk : null,
-             xk = null === (mk = kk.achOwnClaimable) || void 0 === mk ? void 0 : mk.filter((kk => !(null !== Qk && void 0 !== Qk && Qk.claimed.includes(kk))));
-           let Hk;
-           if (xk && kk.achOwnAll) Hk = function(kk, mk, Gk, Qk) {
- ... (80 more removed lines; see GitHub link above)
+         key: VV,
+         atMs: performance.now()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2102-L2105` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L200) · [Before (L2102-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L2102-L2105)

```diff
-       const [kk, mk] = (0, Qk.useState)(ck.z);
-       return (0, Qk.useEffect)((() => (0, hk.d)((() => {
-         mk((0, ck.z)())
-       }))), []), kk
+       return iV && performance.now() - iV.atMs < kV ? iV.key : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2114-L2202` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/349.js#L203-L204) · [Before (L2114-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/349.js#L2114-L2202)

```diff
-     function hk(kk) {
-       let {
-         pages: mk,
-         bodyRef: Gk,
-         innerRef: hk,
-         tabsRef: ck,
-         mountedCount: xk,
-         lastMounted: Hk,
-         placeFocused: Jk
-       } = kk;
-       const dk = (0, Qk.useRef)(new Map),
-         [Zk, jk] = (0, Qk.useState)(null),
-         Mk = (0, Qk.useRef)(Zk),
-         nk = (0, Qk.useRef)(0),
-         [ek, Xk] = (0, Qk.useState)(mk[0]),
-         Uk = null !== Zk && void 0 !== Zk ? Zk : mk.includes(ek) ? ek : mk[0],
- ... (73 more removed lines; see GitHub link above)
+     function KV() {
+       iV = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/350.js#L4)

```diff
-   44547: (kk, mk, Gk) => {
+   44564: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/350.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/350.js#L6-L9)

```diff
-       AchievementsMenuBody: () => Ik,
-       AchievementsTabLabel: () => qk,
-       AchievementsTabShown: () => Lk,
-       default: () => Rk
+       BloxdInformation: () => LV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L11-L28` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/350.js#L8-L16) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/350.js#L11-L28)

```diff
-     Gk(41897);
-     var Qk = Gk(68),
-       hk = Gk(439),
-       ck = Gk(1298),
-       xk = Gk(1424),
-       Hk = Gk(1935),
-       Jk = Gk(44422),
-       dk = Gk(44413),
-       Zk = Gk(44511),
-       jk = Gk(44527),
-       Mk = Gk(44487),
-       nk = Gk(44534),
-       ek = Gk(44497),
-       Xk = Gk(41951),
-       Uk = Gk(44551),
-       gk = Gk(38941),
- ... (2 more removed lines; see GitHub link above)
+     var kV = FV(1565),
+       iV = FV(76),
+       lV = FV(116),
+       fV = FV(1979),
+       KV = FV(862),
+       yV = FV(1897),
+       IV = FV(1444);
+     const dV = (0, iV.lazy)((() => Promise.all([FV.e(191), FV.e(706)]).then((() => FV(10293))))),
+       XV = (0, iV.lazy)((() => FV.e(194).then((() => FV(10310)))));
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L30-L46` → after: `L18-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L18-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/350.js#L18-L39) · [Before (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/350.js#L30-L46)

```diff
-     function qk(kk) {
-       var mk, Gk;
-       let {
-         nameClassName: Qk,
-         short: hk = !1
-       } = kk;
-       const {
-         t: ck,
-         selectedLanguage: Hk
-       } = (0, xk.F)(), {
-         claimable: Jk
-       } = (0, dk.d)(), Zk = (0, dk.e)(), jk = (0, Xk.usePlayerAchievements)(Zk ? null : ek.h), Mk = (0, ek.j)("loaded" === jk.status ? jk.response : null, null), nk = Zk ? Jk.length : null !== (mk = null === (Gk = Mk.snapshot) || void 0 === Gk ? void 0 : Gk.claimable.length) && v … [truncated]
-       return (0, lk.jsxs)(lk.Fragment, {
-         children: [(0, lk.jsx)("span", {
-           className: Qk,
-           children: (0, lk.jsx)("span", {
- ... (1 more removed lines; see GitHub link above)
+     function MV() {
+       return (0, IV.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, IV.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, IV.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, IV.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, IV.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, IV.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L48-L54` → after: `L41-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L41-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/350.js#L41-L78) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/350.js#L48-L54)

```diff
-         }), nk > 0 && (0, lk.jsx)("span", {
-           className: "AchievementsTabCount",
-           role: "img",
-           "aria-label": ck("achievements:toClaim", {
-             count: nk.toLocaleString(Uk)
-           }),
-           children: nk > pk ? `${pk.toLocaleString(Uk)}+` : nk.toLocaleString(Uk)
+         }), (0, IV.jsx)("p", {
+           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
+         }), (0, IV.jsx)("p", {
+           children: (0, IV.jsx)("b", {
+             children: "Q: Can I remain anonymous?"
+           })
+         }), (0, IV.jsx)("p", {
+           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
+         }), (0, IV.jsx)("p", {
+           children: (0, IV.jsx)("b", {
+             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
+           })
+         }), (0, IV.jsx)("p", {
+           children: "A: Typically, only the first reporter will receive the reward."
+         }), (0, IV.jsx)("p", {
+           children: (0, IV.jsx)("b", {
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L103-L112` → after: `L86-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L86-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/350.js#L86-L141) · [Before (L103-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/350.js#L103-L112)

```diff
-       } = (0, xk.F)();
-       return (0, lk.jsx)(gk.d, {
-         className: "AchievementsMenu",
-         children: (0, lk.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, lk.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: mk && (0, lk.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: Gk("achievements:loadFailed")
+       } = (0, kV.D)(), [GV, FV] = (0, iV.useState)("partnersAndCredits"), LV = {
+         partnersAndCredits: {
+           title: lV.featureFlags.usePartnerLinks ? VV("homePage:partnersAndCredits") : VV("homePage:credits"),
+           content: (0, IV.jsxs)(IV.Fragment, {
+             children: [(0, IV.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: lV.featureFlags.usePartnerLinks ? VV("homePage:partnersAndCredits") : VV("homePage:credits")
+             }), lV.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: VV("homePage:bloxdIngameRules"),
+           content: (0, IV.jsxs)(IV.Fragment, {
+             children: [(0, IV.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: VV("homePage:bloxdIngameRules")
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L114-L115` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/350.js#L143-L150) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/350.js#L114-L115)

```diff
-           })
-         })
+           })]
+         }), (0, IV.jsx)("div", {
+           className: "BloxdInformationContentWrapper",
+           children: LV[GV].content
+         }), (0, IV.jsxs)("div", {
+           className: "BloxdInformationText",
+           children: ["SiteUsed: ", KV.siteUsed, " | SubSiteUsed: ", KV.subsiteUsed]
+         })]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/351.js#L4)

```diff
-   44554: (kk, mk, Gk) => {
+   44568: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/351.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/351.js#L6)

```diff
-       BloxdInformation: () => nk
+       blankPhotoCode: () => yV,
+       reportBlankPhoto: () => IV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L16` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/351.js#L9-L13) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/351.js#L8-L16)

```diff
-     var Qk = Gk(1424),
-       hk = Gk(68),
-       ck = Gk(110),
-       xk = Gk(1913),
-       Hk = Gk(822),
-       Jk = Gk(1807),
-       dk = Gk(1322);
-     const Zk = (0, hk.lazy)((() => Promise.all([Gk.e(190), Gk.e(707)]).then((() => Gk(10262))))),
-       jk = (0, hk.lazy)((() => Gk.e(193).then((() => Gk(10279)))));
+     var kV = FV(2461),
+       iV = FV(1695),
+       lV = FV(116),
+       fV = FV(997),
+       KV = FV(6889);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L18-L80` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/351.js#L15-L16) · [Before (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/351.js#L18-L80)

```diff
-     function Mk() {
-       return (0, dk.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, dk.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, dk.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, dk.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, dk.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, dk.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
- ... (47 more removed lines; see GitHub link above)
+     function yV(VV, GV, FV, kV, iV) {
+       return `${VV}-${GV}-${null===FV?"noloss":FV>=kV?"loss_photo":`loss_${(0,KV.j)(kV-FV)}`}-${iV}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L83-L151` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/351.js#L19-L24) · [Before (L83-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/351.js#L83-L151)

```diff
-     function nk() {
-       const {
-         t: kk
-       } = (0, Qk.F)(), [mk, Gk] = (0, hk.useState)("partnersAndCredits"), nk = {
-         partnersAndCredits: {
-           title: ck.featureFlags.usePartnerLinks ? kk("homePage:partnersAndCredits") : kk("homePage:credits"),
-           content: (0, dk.jsxs)(dk.Fragment, {
-             children: [(0, dk.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: ck.featureFlags.usePartnerLinks ? kk("homePage:partnersAndCredits") : kk("homePage:credits")
-             }), ck.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: kk("homePage:bloxdIngameRules"),
-           content: (0, dk.jsxs)(dk.Fragment, {
- ... (53 more removed lines; see GitHub link above)
+     function IV(VV, GV, FV, KV) {
+       var IV, dV;
+       const XV = (0, lV.getOperatingSystem)(),
+         MV = "ios" === XV ? `ios_${(0,fV.e)()}` : XV,
+         LV = yV(null !== (IV = null === (dV = (0, iV.jb)().gameRender()) || void 0 === dV ? void 0 : dV.renderer) && void 0 !== IV ? IV : "unknown", MV, KV, FV, GV);
+       (0, kV.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${VV} times on ${(0,lV.getBrowserName)()}, then ${GV}`), LV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/352.js#L4)

```diff
-   44558: (kk, mk, Gk) => {
+   45202: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/352.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/352.js#L6-L7)

```diff
-       blankPhotoCode: () => Jk,
-       reportBlankPhoto: () => dk
+       RESET_AFTER_PICK_MS: () => tV,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => RV,
+       chromiumMajorOf: () => YV,
+       pageGpuClass: () => wV,
+       resetStaleWebGpuOff: () => OV,
+       scheduleWebGpuOffReset: () => AV,
+       webGpuOffResetSkip: () => gV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L9-L13` → after: `L14-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L14-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/352.js#L14-L41) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/352.js#L9-L13)

```diff
-     var Qk = Gk(2349),
-       hk = Gk(1553),
-       ck = Gk(110),
-       xk = Gk(952),
-       Hk = Gk(6835);
+     var kV = FV(481),
+       iV = FV(2316),
+       lV = FV(983),
+       fV = FV(116),
+       KV = FV(862),
+       yV = FV(829),
+       IV = FV(831),
+       dV = FV(36),
+       XV = FV(817),
+       MV = FV(1072),
+       LV = FV(1066),
+       jV = FV(41648);
+     const RV = {
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L15-L16` → after: `L43-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/352.js#L43-L69) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/352.js#L15-L16)

```diff
-     function Jk(kk, mk, Gk, Qk, hk) {
-       return `${kk}-${mk}-${null===Gk?"noloss":Gk>=Qk?"loss_photo":`loss_${(0,Hk.j)(Qk-Gk)}`}-${hk}`
+     function gV(VV) {
+       if (VV.override()) return "override";
+       if (VV.heldBack()) return "webgl_holdback";
+       const GV = VV.os();
+       if ("ios" === GV) return "ios";
+       if ("windows" === GV) {
+         const GV = VV.chromiumMajor();
+         if (null !== GV && GV <= eV) return "win_old_chromium"
+       }
+       if (!0 === VV.stored(XV.Q)) return "intel_gen9";
+       const FV = VV.stored(XV.R);
+       if (!0 === FV || VV.oldIntelSeen()) return "old_intel";
+       const kV = VV.stored(XV.N);
+       if ("string" === typeof kV || !0 === kV) return "gpu_class_verdict";
+       if (!0 === VV.stored(XV.U)) return "webgl_family";
+       const iV = VV.gpuClass();
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L19-L24` → after: `L72-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L72-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/352.js#L72-L154) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/352.js#L19-L24)

```diff
-     function dk(kk, mk, Gk, Hk) {
-       var dk, Zk;
-       const jk = (0, ck.getOperatingSystem)(),
-         Mk = "ios" === jk ? `ios_${(0,xk.b)()}` : jk,
-         nk = Jk(null !== (dk = null === (Zk = (0, hk.Z)().gameRender()) || void 0 === Zk ? void 0 : Zk.renderer) && void 0 !== dk ? dk : "unknown", Mk, Hk, Gk, mk);
-       (0, Qk.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${kk} times on ${(0,ck.getBrowserName)()}, then ${mk}`), nk)
+     function YV(VV, GV) {
+       const FV = null === GV || void 0 === GV ? void 0 : GV.find((VV => {
+         let {
+           brand: GV
+         } = VV;
+         return "Chromium" === GV
+       }));
+       if (void 0 !== FV) {
+         const VV = Number.parseInt(FV.version, 10);
+         return Number.isFinite(VV) ? VV : null
+       }
+       if (/\b(Firefox|FxiOS|Edge)\//.test(VV)) return null;
+       const kV = /\bChrome\/(\d+)/.exec(VV);
+       return null === kV ? null : Number.parseInt(kV[1], 10)
+     }
+ 
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/353.js#L4)

```diff
-   45180: (kk, mk, Gk) => {
+   54048: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/353.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => Rk,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => Xk,
-       chromiumMajorOf: () => lk,
-       pageGpuClass: () => pk,
-       resetStaleWebGpuOff: () => Ck,
-       scheduleWebGpuOffReset: () => Lk,
-       webGpuOffResetSkip: () => gk
+       default: () => kV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L27-L154` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/353.js#L9-L63) · [Before (L27-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/353.js#L27-L154)

```diff
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
-         win_old_chromium: "skip:win_old_chromium",
-         intel_gen9: "skip:intel_gen9",
-         old_intel: "skip:old_intel",
-         gpu_class_verdict: "skip:gpu_class_verdict",
-         webgl_family: "skip:webgl_family",
-         CZ: "skip:gpu_class",
-         windows_intel_unprobed: "skip:windows_intel_unprobed",
-         windows_qualcomm: "skip:windows_qualcomm",
-         vega_igpu: "skip:vega_igpu",
-         unread: "skip:unread"
-       },
-       Uk = 134;
- 
- ... (112 more removed lines; see GitHub link above)
+       welcome: FV.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: FV.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: FV.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: FV.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: FV.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: FV.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: FV.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: FV.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: FV.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: FV.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: FV.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: FV.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: FV.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: FV.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: FV.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: FV.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/354.js#L4)

```diff
-   54243: (kk, mk, Gk) => {
+   54398: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/354.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/354.js#L6)

```diff
-       default: () => Qk
+       harnessPackFiles: () => fV,
+       harnessPresetPack: () => KV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L9-L63` → after: `L17-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L17-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/354.js#L17-L67) · [Before (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/354.js#L9-L63)

```diff
-       welcome: Gk.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: Gk.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: Gk.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: Gk.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: Gk.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: Gk.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: Gk.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: Gk.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: Gk.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: Gk.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: Gk.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: Gk.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: Gk.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: Gk.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: Gk.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: Gk.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+       water: () => iV(Promise.resolve().then((function() {
+         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw VV.code = "MODULE_NOT_FOUND", VV
+       }))),
+       sway: () => iV(Promise.resolve().then((function() {
+         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw VV.code = "MODULE_NOT_FOUND", VV
+       }))),
+       crack: () => iV(Promise.resolve().then((function() {
+         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw VV.code = "MODULE_NOT_FOUND", VV
+       }))),
+       vivid: () => iV(Promise.resolve().then((function() {
+         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw VV.code = "MODULE_NOT_FOUND", VV
+       }))),
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/355.js#L4)

```diff
-   54533: (kk, mk, Gk) => {
+   54406: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L7)

```diff
-       harnessPackFiles: () => xk,
-       harnessPresetPack: () => Hk
+       checkShaderPackPreset: () => iV,
+       parseShaderPack: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L9-L52` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/355.js#L9) · [Before (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/355.js#L9-L52)

```diff
-     const Qk = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function hk(kk) {
-       return [{
-         path: "pack.wgsl",
-         source: (await kk).default
-       }]
-     }
-     const ck = {
-       water: () => hk(Promise.resolve().then((function() {
-         var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw kk.code = "MODULE_NOT_FOUND", kk
-       }))),
-       sway: () => hk(Promise.resolve().then((function() {
-         var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw kk.code = "MODULE_NOT_FOUND", kk
-       }))),
- ... (28 more removed lines; see GitHub link above)
+     var kV = FV(5841);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L55-L58` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/355.js#L12-L15) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/355.js#L55-L58)

```diff
-       return "swizzle" === kk ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: Qk
-       }]) : ck[kk]()
+       if (!VV.has("shaderPackPreset")) return;
+       if (null === (0, kV.s)(VV)) throw new Error(`Unknown shaderPackPreset "${VV.get("shaderPackPreset")}" - use ${kV.b.join(", ")}`);
+       const GV = (0, kV.k)(VV);
+       if (void 0 !== GV) throw new Error(`shaderPackPreset= runs its own pack: drop ${GV}`)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L60-L67` → after: `L17-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L17-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/355.js#L17-L35) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/355.js#L60-L67)

```diff
-     async function Hk() {
-       const [{
-         checkShaderPackPreset: kk
-       }, {
-         loadShaderPackPreset: mk,
-         toStoredPreset: Qk
-       }] = await Promise.all([Gk.e(356).then((() => Gk(54535))), Gk.e(197).then((() => Gk(10381)))]);
-       return kk(new URLSearchParams(location.search)), Qk(await mk("low"), null, "low")
+ 
+     function lV(VV) {
+       var GV;
+       const FV = VV.get("shaderPackUrl"),
+         iV = null !== (GV = VV.get("shaderPackMode")) && void 0 !== GV ? GV : "strict";
+       if (null === FV) {
+         if (VV.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== VV.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
+       if (! function(VV) {
+           return "strict" === VV || "allow" === VV
+         }(iV)) throw new Error(`Unknown shaderPackMode "${iV}" - use strict or allow`);
+       const lV = (0, kV.n)(VV);
+       if (void 0 !== lV) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${lV.trim()}`);
+       return {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   54535: (kk, mk, Gk) => {
+   54445: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/356.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/356.js#L6-L7)

```diff
-       checkShaderPackPreset: () => hk,
-       parseShaderPack: () => ck
+       default: () => kk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L9` → after: `L8-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L8-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L458) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/356.js#L9)

```diff
-     var Qk = Gk(5861);
+     var kV = FV(54454),
+       iV = FV(54494),
+       lV = FV(54498),
+       fV = FV(76),
+       KV = FV(89),
+       yV = FV(54516),
+       IV = FV(54522),
+       dV = FV(7818),
+       XV = FV(54524),
+       MV = FV(2605),
+       LV = FV(54531),
+       jV = FV(54545),
+       RV = FV.n(jV),
+       eV = FV(54504),
+       gV = FV(54512),
+       YV = FV(1988),
+ ... (435 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L12-L15` → after: `L461-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L461-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/356.js#L461-L474) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/356.js#L12-L15)

```diff
-       if (!kk.has("shaderPackPreset")) return;
-       if (null === (0, Qk.w)(kk)) throw new Error(`Unknown shaderPackPreset "${kk.get("shaderPackPreset")}" - use ${Qk.b.join(", ")}`);
-       const mk = (0, Qk.k)(kk);
-       if (void 0 !== mk) throw new Error(`shaderPackPreset= runs its own pack: drop ${mk}`)
+       var GV;
+       return JSON.stringify(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.map((VV => {
+         let {
+           callback: GV,
+           state: FV,
+           runs: kV,
+           errors: iV,
+           ms: lV,
+           fresh: fV,
+           perSecond: KV,
+           agoMs: yV
+         } = VV;
+         return [GV, FV, kV, iV, jG(lV), fV, LG(KV), null === yV ? null : RG(yV)]
+       }))) && void 0 !== GV ? GV : null)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L20-L24` → after: `L479-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L479-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/356.js#L479-L628) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/356.js#L20-L24)

```diff
-       const Gk = kk.get("shaderPackUrl"),
-         hk = null !== (mk = kk.get("shaderPackMode")) && void 0 !== mk ? mk : "strict";
-       if (null === Gk) {
-         if (kk.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
+       let {
+         source: FV,
+         now: kV
+       } = VV;
+       const {
+         activity: iV,
+         runs: lV
+       } = FV.getState();
+       return null === iV || "notStarted" === (null === (GV = (0, IG.h)(lV)) || void 0 === GV ? void 0 : GV.verdict) ? null : function(VV, GV) {
+         const FV = Math.max(1, VV.windowMs / 1e3);
+         return VV.callbacks.filter((VV => {
+           let {
+             callback: GV
+           } = VV;
+           return GV !== XG.i
+         })).map((VV => {
+ ... (134 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L26-L31` → after: `L630-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L630-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/356.js#L630-L935) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/356.js#L26-L31)

```diff
-       if ("lite" !== kk.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(kk) {
-           return "strict" === kk || "allow" === kk
-         }(hk)) throw new Error(`Unknown shaderPackMode "${hk}" - use strict or allow`);
-       const ck = (0, Qk.o)(kk);
-       if (void 0 !== ck) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${ck.trim()}`);
+       return aV.d.set(yV, !0)
+     }
+ 
+     function uG(VV) {
+       return pV.F.define({
+         create: GV => EG(GV, VV),
+         update: (GV, FV) => FV.state.field(aG) !== FV.startState.field(aG, !1) || FV.docChanged || (0, rV.ib)(FV.state) !== (0, rV.ib)(FV.startState) ? EG(FV.state, VV) : GV,
+         provide: VV => aV.l.ZF.from(VV)
+       })
+     }
+     var rG = FV(54490);
+     const ZG = "#e45649",
+       WG = "#383a42",
+       vG = "#696c77",
+       SG = "#986801",
+       PG = "#e5e5e6",
+ ... (290 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L33-L34` → after: `L937-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L937-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/356.js#L937-L939) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/356.js#L33-L34)

```diff
-         url: Gk,
-         mode: hk
+         line: VV.slice(0, lV).split("\n").length,
+         index: lV,
+         end: lV + iV[0][0].length
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L6)

```diff
-   54573: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => cQ
+   54454: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => CG,
+       f: () => AG,
+       i: () => YG,
+       k: () => yV,
+       n: () => UG,
+       p: () => IV,
+       t: () => MG
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L51` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L14-L19) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L8-L51)

```diff
-     var Qk = Gk(54582),
-       hk = Gk(54614),
-       ck = Gk(54623),
-       xk = Gk(68),
-       Hk = Gk(87),
-       Jk = Gk(54637),
-       dk = Gk(54639),
-       Zk = Gk(7756),
-       jk = Gk(54641),
-       Mk = Gk(2548),
-       nk = Gk(54650),
-       ek = Gk(54669),
-       Xk = Gk.n(ek),
-       Uk = Gk(54626),
-       gk = Gk(54629),
-       lk = Gk(1922),
- ... (28 more removed lines; see GitHub link above)
+     var kV = FV(54460),
+       iV = FV(54467),
+       lV = FV(54480);
+     class fV {
+       constructor(VV, GV, FV, kV) {
+         this.state = VV, this.pos = GV, this.explicit = FV, this.view = kV, this.abortListeners = [], this.abortOnDocChange = !1
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L53-L61` → after: `L21-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L21-L29) · [Before (L53-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L53-L61)

```diff
-       toDOM() {
-         const kk = document.createElement("span");
-         kk.className = "cm-remote-cursor-wrapper", kk.style.borderLeftColor = this.colour;
-         const mk = document.createElement("span");
-         if (mk.className = "cm-remote-cursor", mk.style.borderLeftColor = this.colour, kk.appendChild(mk), this.showName) {
-           const mk = document.createElement("span");
-           mk.className = "cm-remote-cursor-name", mk.style.backgroundColor = this.colour, mk.textContent = this.playerName, kk.appendChild(mk)
-         }
-         return kk
+       tokenBefore(VV) {
+         let GV = (0, lV.ib)(this.state).resolveInner(this.pos, -1);
+         for (; GV && VV.indexOf(GV.name) < 0;) GV = GV.parent;
+         return GV ? {
+           from: GV.from,
+           to: this.pos,
+           text: this.state.sliceDoc(GV.from, this.pos),
+           type: GV.type
+         } : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L63-L64` → after: `L31-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L31-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L31-L40) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L63-L64)

```diff
-       eq(kk) {
-         return this.colour === kk.colour && this.playerName === kk.playerName && this.showName === kk.showName
+       matchBefore(VV) {
+         let GV = this.state.doc.lineAt(this.pos),
+           FV = Math.max(GV.from, this.pos - 250),
+           kV = GV.text.slice(FV - GV.from, this.pos - GV.from),
+           iV = kV.search(MV(VV, !1));
+         return iV < 0 ? null : {
+           from: FV + iV,
+           to: this.pos,
+           text: kV.slice(iV)
+         }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L66-L67` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L42-L43) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L66-L67)

```diff
-       get estimatedHeight() {
-         return -1
+       get aborted() {
+         return null == this.abortListeners
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L69-L70` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L45-L46) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L69-L70)

```diff
-       ignoreEvent() {
-         return !0
+       addEventListener(VV, GV, FV) {
+         "abort" == VV && this.abortListeners && (this.abortListeners.push(GV), FV && FV.onDocChange && (this.abortOnDocChange = !0))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L176` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L51-L53) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L176)

```diff
-       return kk.field(sk)
+       let GV = Object.keys(VV).join(""),
+         FV = /\w/.test(GV);
+       return FV && (GV = GV.replace(/\w/g, "")), `[${FV?"\\w":""}${GV.replace(/[^\w\s]/g,"\\$&")}]`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L213-L238` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L56-L64) · [Before (L213-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L213-L238)

```diff
-     function xm(kk, mk) {
-       const Gk = (0, xk.useRef)(null);
-       (0, xk.useEffect)((() => {
-         var kk;
-         (null === (kk = Gk.current) || void 0 === kk ? void 0 : kk.path) !== mk && (Gk.current = null)
-       }), [mk]);
-       const Qk = kk => {
-         var Qk;
-         const hk = Gk.current;
-         if (null === kk || void 0 === kk || !kk.dom.isConnected || !hk || hk.path !== mk) return;
-         Gk.current = null;
-         const {
-           Sj: xk
-         } = hk;
-         if (xk && null !== xk.text && performance.now() - xk.at < cm) {
-           const mk = function(kk, mk) {
- ... (10 more removed lines; see GitHub link above)
+     function yV(VV) {
+       let GV = VV.map((VV => "string" == typeof VV ? {
+           label: VV
+         } : VV)),
+         [FV, kV] = GV.every((VV => /^\w+$/.test(VV.label))) ? [/\w*$/, /\w+$/] : function(VV) {
+           let GV = Object.create(null),
+             FV = Object.create(null);
+           for (let {
+               label: iV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L240-L284` → after: `L66-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L66-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L66-L79) · [Before (L240-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L240-L284)

```diff
-           }(kk.state.doc.toString(), xk.text);
-           null !== mk && kk.dispatch({
-             changes: mk,
-             userEvent: xk.placed ? "input" : void 0
-           })
-         }
-         const {
-           doc: Hk
-         } = kk.state, Jk = Hk.line(Math.min(Math.max(hk.line, 1), Hk.lines)), dk = Jk.from + Math.min(null !== (Qk = hk.column) && void 0 !== Qk ? Qk : 0, Jk.length), Zk = [ck.d.scrollIntoView(dk, {
-           y: "center"
-         }), ...xk ? [] : [Gm.of(Jk.from)]];
-         kk.dispatch({
-           selection: {
-             anchor: dk
-           },
-           effects: Zk,
- ... (29 more removed lines; see GitHub link above)
+             of VV) {
+             GV[iV[0]] = !0;
+             for (let VV = 1; VV < iV.length; VV++) FV[iV[VV]] = !0
+           }
+           let kV = KV(GV) + KV(FV) + "*$";
+           return [new RegExp("^" + kV), new RegExp(kV)]
+         }(GV);
+       return VV => {
+         let iV = VV.matchBefore(kV);
+         return iV || VV.explicit ? {
+           from: iV ? iV.from : VV.pos,
+           options: GV,
+           validFor: FV
+         } : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L291-L343` → after: `L84-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L84-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L84-L90) · [Before (L291-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L291-L343)

```diff
-       const {
-         t: Gk
-       } = (0, Jm.F)();
-       (0, Pk.h)("CodeEditorInsertText", (Qk => {
-         let {
-           text: hk,
-           focus: ck
-         } = Qk;
-         const xk = kk.current,
-           Hk = null !== xk && void 0 !== xk && xk.dom.isConnected ? function(kk, mk) {
-             if (!mm(kk)) return null;
-             const {
-               from: Gk,
-               to: Qk
-             } = kk.selection.main, hk = Gk + mk.length;
-             return {
- ... (37 more removed lines; see GitHub link above)
+       return FV => {
+         for (let GV = (0, lV.ib)(FV.state).resolveInner(FV.pos, -1); GV; GV = GV.parent) {
+           if (VV.indexOf(GV.name) > -1) return null;
+           if (GV.type.isTop) break
+         }
+         return GV(FV)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L345-L352` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L92-L94) · [Before (L345-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L345-L352)

```diff
-     var Zm = Gk(42611);
- 
-     function jm(kk, mk) {
-       var Gk;
-       if ("ExportDeclaration" === kk.name) {
-         var Qk;
-         const Gk = null !== (Qk = kk.getChild("FunctionDeclaration")) && void 0 !== Qk ? Qk : kk.getChild("VariableDeclaration");
-         return Gk ? jm(Gk, mk) : []
+     class dV {
+       constructor(VV, GV, FV, kV) {
+         this.completion = VV, this.source = GV, this.match = FV, this.score = kV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L362` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L99) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L362)

```diff
-       return kk >= 10 ? 5 * Math.round(kk / 5) : Math.max(1, Math.round(kk))
+       return VV.selection.main.from
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L365-L366` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L102-L107) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L365-L366)

```diff
-     function Xm(kk) {
-       return kk < 10 ? Math.round(10 * kk) / 10 : kk < 1e3 ? Math.round(kk) : 100 * Math.round(kk / 100)
+     function MV(VV, GV) {
+       var FV;
+       let {
+         source: kV
+       } = VV, iV = GV && "^" != kV[0], lV = "$" != kV[kV.length - 1];
+       return iV || lV ? new RegExp(`${iV?"^":""}(?:${kV})${lV?"$":""}`, null !== (FV = VV.flags) && void 0 !== FV ? FV : VV.ignoreCase ? "i" : "") : VV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L369-L376` → after: `L111-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L111-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L111-L131) · [Before (L369-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L369-L376)

```diff
-     function Um(kk) {
-       const mk = Math.floor(kk / 1e3);
-       return mk < 60 ? {
-         unit: "s",
-         count: mk
-       } : {
-         unit: "min",
-         count: Math.floor(mk / 60)
+     function jV(VV, GV, FV, iV) {
+       let {
+         main: lV
+       } = VV.selection, fV = FV - lV.from, KV = iV - lV.from;
+       return {
+         ...VV.changeByRange((yV => {
+           if (yV != lV && FV != iV && VV.sliceDoc(yV.from + fV, yV.from + KV) != VV.sliceDoc(FV, iV)) return {
+             range: yV
+           };
+           let IV = VV.toText(GV);
+           return {
+             changes: {
+               from: yV.from + fV,
+               to: iV == lV.from ? yV.to : yV.from + KV,
+               insert: IV
+             },
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L379-L380` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L134) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L379-L380)

```diff
-     var gm = Gk(9546),
-       lm = Gk(1480);
+     const RV = new WeakMap;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L382-L383` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L136-L139) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L382-L383)

```diff
-     function pm(kk, mk) {
-       return (0, Jm.y)(lm.e.get().getCurrentLanguageCode(), kk, mk)
+     function eV(VV) {
+       if (!Array.isArray(VV)) return VV;
+       let GV = RV.get(VV);
+       return GV || RV.set(VV, GV = yV(VV)), GV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L385-L387` → after: `L141-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L141-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L141-L215) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L385-L387)

```diff
- 
-     function qm() {
-       return lm.e.get().getCurrentLanguageCode() === lm.b.ENGLISH ? gm.r : new Map
+     const gV = kV.C.define(),
+       YV = kV.C.define();
+     class wV {
+       constructor(VV) {
+         this.pattern = VV, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
+         for (let GV = 0; GV < VV.length;) {
+           let FV = (0, kV.R)(VV, GV),
+             iV = (0, kV.T)(FV);
+           this.chars.push(FV);
+           let lV = VV.slice(GV, GV + iV),
+             fV = lV.toUpperCase();
+           this.folded.push((0, kV.R)(fV == lV ? lV.toLowerCase() : fV, 0)), GV += iV
+         }
+         this.astral = VV.length != this.chars.length
+       }
+       ret(VV, GV) {
+ ... (59 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L389-L401` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L217-L226) · [Before (L389-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L389-L401)

```diff
- 
-     function Cm(kk, mk) {
-       let {
-         agoMs: Gk
-       } = kk;
-       if (null === Gk || Gk < 1e3) return mk("codeEditorWhatRan:justNow");
-       const {
-         unit: Qk,
-         count: hk
-       } = Um(Gk);
-       return mk("s" === Qk ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
-         count: String(hk)
-       })
+     class oV {
+       constructor(VV) {
+         this.pattern = VV, this.matched = [], this.score = 0, this.folded = VV.toLowerCase()
+       }
+       match(VV) {
+         if (VV.length < this.pattern.length) return null;
+         let GV = VV.slice(0, this.pattern.length),
+           FV = GV == this.pattern ? 0 : GV.toLowerCase() == this.folded ? -200 : null;
+         return null == FV ? null : (this.matched = [0, GV.length], this.score = FV + (VV.length == this.pattern.length ? 0 : -100), this)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L403-L409` → after: `L228-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L228-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L228-L255) · [Before (L403-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L403-L409)

```diff
- 
-     function om(kk, mk) {
-       let {
-         errors: Gk
-       } = kk;
-       return 1 === Gk ? mk("codeEditorConsole:activityErrorsOne") : mk("codeEditorConsole:activityErrors", {
-         count: String(Gk)
+     const OV = kV.p.define({
+       combine: VV => (0, kV.U)(VV, {
+         activateOnTyping: !0,
+         activateOnCompletion: () => !1,
+         activateOnTypingDelay: 100,
+         selectOnOpen: !0,
+         override: null,
+         closeOnBlur: !0,
+         maxRenderedOptions: 100,
+         defaultKeymap: !0,
+         tooltipClass: () => "",
+         optionClass: () => "",
+         aboveCursor: !1,
+         icons: !0,
+         addToOptions: [],
+         positionInfo: qV,
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L411` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L257) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L411)

```diff
-     }
+     });
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L414-L422` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L260) · [Before (L414-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L414-L422)

```diff
-       let {
-         ms: Gk
-       } = kk;
-       const Qk = Xm(Gk);
-       return Qk < 1e3 ? mk("codeEditorWhatRan:msTotal", {
-         ms: String(Qk)
-       }) : mk("codeEditorWhatRan:secondsTotal", {
-         seconds: (Qk / 1e3).toFixed(1)
-       })
+       return VV ? GV ? VV + " " + GV : VV : GV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L425-L440` → after: `L263-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L263-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L263-L281) · [Before (L425-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L425-L440)

```diff
-     function Pm(kk, mk) {
-       let Gk;
-       return "waiting" === kk.state ? mk("codeEditorWhatRan:notYet") : (Gk = "running" === kk.state ? mk("codeEditorWhatRan:running", {
-         count: String(em(kk.perSecond))
-       }) : 1 === kk.runs ? mk("codeEditorWhatRan:ranOnce", {
-         ago: Cm(kk, mk)
-       }) : mk("codeEditorWhatRan:ranTimes", {
-         count: String(kk.runs),
-         ago: Cm(kk, mk)
-       }), Gk = mk("codeEditorWhatRan:withTotal", {
-         label: Gk,
-         total: Rm(kk, mk)
-       }), kk.errors > 0 ? mk("codeEditorWhatRan:withErrors", {
-         label: Gk,
-         errors: om(kk, mk)
-       }) : Gk)
+     function qV(VV, GV, FV, kV, lV, fV) {
+       let KV, yV, IV = VV.textDirection == iV.h.RTL,
+         dV = IV,
+         XV = !1,
+         MV = "top",
+         LV = GV.left - lV.left,
+         jV = lV.right - GV.right,
+         RV = kV.right - kV.left,
+         eV = kV.bottom - kV.top;
+       if (dV && LV < Math.min(RV, jV) ? dV = !1 : !dV && jV < Math.min(RV, LV) && (dV = !0), RV <= (dV ? LV : jV)) KV = Math.max(lV.top, Math.min(FV.top, lV.bottom - eV)) - GV.top, yV = Math.min(400, dV ? LV : jV);
+       else {
+         XV = !0, yV = Math.min(400, (IV ? GV.right : lV.right - GV.left) - 30);
+         let VV = lV.bottom - GV.bottom;
+         VV >= eV || VV > GV.top ? KV = FV.bottom - GV.top : (MV = "bottom", KV = GV.bottom - FV.top)
+       }
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L444-L456` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L286-L294) · [Before (L444-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L444-L456)

```diff
-       const Qk = Gk.get(kk);
-       return void 0 === Qk ? mk("codeEditorWhatRan:waitsForUnknown") : mk("codeEditorWhatRan:waitsFor", {
-         when: Qk
-       })
-     }
-     const im = 1e3,
-       Im = 3e3,
-       Tm = Tk.C.define(),
-       Sm = Tk.G.define({
-         create: () => null,
-         update(kk, mk) {
-           for (const Gk of mk.effects) Gk.is(Tm) && (kk = Gk.value);
-           return kk
+       if (VV <= FV) return {
+         from: 0,
+         to: VV
+       };
+       if (GV < 0 && (GV = 0), GV <= VV >> 1) {
+         let VV = Math.floor(GV / FV);
+         return {
+           from: VV * FV,
+           to: (VV + 1) * FV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L458-L474` → after: `L296-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L296-L301) · [Before (L458-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L458-L474)

```diff
-       });
- 
-     function um(kk) {
-       var mk;
-       return JSON.stringify(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.map((kk => {
-         let {
-           callback: mk,
-           state: Gk,
-           runs: Qk,
-           errors: hk,
-           ms: ck,
-           fresh: xk,
-           perSecond: Hk,
-           agoMs: Jk
-         } = kk;
-         return [mk, Gk, Qk, hk, Xm(ck), xk, em(Hk), null === Jk ? null : Um(Jk)]
- ... (1 more removed lines; see GitHub link above)
+       }
+       let kV = Math.floor((VV - GV) / FV);
+       return {
+         from: VV - (kV + 1) * FV,
+         to: VV - kV * FV
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L476-L494` → after: `L303-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L303-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L303-L348) · [Before (L476-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L476-L494)

```diff
- 
-     function Dm(kk) {
-       var mk;
-       let {
-         source: Gk,
-         now: Qk
-       } = kk;
-       const {
-         activity: hk,
-         runs: ck
-       } = Gk.getState();
-       return null === hk || "notStarted" === (null === (mk = (0, Zm.k)(ck)) || void 0 === mk ? void 0 : mk.verdict) ? null : function(kk, mk) {
-         const Gk = Math.max(1, kk.windowMs / 1e3);
-         return kk.callbacks.filter((kk => {
-           let {
-             callback: mk
- ... (3 more removed lines; see GitHub link above)
+     class cV {
+       constructor(VV, GV, FV) {
+         this.view = VV, this.stateField = GV, this.applyCompletion = FV, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
+           read: () => this.measureInfo(),
+           write: VV => this.placeInfo(VV),
+           key: this
+         }, this.space = null, this.currentClass = "";
+         let kV = VV.state.field(GV),
+           {
+             options: iV,
+             selected: lV
+           } = kV.open,
+           fV = VV.state.facet(OV);
+         this.optionContent = function(VV) {
+           let GV = VV.addToOptions.slice();
+           return VV.icons && GV.push({
+ ... (30 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L496-L514` → after: `L350-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L350-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L350-L358) · [Before (L496-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L496-L514)

```diff
-             callback: Qk,
-             runs: hk,
-             recentRuns: ck,
-             errors: xk,
-             ms: Hk,
-             lastRanAt: Jk
-           } = kk;
-           const dk = null === Jk ? null : Math.max(0, mk - Jk),
-             Zk = ck / Gk;
-           let jk = "waiting";
-           return null !== dk && (jk = Zk > 1 ? "running" : "ran"), {
-             callback: Qk,
-             state: jk,
-             runs: hk,
-             errors: xk,
-             ms: Hk,
- ... (3 more removed lines; see GitHub link above)
+             options: kV
+           } = VV.state.field(GV).open;
+           for (let GV, iV = FV.target; iV && iV != this.dom; iV = iV.parentNode)
+             if ("LI" == iV.nodeName && (GV = /-(\d+)$/.exec(iV.id)) && +GV[1] < kV.length) return this.applyCompletion(VV, kV[+GV[1]]), void FV.preventDefault();
+           if (FV.target == this.list) {
+             let GV = this.list.classList.contains("cm-completionListIncompleteTop") && FV.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && FV.clientY > this.list.lastChild.getBo … [truncated]
+             null != GV && (VV.dispatch({
+               effects: AV.of(GV)
+             }), FV.preventDefault())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L517-L536` → after: `L374-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L374-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L374-L385) · [Before (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L517-L536)

```diff
-       }(hk, Qk())
-     }
- 
-     function am(kk) {
-       return vk.h.fromClass(class {
-         constructor(mk) {
-           this.view = mk, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = um(mk.state.field(Sm)), this.unsubscribe = kk.source.subscribe((() => {
-             this.refresh()
-           })), this.clock = window.setInterval((() => {
-             this.refresh()
-           }), im)
-         }
-         refresh() {
-           let mk = Dm(kk);
-           const Gk = this.view.state.field(Sm);
-           null === mk && null !== Gk ? (this.clearedAt ??= kk.now(), kk.now() - this.clearedAt < Im && (mk = Gk)) : this.clearedAt = null;
- ... (4 more removed lines; see GitHub link above)
+       }
+       update(VV) {
+         var GV;
+         let FV = VV.state.field(this.stateField),
+           kV = VV.startState.field(this.stateField);
+         if (this.updateTooltipClass(VV.state), FV != kV) {
+           let {
+             options: iV,
+             selected: lV,
+             disabled: fV
+           } = FV.open;
+           kV.open && kV.open.options == iV || (this.range = TV(iV.length, lV, VV.state.facet(OV).maxRenderedOptions), this.showOptions(iV, FV.id)), this.updateSel(), fV != (null === (GV = kV.open) || void 0 === GV ? void 0 : GV.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L538-L539` → after: `L387-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L387-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L387-L393) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L538-L539)

```diff
-         destroy() {
-           this.unsubscribe(), window.clearInterval(this.clock)
+       }
+       updateTooltipClass(VV) {
+         let GV = this.tooltipClass(VV);
+         if (GV != this.currentClass) {
+           for (let VV of this.currentClass.split(" ")) VV && this.dom.classList.remove(VV);
+           for (let VV of GV.split(" ")) VV && this.dom.classList.add(VV);
+           this.currentClass = GV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L547-L548` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L396-L397) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L547-L548)

```diff
-       eq(kk) {
-         return kk.text === this.text && kk.className === this.className
+       positioned(VV) {
+         this.space = VV, this.info && this.view.requestMeasure(this.placeInfoReq)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L550-L552` → after: `L399-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L399-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L399-L417) · [Before (L550-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L550-L552)

```diff
-       toDOM() {
-         const kk = document.createElement("span");
-         return kk.className = this.className, kk.textContent = this.text, kk
+       updateSel() {
+         let VV = this.view.state.field(this.stateField),
+           GV = VV.open;
+         (GV.selected > -1 && GV.selected < this.range.from || GV.selected >= this.range.to) && (this.range = TV(GV.options.length, GV.selected, this.view.state.facet(OV).maxRenderedOptions), this.showOptions(GV.options, VV.id));
+         let FV = this.updateSelectedOption(GV.selected);
+         if (FV) {
+           this.destroyInfo();
+           let {
+             completion: kV
+           } = GV.options[GV.selected], {
+             info: lV
+           } = kV;
+           if (!lV) return;
+           let fV = "string" === typeof lV ? document.createTextNode(lV) : lV(kV);
+           if (!fV) return;
+           "then" in fV ? fV.then((GV => {
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L554-L557` → after: `L419-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L419-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L419-L430) · [Before (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L554-L557)

```diff
-     }
-     class Em extends vk.k {
-       constructor(kk, mk) {
-         super(), this.title = kk, this.text = mk
+       addInfoPane(VV, GV) {
+         this.destroyInfo();
+         let FV = this.info = document.createElement("div");
+         if (FV.className = "cm-tooltip cm-completionInfo", FV.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != VV.nodeType) FV.appendChild(VV), this.infoDestroy = null;
+         else {
+           let {
+             dom: GV,
+             destroy: kV
+           } = VV;
+           FV.appendChild(GV), this.infoDestroy = kV || null
+         }
+         this.dom.appendChild(FV), this.view.requestMeasure(this.placeInfoReq)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L559-L560` → after: `L432-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L432-L440) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L559-L560)

```diff
-       eq(kk) {
-         return kk.title === this.title && kk.text === this.text
+       updateSelectedOption(VV) {
+         let GV = null;
+         for (let FV = this.list.firstChild, kV = this.range.from; FV; FV = FV.nextSibling, kV++) "LI" == FV.nodeName && FV.id ? kV == VV ? FV.hasAttribute("aria-selected") || (FV.setAttribute("aria-selected", "true"), GV = FV) : FV.hasAttribute("aria-selected") && (FV.removeAttri … [truncated]
+         return GV && function(VV, GV) {
+           let FV = VV.getBoundingClientRect(),
+             kV = GV.getBoundingClientRect(),
+             iV = FV.height / VV.offsetHeight;
+           kV.top < FV.top ? VV.scrollTop -= (FV.top - kV.top) / iV : kV.bottom > FV.bottom && (VV.scrollTop += (kV.bottom - FV.bottom) / iV)
+         }(this.list, GV), GV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L562-L566` → after: `L442-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L442-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L442-L499) · [Before (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L562-L566)

```diff
-       toDOM() {
-         const kk = document.createElement("div");
-         kk.className = "WhatRanWaitingBox";
-         const mk = document.createElement("strong");
-         return mk.textContent = this.title, kk.append(mk, ` ${this.text}`), kk
+       measureInfo() {
+         let VV = this.dom.querySelector("[aria-selected]");
+         if (!VV || !this.info) return null;
+         let GV = this.dom.getBoundingClientRect(),
+           FV = this.info.getBoundingClientRect(),
+           kV = VV.getBoundingClientRect(),
+           iV = this.space;
+         if (!iV) {
+           let VV = this.dom.ownerDocument.documentElement;
+           iV = {
+             left: 0,
+             top: 0,
+             right: VV.clientWidth,
+             bottom: VV.clientHeight
+           }
+         }
+ ... (42 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L580-L630` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L504) · [Before (L580-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L580-L630)

```diff
-       let {
-         translate: Gk,
-         plainWords: Qk
-       } = mk;
-       const hk = kk.field(Sm);
-       if (null === hk) return vk.b.none;
-       const ck = new Map(hk.map((kk => [kk.callback, kk]))),
-         xk = (mk, Gk) => kk.sliceDoc(mk, Gk),
-         Hk = Qk(),
-         Jk = [];
-       for (const {
-           callback: dk,
-           from: Zk,
-           to: jk
-         }
-         of
- ... (35 more removed lines; see GitHub link above)
+       return FV => new cV(FV, VV, GV)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L634-L638` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L508) · [Before (L634-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L634-L638)

```diff
-       return Tk.G.define({
-         create: mk => Om(mk, kk),
-         update: (mk, Gk) => Gk.state.field(Sm) !== Gk.startState.field(Sm, !1) || Gk.docChanged || (0, Kk.jb)(Gk.state) !== (0, Kk.jb)(Gk.startState) ? Om(Gk.state, kk) : mk,
-         provide: kk => vk.d.uG.from(kk)
-       })
+       return 100 * (VV.boost || 0) + (VV.apply ? 10 : 0) + (VV.info ? 5 : 0) + (VV.type ? 1 : 0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L640-L842` → after: `L510-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L510-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L510-L554) · [Before (L640-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L640-L842)

```diff
-     var bm = Gk(54611);
-     const tm = "#e45649",
-       Bm = "#383a42",
-       Nm = "#696c77",
-       Wm = "#986801",
-       Vm = "#e5e5e6",
-       zm = "#fafafa",
-       Am = "#eaeaeb",
-       ym = "#526fff",
-       Fm = vk.d.theme({
-         "&": {
-           color: Bm,
-           backgroundColor: zm
-         },
-         ".cm-content": {
-           caretColor: ym
- ... (187 more removed lines; see GitHub link above)
+     class BV {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         this.options = VV, this.attrs = GV, this.tooltip = FV, this.timestamp = kV, this.selected = iV, this.disabled = lV
+       }
+       setSelected(VV, GV) {
+         return VV == this.selected || VV >= this.options.length ? this : new BV(this.options, UV(GV, VV), this.tooltip, this.timestamp, VV, this.disabled)
+       }
+       static build(VV, GV, FV, kV, iV, lV) {
+         if (kV && !lV && VV.some((VV => VV.isPending))) return kV.setDisabled();
+         let fV = function(VV, GV) {
+           let FV = [],
+             kV = null,
+             iV = null,
+             lV = VV => {
+               FV.push(VV);
+               let {
+ ... (29 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L844-L848` → after: `L556-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L556-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L556-L566) · [Before (L844-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L844-L848)

```diff
-                 })
-               })), Qk.appendChild(xk)
-             }
-             return {
-               dom: Qk
+               }
+             } if (kV) {
+             let VV = Object.create(null),
+               GV = 0,
+               lV = (VV, GV) => ("dynamic" === VV.rank && "dynamic" === GV.rank ? iV[GV.name] - iV[VV.name] : 0) || ("number" == typeof VV.rank ? VV.rank : 1e9) - ("number" == typeof GV.rank ? GV.rank : 1e9) || (VV.name < GV.name ? -1 : 1);
+             for (let FV of kV.sort(lV)) GV -= 1e5, VV[FV.name] = GV;
+             for (let kV of FV) {
+               let {
+                 section: GV
+               } = kV.completion;
+               GV && (kV.score += VV["string" == typeof GV ? GV : GV.name])
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L852-L877` → after: `L588-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L588-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L588-L601) · [Before (L852-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L852-L877)

```diff
-       }(Gk, kk, mk)))]
-     }
-     var cG = Gk(42605);
-     const xG = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
-       HG = {
-         n: "\n",
-         t: "\t",
-         r: "\r"
-       };
- 
-     function JG(kk, mk) {
-       const Gk = kk[mk];
-       let Qk = "",
-         hk = !1,
-         ck = mk + 1;
-       for (; ck < kk.length && kk[ck] !== Gk && ("`" === Gk || "\n" !== kk[ck]);)
- ... (10 more removed lines; see GitHub link above)
+         return new BV(fV, UV(FV, KV), {
+           pos: VV.reduce(((VV, GV) => GV.hasResult() ? Math.min(VV, GV.from) : VV), 1e8),
+           create: SV,
+           above: iV.aboveCursor
+         }, kV ? kV.timestamp : Date.now(), KV, !1)
+       }
+       map(VV) {
+         return new BV(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: VV.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
+       }
+       setDisabled() {
+         return new BV(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L880-L909` → after: `L604-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L604-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L604-L626) · [Before (L880-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L880-L909)

```diff
- 
-     function dG(kk) {
-       const mk = [],
-         Gk = new Map,
-         Qk = [];
-       let hk = 1,
-         ck = 0;
-       for (; ck < kk.length;) {
-         const Hk = kk[ck];
-         if ("\n" === Hk) hk++, ck++;
-         else if ("/" === Hk && "/" === kk[ck + 1]) ck = kk.indexOf("\n", ck), ck = -1 === ck ? kk.length : ck;
-         else if ("/" === Hk && "*" === kk[ck + 1]) {
-           const mk = kk.indexOf("*/", ck + 2),
-             Gk = -1 === mk ? kk.length : mk + 2;
-           hk += kk.slice(ck, Gk).split("\n").length - 1, ck = Gk
-         } else if ("'" === Hk || '"' === Hk || "`" === Hk) {
- ... (14 more removed lines; see GitHub link above)
+     class mV {
+       constructor(VV, GV, FV) {
+         this.active = VV, this.id = GV, this.open = FV
+       }
+       static start() {
+         return new mV(JV, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
+       }
+       update(VV) {
+         let {
+           state: GV
+         } = VV, FV = GV.facet(OV), kV = (FV.override || GV.languageDataAt("autocomplete", XV(GV)).map(eV)).map((GV => (this.active.find((VV => VV.source == GV)) || new uV(GV, this.active.some((VV => 0 != VV.state)) ? 1 : 0)).update(VV, FV)));
+         kV.length == this.active.length && kV.every(((VV, GV) => VV == this.active[GV])) && (kV = this.active);
+         let iV = this.open,
+           lV = VV.effects.some((VV => VV.is(ZV)));
+         iV && VV.docChanged && (iV = iV.map(VV.changes)), VV.selection || kV.some((GV => GV.hasResult() && VV.changes.touchesRange(GV.from, GV.to))) || ! function(VV, GV) {
+           if (VV == GV) return !0;
+ ... (7 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L911-L919` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L628-L630) · [Before (L911-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L911-L919)

```diff
-           const Gk = xG.lastIndex,
-             Qk = kk[Gk],
-             Hk = "'" === Qk || '"' === Qk || "`" === Qk ? JG(kk, Gk).text : "";
-           mk.push({
-             pos: ck,
-             line: hk,
-             literal: "" === Hk ? null : Hk
-           }), ck = Gk
-         }
+         }(kV, this.active) || lV ? iV = BV.build(kV, GV, this.id, iV, FV, lV) : iV && iV.disabled && !kV.some((VV => VV.isPending)) && (iV = null), !iV && kV.every((VV => !VV.isPending)) && kV.some((VV => VV.hasResult())) && (kV = kV.map((VV => VV.hasResult() ? new uV(VV.source,  … [truncated]
+         for (let fV of VV.effects) fV.is(AV) && (iV = iV && iV.setSelected(fV.value, this.id));
+         return kV == this.active && iV == this.open ? this : new mV(kV, this.id, iV)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L921-L924` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L632-L633) · [Before (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L921-L924)

```diff
-       return {
-         code: kk,
-         logCalls: mk,
-         closingBrace: Gk
+       get tooltip() {
+         return this.open ? this.open.tooltip : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L926-L939` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L635-L636) · [Before (L926-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L926-L939)

```diff
-     }
- 
-     function ZG(kk, mk) {
-       const Gk = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Qk=mk,Qk.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
-       var Qk;
-       const hk = [...kk.matchAll(Gk)];
-       if (1 !== hk.length) return;
-       const {
-         index: ck
-       } = hk[0];
-       return {
-         line: kk.slice(0, ck).split("\n").length,
-         index: ck,
-         end: ck + hk[0][0].length
+       get attrs() {
+         return this.open ? this.open.attrs : this.active.length ? DV : CV
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L944-L945` → after: `L645-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L645-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L645-L650) · [Before (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L944-L945)

```diff
-       var Gk;
-       return null === (Gk = ZG(kk, mk)) || void 0 === Gk ? void 0 : Gk.line
+       let FV = {
+         "aria-autocomplete": "list",
+         "aria-haspopup": "listbox",
+         "aria-controls": VV
+       };
+       return GV > -1 && (FV["aria-activedescendant"] = VV + "-" + GV), FV
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L949-L957` → after: `L655-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L655-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L655-L660) · [Before (L949-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L949-L957)

```diff
-       const Gk = ZG(kk.code, mk);
-       if (!Gk) return;
-       const Qk = kk.code.indexOf("\n", kk.code.indexOf("\n", Gk.end) + 1),
-         hk = -1 === Qk ? kk.code.length : Qk;
-       for (const [ck, xk] of kk.closingBrace)
-         if (ck >= Gk.end && ck < hk) return {
-           from: ck,
-           to: xk
-         }
+       if (VV.isUserEvent("input.complete")) {
+         let FV = VV.annotation(LV);
+         if (FV && GV.activateOnCompletion(FV)) return 12
+       }
+       let FV = VV.isUserEvent("input.type");
+       return FV && GV.activateOnTyping ? 5 : FV ? 1 : VV.isUserEvent("delete.backward") ? 2 : VV.selection ? 8 : VV.docChanged ? 16 : 0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L959-L973` → after: `L662-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L662-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L662-L692) · [Before (L959-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L959-L973)

```diff
- 
-     function nG(kk, mk, Gk, Qk) {
-       const hk = new Map;
-       for (const xk of new Set([...Qk, Gk])) {
-         const mk = MG(kk, xk);
-         mk && hk.set(xk, mk)
-       }
-       if (Gk !== Mm.i && !hk.has(Gk)) return;
-       const ck = kk.logCalls.filter((kk => {
-         if (null !== kk.literal && !mk.startsWith(`"${kk.literal}`)) return !1;
-         for (const [mk, Qk] of hk)
-           if (mk !== Gk && kk.pos > Qk.from && kk.pos < Qk.to) return !1;
-         return !0
-       }));
-       return 1 === ck.length ? ck[0].line : void 0
+     class uV {
+       constructor(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.source = VV, this.state = GV, this.explicit = FV
+       }
+       hasResult() {
+         return !1
+       }
+       get isPending() {
+         return 1 == this.state
+       }
+       update(VV, GV) {
+         let FV = EV(VV, GV),
+           kV = this;
+         (8 & FV || 16 & FV && this.touches(VV)) && (kV = new uV(kV.source, 0)), 4 & FV && 0 == kV.state && (kV = new uV(this.source, 1)), kV = kV.updateFor(VV, FV);
+         for (let iV of VV.effects)
+ ... (15 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L975-L979` → after: `L694-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L694-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L694-L723) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L975-L979)

```diff
- 
-     function eG(kk) {
-       var mk;
-       const Gk = kk.runs.at(-1);
-       return "pending" === (null === Gk || void 0 === Gk ? void 0 : Gk.verdict) ? null : null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.id) && void 0 !== mk ? mk : 0
+     class rV extends uV {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         super(VV, 3, GV), this.limit = FV, this.result = kV, this.from = iV, this.to = lV
+       }
+       hasResult() {
+         return !0
+       }
+       updateFor(VV, GV) {
+         var FV;
+         if (!(3 & GV)) return this.map(VV.changes);
+         let kV = this.result;
+         kV.map && !VV.changes.empty && (kV = kV.map(kV, VV.changes));
+         let iV = VV.changes.mapPos(this.from),
+           lV = VV.changes.mapPos(this.to, 1),
+           KV = XV(VV.state);
+         if (KV > lV || !kV || 2 & GV && (XV(VV.startState) == this.from || KV < this.limit)) return new uV(this.source, 4 & GV ? 1 : 0);
+ ... (14 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L983` → after: `L735-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L735-L740) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L983)

```diff
-       return "notStarted" === kk.kind || "notStarted" !== (null === mk || void 0 === mk ? void 0 : mk.verdict) && ("error" === kk.kind || "log" === kk.kind)
+       const FV = GV.completion.apply || GV.completion.label;
+       let kV = VV.state.field(WV).active.find((VV => VV.source == GV.source));
+       return kV instanceof rV && ("string" == typeof FV ? VV.dispatch({
+         ...jV(VV.state, FV, kV.from, kV.to),
+         annotations: LV.of(GV.completion)
+       }) : FV(VV, GV.completion, kV.from, kV.to), !0)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L986-L1000` → after: `L744-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L744-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L744-L756) · [Before (L986-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L986-L1000)

```diff
-     function UG(kk, mk, Gk) {
-       const Qk = (0, Mm.l)(kk.kind);
-       return {
-         line: mk,
-         kind: Qk ? "error" : "log",
-         anchor: Gk,
-         ...void 0 !== kk.callback ? {
-           callback: kk.callback
-         } : {},
-         text: Qk ? (0, cG.c)(kk.text).text : kk.text,
-         raw: kk.text,
-         count: kk.count,
-         lastAt: kk.lastAt,
-         emptyValue: Qk && /\b(?:undefined|null)\b/.test(kk.text),
-         entryIds: [kk.id]
+     function PV(VV) {
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
+       return FV => {
+         let kV = FV.state.field(WV, !1);
+         if (!kV || !kV.open || kV.open.disabled || Date.now() - kV.open.timestamp < FV.state.facet(OV).interactionDelay) return !1;
+         let lV, fV = 1;
+         "page" == GV && (lV = (0, iV.L)(FV, kV.open.tooltip)) && (fV = Math.max(2, Math.floor(lV.dom.offsetHeight / lV.dom.querySelector("li").offsetHeight) - 1));
+         let {
+           length: KV
+         } = kV.open.options, yV = kV.open.selected > -1 ? kV.open.selected + fV * (VV ? 1 : -1) : VV ? 0 : KV - 1;
+         return yV < 0 ? yV = "page" == GV ? 0 : KV - 1 : yV >= KV && (yV = "page" == GV ? KV - 1 : 0), FV.dispatch({
+           effects: AV.of(yV)
+         }), !0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1003-L1005` → after: `L759-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L759-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L759-L765) · [Before (L1003-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1003-L1005)

```diff
- 
-     function gG(kk) {
-       return ("error" === kk.kind ? 2 : 0) + ("line" === kk.anchor ? 1 : 0)
+     const HV = VV => !!VV.state.field(WV, !1) && (VV.dispatch({
+       effects: gV.of(!0)
+     }), !0);
+     class nV {
+       constructor(VV, GV) {
+         this.active = VV, this.context = GV, this.time = Date.now(), this.updates = [], this.done = void 0
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1007-L1033` → after: `L767-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L767-L770) · [Before (L1007-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1007-L1033)

```diff
- 
-     function lG(kk, mk, Gk, Qk) {
-       var hk;
-       const ck = kk.runs.at(-1),
-         xk = null !== (hk = null === ck || void 0 === ck ? void 0 : ck.callbacks) && void 0 !== hk ? hk : [],
-         Hk = new Map,
-         Jk = kk => {
-           const mk = Hk.get(kk.line);
-           Hk.set(kk.line, mk ? function(kk, mk) {
-             const [Gk, Qk] = gG(mk) > gG(kk) || gG(mk) === gG(kk) && mk.lastAt >= kk.lastAt ? [mk, kk] : [kk, mk];
-             return {
-               ...Gk,
-               count: Gk.kind === Qk.kind ? Gk.count + Qk.count : Gk.count,
-               lastAt: Math.max(Gk.lastAt, Qk.lastAt),
-               entryIds: [...Gk.entryIds, ...Qk.entryIds]
-             }
- ... (11 more removed lines; see GitHub link above)
+     const xV = iV.s.fromClass(class {
+         constructor(VV) {
+           this.view = VV, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
+           for (let GV of VV.state.field(WV).active) GV.isPending && this.startQuery(GV)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1035-L1041` → after: `L772-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L772-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L772-L794) · [Before (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1035-L1041)

```diff
-         const kk = Zk.codeBlock && mk === sm.c ? Mm.i : Zk.callback;
-         if (void 0 === kk) continue;
-         if ("log" === Zk.kind) {
-           dk ??= dG(Gk);
-           const mk = nG(dk, Zk.text, kk, xk);
-           void 0 !== mk && Jk(UG(Zk, mk, "line"));
-           continue
+         update(VV) {
+           let GV = VV.state.field(WV),
+             FV = VV.state.facet(OV);
+           if (!VV.selectionSet && !VV.docChanged && VV.startState.field(WV) == GV) return;
+           let kV = VV.transactions.some((VV => {
+             let GV = EV(VV, FV);
+             return 8 & GV || (VV.selection || VV.docChanged) && !(3 & GV)
+           }));
+           for (let KV = 0; KV < this.running.length; KV++) {
+             let GV = this.running[KV];
+             if (kV || GV.context.abortOnDocChange && VV.docChanged || GV.updates.length + VV.transactions.length > 50 && Date.now() - GV.time > 1e3) {
+               for (let VV of GV.context.abortListeners) try {
+                 VV()
+               } catch (fV) {
+                 (0, iV.eb)(this.view.state, fV)
+               }
+ ... (7 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1043-L1266` → after: `L796-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L796-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L796-L810) · [Before (L1043-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1043-L1266)

```diff
-         const hk = kk === Mm.i ? void 0 : jG(Gk, kk);
-         void 0 !== hk && Jk(UG(Zk, hk, "callback"))
-       }
-       return [...Hk.values()].sort(((kk, mk) => kk.line - mk.line))
-     }
- 
-     function pG(kk, mk) {
-       return (0, Jm.y)(lm.e.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${kk}`, mk)
-     }
- 
-     function qG(kk, mk, Gk) {
-       const Qk = document.createElement(kk);
-       return Qk.className = mk, Gk.appendChild(Qk), Qk
-     }
-     class CG {
-       constructor(kk) {
- ... (208 more removed lines; see GitHub link above)
+         startUpdate() {
+           this.debounceUpdate = -1, this.pendingStart = !1;
+           let {
+             state: VV
+           } = this.view, GV = VV.field(WV);
+           for (let FV of GV.active) FV.isPending && !this.running.some((VV => VV.active.source == FV.source)) && this.startQuery(FV);
+           this.running.length && GV.open && GV.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(OV).updateSyncTime))
+         }
+         startQuery(VV) {
+           let {
+             state: GV
+           } = this.view, FV = XV(GV), kV = new fV(GV, FV, VV.explicit, this.view), lV = new nV(VV, kV);
+           this.running.push(lV), Promise.resolve(VV.source(kV)).then((VV => {
+             lV.context.aborted || (lV.done = VV || null, this.scheduleAccept())
+           }), (VV => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1268-L1271` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L812-L813) · [Before (L1268-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1268-L1271)

```diff
-               effects: iG.of(mk === kk ? null : kk)
-             })
-           }, this.uG = this.chips(), this.unsubscribe = Gk.subscribe((() => {
-             this.schedule()
+               effects: YV.of(null)
+             }), (0, iV.eb)(this.view.state, VV)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1274-L1276` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L816-L817) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1274-L1276)

```diff
-         update(mk) {
-           const Gk = mk.state.field(ck);
-           (mk.docChanged || mk.viewportChanged || mk.startState.field(ck) !== Gk) && (this.uG = this.chips()), mk.docChanged && this.schedule(), hk.set(kk, Gk)
+         scheduleAccept() {
+           this.running.every((VV => void 0 !== VV.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(OV).updateSyncTime))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1278` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L819) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1278)

```diff
-         destroy() {
+         accept() {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1280-L1315` → after: `L821-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L821-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L821-L846) · [Before (L1280-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1280-L1315)

```diff
-           window.clearTimeout(null !== (kk = this.timer) && void 0 !== kk ? kk : void 0), this.unsubscribe()
-         }
-         chips() {
-           const {
-             state: kk
-           } = this.view, mk = [... function(kk, mk, Gk) {
-             const Qk = kk.filter(mk).sort(((kk, mk) => gG(mk) - gG(kk) || kk.line - mk.line));
-             return new Set(Qk.slice(0, Gk))
-           }(kk.field(ck).placed, (mk => {
-             const {
-               from: Gk,
-               to: Qk
-             } = kk.doc.line(mk.lineNow);
-             return this.view.mGk.some((kk => kk.from <= Qk && kk.to >= Gk))
-           }), oG)].map((mk => vk.b.widget({
-             widget: new vG(mk, this.toggle),
- ... (20 more removed lines; see GitHub link above)
+           this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
+           let GV = [],
+             FV = this.view.state.facet(OV),
+             kV = this.view.state.field(WV);
+           for (let iV = 0; iV < this.running.length; iV++) {
+             let lV = this.running[iV];
+             if (void 0 === lV.done) continue;
+             if (this.running.splice(iV--, 1), lV.done) {
+               let kV = XV(lV.updates.length ? lV.updates[0].startState : this.view.state),
+                 iV = Math.min(kV, lV.done.from + (lV.active.explicit ? 0 : 1)),
+                 fV = new rV(lV.active.source, lV.active.explicit, iV, lV.done, lV.done.from, null !== (VV = lV.done.to) && void 0 !== VV ? VV : kV);
+               for (let VV of lV.updates) fV = fV.update(VV, FV);
+               if (fV.hasResult()) {
+                 GV.push(fV);
+                 continue
+               }
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1319-L1344` → after: `L850-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L850-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L850-L866) · [Before (L1319-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1319-L1344)

```diff
-         provide: kk => vk.d.uG.of((mk => {
-           var Gk, Qk;
-           return null !== (Gk = null === (Qk = mk.plugin(kk)) || void 0 === Qk ? void 0 : Qk.uG) && void 0 !== Gk ? Gk : vk.b.none
-         }))
-       });
-       return [ck, Jk, (0, vk.x)({
-         class: "cm-codeNotesGutter",
-         markers: kk => {
-           const {
-             doc: mk
-           } = kk.state, Gk = kk.state.field(ck).placed.map((kk => new SG(kk).range(mk.line(kk.lineNow).from)));
-           return Tk.w.of(Gk, !0)
-         },
-         initialSpacer: () => new SG(null),
-         domEventHandlers: {
-           mousedown: (kk, mk, Gk) => {
- ... (10 more removed lines; see GitHub link above)
+         eventHandlers: {
+           blur(VV) {
+             let GV = this.view.state.field(WV, !1);
+             if (GV && GV.tooltip && this.view.state.facet(OV).closeOnBlur) {
+               let FV = GV.open && (0, iV.L)(this.view, GV.open.tooltip);
+               FV && FV.dom.contains(VV.relatedTarget) || setTimeout((() => this.view.dispatch({
+                 effects: YV.of(null)
+               })), 10)
+             }
+           },
+           compositionstart() {
+             this.composing = 1
+           },
+           compositionend() {
+             3 == this.composing && setTimeout((() => this.view.dispatch({
+               effects: gV.of(!1)
+ ... (1 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1347-L1374` → after: `L869-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L869-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L869-L878) · [Before (L1347-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1347-L1374)

```diff
-       })]
-     }
-     var DG = Gk(42581);
- 
-     function aG(kk, mk, Gk) {
-       const Qk = Gk || "\n",
-         hk = kk.getSourceFile(mk);
-       (null === hk || void 0 === hk ? void 0 : hk.text) !== Qk && (hk && kk.deleteFile(mk), kk.createFile(mk, Qk))
-     }
-     const wG = new WeakMap;
- 
-     function EG(kk, mk) {
-       let Gk;
-       const Qk = new Map;
-       return hk => {
-         var ck, xk, Hk;
- ... (12 more removed lines; see GitHub link above)
+       }),
+       sV = "object" == typeof navigator && /Win/.test(navigator.platform),
+       NV = kV.u.highest(iV.l.domEventHandlers({
+         keydown(VV, GV) {
+           let FV = GV.state.field(WV, !1);
+           if (!FV || !FV.open || FV.open.disabled || FV.open.selected < 0 || VV.key.length > 1 || VV.ctrlKey && (!sV || !VV.altKey) || VV.metaKey) return !1;
+           let kV = FV.open.options[FV.open.selected],
+             iV = FV.active.find((VV => VV.source == kV.source)),
+             lV = kV.completion.commitCharacters || iV.result.commitCharacters;
+           return lV && lV.indexOf(VV.key) > -1 && vV(GV, kV), !1
```
