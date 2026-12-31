# Changed — Bundle Modifications Report (Part 072 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `72 / 100` (**373** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/errorLogging.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/errorLogging.js` (120 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50)

#### 42. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2080-L2130` → after: `L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2149) · [Before (L2080-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2080-L2130)

```diff
-           ! function(DD) {
-             ! function(DD) {
-               let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-               const aD = mc(ED);
-               let cD = ac("TTFB"),
-                 mD = Ua(DD, cD, tc, ED.reportAllChanges);
-               Kc((() => {
-                 const kD = oa();
-                 if (kD) {
-                   const TD = kD.responseStart;
-                   cD.value = Math.max(TD - ga(), 0), cD.entries = [kD], mD(!0), Ya((() => {
-                     cD = ac("TTFB", 0, "back-forward-cache", cD.navigationId, cD.navigationInteractionId, cD.navigationURL, ha()), mD = Ua(DD, cD, tc, ED.reportAllChanges), mD(!0)
-                   })), aD && cc(["soft-navigation"], (aD => {
-                     aD.forEach((aD => {
-                       aD.navigationId && (cD = ac("TTFB", 0, "soft-navigation", aD.navigationId, aD.interactionId, aD.name, aD.startTime), cD.entries = [aD], mD = Ua(DD, cD, tc, ED.reportAllChanges), mD(!0))
-                     }))
- ... (35 more removed lines; see GitHub link above)
+           QE((UU => {
```

#### 43. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2153` → after: `L2172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2172) · [Before (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2153)

```diff
-           const aD = null !== (ED = DE("com.grafana.faro.lastNavigationId", ZD)) && void 0 !== ED ? ED : Ja;
+           const aU = null !== (pU = pp("com.grafana.faro.lastNavigationId", wU)) && void 0 !== pU ? pU : Ja;
```

#### 44. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2257` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2286) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2257)

```diff
-         serviceWorkerTime: ic(wD > 0 ? nD - wD : 0),
+         serviceWorkerTime: cc(fU > 0 ? sU - fU : 0),
```

#### 45. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2286-L2289` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2315) · [Before (L2286-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2286-L2289)

```diff
-       } = DD, uD = function() {
-         var DD;
-         return null != (null === (DD = performance.timing) || void 0 === DD ? void 0 : DD.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
-       }();
+       } = UU, vU = ac();
```

#### 46. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2292` → after: `L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2318) · [Before (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2292)

```diff
-         documentParsingTime: ic(uD ? kD - uD : null),
+         documentParsingTime: cc(vU ? XU - vU : null),
```

#### 47. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2296` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2322) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2296)

```diff
-         ttfb: ic(Math.max(sD - (null !== ED && void 0 !== ED ? ED : 0), 0)),
+         ttfb: cc(Math.max(hU - (null !== pU && void 0 !== pU ? pU : 0), 0)),
```

#### 48. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2310` → after: `L2341-L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2341-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2341-L2367) · [Before (L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2310)

```diff
-       return null == DD ? Ja : "number" === typeof DD ? Math.round(DD > 0 ? DD : 0).toString() : DD.toString()
+       return null == UU ? Ja : "number" === typeof UU ? Math.round(UU > 0 ? UU : 0).toString() : UU.toString()
+     }
+ 
+     function Xc(UU) {
+       let pU;
+       const aU = new Promise((UU => {
+         pU = UU
+       }));
+       return new PerformanceObserver((aU => {
+         var EU;
+         const [cU] = aU.getEntries();
+         if (null == cU || gU(cU.name)) return;
+         const XU = cU.toJSON();
+         let dU = gE(null === XU || void 0 === XU ? void 0 : XU.serverTiming);
+         const HU = null !== (EU = pp("com.grafana.faro.lastNavigationId", wU)) && void 0 !== EU ? EU : Ja,
+           sU = Ap(Ap({}, pc(XU)), {}, {
+ ... (11 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2354-L2362` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2440) · [Before (L2354-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2354-L2362)

```diff
-           ! function(DD) {
-             if ("complete" === document.readyState) DD();
-             else {
-               const ED = () => {
-                 "complete" === document.readyState && (DD(), document.removeEventListener("readystatechange", ED))
-               };
-               document.addEventListener("readystatechange", ED)
-             }
-           }(lc((function*() {
+           wE(hc((function*() {
```

#### 50. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2367-L2419` → after: `L2445-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2445-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2445-L2446) · [Before (L2367-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2367-L2419)

```diff
-               } = yield function(DD) {
-                 let ED;
-                 const aD = new Promise((DD => {
-                   ED = DD
-                 }));
-                 return new PerformanceObserver((aD => {
-                   var cD;
-                   const [mD] = aD.getEntries();
-                   if (null == mD || pD(mD.name)) return;
-                   const kD = mD.toJSON();
-                   let TD = Jc(null === kD || void 0 === kD ? void 0 : kD.serverTiming);
-                   const vD = null !== (cD = DE("com.grafana.faro.lastNavigationId", ZD)) && void 0 !== cD ? cD : Ja,
-                     nD = IE(IE({}, Lc(kD)), {}, {
-                       faroNavigationId: VE(),
-                       faroPreviousNavigationId: vD
-                     });
- ... (37 more removed lines; see GitHub link above)
+               } = yield Xc(aU);
+             pU || null == EU || Hc(EU, aU, Dc, UU.config)
```

#### 51. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2438` → after: `L2465-L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2465-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2465-L2470) · [Before (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2438)

```diff
-       return `data-${(DD.startsWith("data-")?DD.slice(5):DD).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
+       return `data-${(UU.startsWith("data-")?UU.slice(5):UU).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
+     }
+ 
+     function Vc(UU) {
+       const pU = Kc(UU);
+       return pU.endsWith("-name") ? `${pU.slice(0,-5)}-timeout` : `${pU}-timeout`
```

#### 52. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2449` → after: `L2481-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2481-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2481-L2485) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2449)

```diff
-       return !Number.isFinite(cD) || cD <= 0 ? (aD(`initialActivityTimeout must be a finite number greater than zero; using ${ED} ms`), ED) : cD > 1e3 ? (aD(`initialActivityTimeout cannot exceed ${gc} ms; clamping to the maximum`), gc) : cD
+       return !Number.isFinite(EU) || EU <= 0 ? (aU(`initialActivityTimeout must be a finite number greater than zero; using ${pU} ms`), pU) : EU > 1e3 ? (aU(`initialActivityTimeout cannot exceed ${Mc} ms; clamping to the maximum`), Mc) : EU
+     }
+ 
+     function Cc(UU) {
+       return Kc(UU).slice(5).replace(/-(.)/g, ((UU, pU) => pU.toUpperCase()))
```

#### 53. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2495-L2507` → after: `L2535-L2555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2535-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2535-L2555) · [Before (L2495-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2495-L2507)

```diff
-       return Tm = new ea, um || (! function(DD) {
-         let {
-           onRequestEnd: ED,
-           onRequestStart: aD
-         } = DD;
-         sm || (sm = window.fetch);
-         window.fetch = function() {
-           var DD, cD;
-           const mD = null !== (DD = gD(arguments[0])) && void 0 !== DD ? DD : "",
-             kD = pD(mD),
-             TD = (null !== (cD = arguments[1]) && void 0 !== cD ? cD : {}).method,
-             vD = VE();
-           return kD || aD({
+       return Pc = new la, zc || (Yc({
+         onRequestStart: UU,
+         onRequestEnd: pU
+       }), uc({
+         onRequestStart: UU,
+         onRequestEnd: pU
+       }), zc = !0), Pc
+     }
+ 
+     function uc(UU) {
+       let {
+         onRequestStart: pU,
+         onRequestEnd: aU
+       } = UU;
+       Ic || (Ic = XMLHttpRequest.prototype.open), XMLHttpRequest.prototype.open = function() {
+         const UU = arguments[1],
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2512` → after: `L2560-L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2560-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2560-L2562) · [Before (L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2512)

```diff
-           }), sm.apply(this, arguments).then((DD => (kD || ED({
+           })
+         })), this.addEventListener("load", (function() {
+           EU || aU({
```

#### 55. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2517-L2573` → after: `L2567-L2615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2567-L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2567-L2615) · [Before (L2517-L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2517-L2573)

```diff
-           }), DD))).catch((DD => {
-             throw kD || ED({
-               url: mD,
-               method: TD,
-               requestId: vD,
-               apiType: mm
-             }), DD
-           }))
-         }
-       }({
-         onRequestStart: DD,
-         onRequestEnd: ED
-       }), function(DD) {
-         let {
-           onRequestStart: ED,
-           onRequestEnd: aD
- ... (41 more removed lines; see GitHub link above)
+           })
+         })), this.addEventListener("error", (function() {
+           EU || aU({
+             url: UU,
+             method: cU,
+             requestId: XU,
+             apiType: Fc
+           })
+         })), this.addEventListener("abort", (function() {
+           EU || aU({
+             url: UU,
+             method: cU,
+             requestId: XU,
+             apiType: Fc
+           })
+         })), Ic.apply(this, arguments)
+ ... (33 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2590-L2592` → after: `L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2632) · [Before (L2590-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2590-L2592)

```diff
-           (function(DD) {
-             return DD.type === ja
-           })(DD) && this.runningRequests.set(DD.request.requestId, DD.request), Dm(DD) && this.runningRequests.delete(DD.request.requestId), Dm(DD) ? this.userAction.getState() === Fm.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = … [truncated]
+           Tc(UU) && this.runningRequests.set(UU.request.requestId, UU.request), fc(UU) && this.runningRequests.delete(UU.request.requestId), fc(UU) ? this.userAction.getState() === Gc.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2636` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2676) · [Before (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2636)

```diff
-           const kD = null !== (ED = null === (aD = mD.userActionsInstrumentation) || void 0 === aD ? void 0 : aD.dataAttributeName) && void 0 !== ED ? ED : Uc,
+           const XU = null !== (pU = null === (aU = cU.userActionsInstrumentation) || void 0 === aU ? void 0 : aU.dataAttributeName) && void 0 !== pU ? pU : Ac,
```

#### 58. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2639-L2655` → after: `L2679-L2680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2679-L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2679-L2680) · [Before (L2639-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2639-L2655)

```diff
-           const vD = function(DD, ED) {
-               let aD = DD;
-               for (; aD;) {
-                 if (aD.hasAttribute(ED)) return aD;
-                 aD = aD.parentElement
-               }
-               return null
-             }(TD, Zc(kD)),
-             nD = function(DD, ED) {
-               if (!DD) return;
-               const aD = function(DD) {
-                   return Zc(DD).slice(5).replace(/-(.)/g, ((DD, ED) => ED.toUpperCase()))
-                 }(ED),
-                 cD = DD.dataset;
-               for (const mD in cD)
-                 if (mD === aD) return cD[mD]
- ... (1 more removed lines; see GitHub link above)
+           const HU = jc(dU, Kc(XU)),
+             sU = Qc(HU, XU);
```

#### 59. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2657-L2663` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2682) · [Before (L2657-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2657-L2663)

```diff
-           const sD = function(DD, ED) {
-             const aD = DD.getAttribute(function(DD) {
-               const ED = Zc(DD);
-               return ED.endsWith("-name") ? `${ED.slice(0,-5)}-timeout` : `${ED}-timeout`
-             }(ED));
-             return null === aD ? void 0 : Number(aD)
-           }(vD, kD);
+           const hU = ec(HU, XU);
```

#### 60. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2709` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2750) · [Before (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2709)

```diff
-           super(), this.name = ED, this.attributes = kD, this.id = VE(), this.trigger = cD, this.parentId = null !== aD && void 0 !== aD ? aD : this.id, this.trackUserActionsExcludeItem = TD, this.importance = vD, this._pushEvent = nD, this._itemBuffer = new Wm, this._transports  … [truncated]
+           super(), this.name = pU, this.attributes = XU, this.id = Tp(), this.trigger = EU, this.parentId = null !== aU && void 0 !== aU ? aU : this.id, this.trackUserActionsExcludeItem = dU, this.importance = HU, this._pushEvent = sU, this._itemBuffer = new yc, this._transports  … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2730-L2732` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2771) · [Before (L2730-L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2730-L2732)

```diff
-             if (function(DD, ED) {
-                 return (null === ED || void 0 === ED ? void 0 : ED(DD)) || "measurement" === DD.type && "web-vitals" === DD.payload.type
-               }(DD, this.trackUserActionsExcludeItem)) return void this._transports.execute(DD);
+             if (oc(UU, this.trackUserActionsExcludeItem)) return void this._transports.execute(UU);
```

#### 62. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2823-L2826` → after: `L2911-L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2911-L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L2911-L2914) · [Before (L2823-L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2823-L2826)

```diff
-           inactivityMs: null !== (aD = null === ED || void 0 === ED ? void 0 : ED.inactivityMs) && void 0 !== aD ? aD : 100,
-           drainTimeoutMs: null !== (cD = null === ED || void 0 === ED ? void 0 : ED.drainTimeoutMs) && void 0 !== cD ? cD : 1e4,
-           isOperationStart: null !== (mD = null === ED || void 0 === ED ? void 0 : ED.isOperationStart) && void 0 !== mD ? mD : () => {},
-           isOperationEnd: null !== (kD = null === ED || void 0 === ED ? void 0 : ED.isOperationEnd) && void 0 !== kD ? kD : () => {}
+           inactivityMs: null !== (aU = null === pU || void 0 === pU ? void 0 : pU.inactivityMs) && void 0 !== aU ? aU : 100,
+           drainTimeoutMs: null !== (EU = null === pU || void 0 === pU ? void 0 : pU.drainTimeoutMs) && void 0 !== EU ? EU : 1e4,
+           isOperationStart: null !== (cU = null === pU || void 0 === pU ? void 0 : pU.isOperationStart) && void 0 !== cU ? cU : () => {},
+           isOperationEnd: null !== (XU = null === pU || void 0 === pU ? void 0 : pU.isOperationEnd) && void 0 !== XU ? XU : () => {}
```

#### 63. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2889-L2926` → after: `L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3016) · [Before (L2889-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2889-L2926)

```diff
-           aD = function() {
-             function DD(DD, ED) {
-               const aD = null !== ED && void 0 !== ED ? ED : location.href;
-               aD !== qm && (rm.notify({
-                 type: "url-change",
-                 from: qm,
-                 to: aD,
-                 trigger: DD
-               }), qm = aD)
-             }
-             if (rm || (rm = new ea, qm = location.href), !xm)
-               if ("navigation" in window && "NavigateEvent" in window) {
-                 om = ED => {
-                   try {
-                     const aD = null === ED || void 0 === ED ? void 0 : ED.destination;
-                     (null === aD || void 0 === aD ? void 0 : aD.sameDocument) && "string" === typeof aD.url && DD("navigate", aD.url)
- ... (22 more removed lines; see GitHub link above)
+           aU = bX(),
```

#### 64. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2942-L2947` → after: `L3032-L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3032-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3032-L3033) · [Before (L2942-L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2942-L2947)

```diff
-           isOperationStart: DD => function(DD) {
-             return DD.type === ja
-           }(DD) ? DD.request.requestId : void 0,
-           isOperationEnd: DD => function(DD) {
-             return DD.type === Va
-           }(DD) ? DD.request.requestId : void 0
+           isOperationStart: UU => pX(UU) ? UU.request.requestId : void 0,
+           isOperationEnd: UU => aX(UU) ? UU.request.requestId : void 0
```

#### 65. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2972` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3058) · [Before (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2972)

```diff
-     var fm = aD(11202);
+     var TX = aU(11352);
```

#### 66. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2996-L3000` → after: `L3082-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3082-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3082-L3086) · [Before (L2996-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L2996-L3000)

```diff
-             name: null !== cD && void 0 !== cD ? cD : Ja,
-             version: null !== mD && void 0 !== mD ? mD : Ja,
-             os: `${null!==kD&&void 0!==kD?kD:Ja} ${null!==TD&&void 0!==TD?TD:Ja}`,
-             userAgent: null !== aD && void 0 !== aD ? aD : Ja,
-             language: null !== vD && void 0 !== vD ? vD : Ja,
+             name: null !== EU && void 0 !== EU ? EU : Ja,
+             version: null !== cU && void 0 !== cU ? cU : Ja,
+             os: `${null!==XU&&void 0!==XU?XU:Ja} ${null!==dU&&void 0!==dU?dU:Ja}`,
+             userAgent: null !== aU && void 0 !== aU ? aU : Ja,
+             language: null !== HU && void 0 !== HU ? HU : Ja,
```

#### 67. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3002` → after: `L3088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3088) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3002)

```diff
-             brands: null !== sD && void 0 !== sD ? sD : Ja,
+             brands: null !== hU && void 0 !== hU ? hU : Ja,
```

#### 68. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3023` → after: `L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3109) · [Before (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3023)

```diff
-         id: null !== (ED = null === (aD = FD.config) || void 0 === aD || null === (aD = aD.sessionTracking) || void 0 === aD || null === (cD = aD.generateSessionId) || void 0 === cD ? void 0 : cD.call(aD)) && void 0 !== ED ? ED : VE(),
+         id: null !== (pU = null === (aU = VU.config) || void 0 === aU || null === (aU = aU.sessionTracking) || void 0 === aU || null === (EU = aU.generateSessionId) || void 0 === EU ? void 0 : EU.call(aU)) && void 0 !== pU ? pU : Tp(),
```

#### 69. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3100` → after: `L3186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3186) · [Before (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3100)

```diff
-         return this.unpatchedConsole[null !== (ED = this.options.level) && void 0 !== ED ? ED : ba.DEBUG]("New event", ak([DD]))
+         return this.unpatchedConsole[null !== (pU = this.options.level) && void 0 !== pU ? pU : Ra.DEBUG]("New event", BX([UU]))
```

#### 70. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3169` → after: `L3318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3318) · [Before (L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3169)

```diff
-                 const uD = Math.min(null !== (TD = ID.retryAfterMs) && void 0 !== TD ? TD : DD.options.retry.initialBackoffMs * Math.pow(DD.options.retry.backoffMultiplier, kD - 1), DD.options.retry.maxBackoffMs);
+                 const vU = Math.min(null !== (dU = DU.retryAfterMs) && void 0 !== dU ? dU : UU.options.retry.initialBackoffMs * Math.pow(UU.options.retry.backoffMultiplier, XU - 1), UU.options.retry.maxBackoffMs);
```

#### 71. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3260-L3268` → after: `L3409-L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3409-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3409-L3419) · [Before (L3260-L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3260-L3268)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if ({}.hasOwnProperty.call(DD, cD)) {
-             if (ED.includes(cD)) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU = {};
+       for (var EU in UU)
+         if ({}.hasOwnProperty.call(UU, EU)) {
+           if (pU.includes(EU)) continue;
+           aU[EU] = UU[EU]
+         } return aU
+     }
+ 
+     function JX(UU, pU) {
+       if (null == UU) return {};
+       var aU, EU, cU = tX(UU, pU);
```

#### 72. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3319-L3321` → after: `L3474-L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3474-L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3474-L3476) · [Before (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3319-L3321)

```diff
-         super(), this.options = DD, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = aa, this.pendingCustomSends = 0, this.getNow = null !== (ED = DD.getNow) && void 0 !== ED ? ED : Date.now, this.requestTimeoutMs = null !== (aD = DD.requestTimeoutMs) && void 0 … [truncated]
-           bufferSize: null !== (mD = DD.bufferSize) && void 0 !== mD ? mD : 30,
-           concurrency: null !== (kD = DD.concurrency) && void 0 !== kD ? kD : 5,
+         super(), this.options = UU, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = sa, this.pendingCustomSends = 0, this.getNow = null !== (pU = UU.getNow) && void 0 !== pU ? pU : Date.now, this.requestTimeoutMs = null !== (aU = UU.requestTimeoutMs) && void 0 … [truncated]
+           bufferSize: null !== (cU = UU.bufferSize) && void 0 !== cU ? cU : 30,
+           concurrency: null !== (XU = UU.concurrency) && void 0 !== XU ? XU : 5,
```

#### 73. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3323-L3326` → after: `L3478-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3478-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3478-L3481) · [Before (L3323-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3323-L3326)

```diff
-             maxAttempts: null !== (TD = null === (vD = DD.retry) || void 0 === vD ? void 0 : vD.maxAttempts) && void 0 !== TD ? TD : 3,
-             initialBackoffMs: null !== (nD = null !== (sD = null === (ID = DD.retry) || void 0 === ID ? void 0 : ID.initialBackoffMs) && void 0 !== sD ? sD : DD.defaultRateLimitBackoffMs) && void 0 !== nD ? nD : 1e3,
-             maxBackoffMs: null !== (uD = null === (yD = DD.retry) || void 0 === yD ? void 0 : yD.maxBackoffMs) && void 0 !== uD ? uD : 3e4,
-             backoffMultiplier: null !== (SD = null === (CD = DD.retry) || void 0 === CD ? void 0 : CD.backoffMultiplier) && void 0 !== SD ? SD : 2
+             maxAttempts: null !== (dU = null === (HU = UU.retry) || void 0 === HU ? void 0 : HU.maxAttempts) && void 0 !== dU ? dU : 3,
+             initialBackoffMs: null !== (sU = null !== (hU = null === (DU = UU.retry) || void 0 === DU ? void 0 : DU.initialBackoffMs) && void 0 !== hU ? hU : UU.defaultRateLimitBackoffMs) && void 0 !== sU ? sU : 1e3,
+             maxBackoffMs: null !== (vU = null === (AU = UU.retry) || void 0 === AU ? void 0 : AU.maxBackoffMs) && void 0 !== vU ? vU : 3e4,
+             backoffMultiplier: null !== (nU = null === (MU = UU.retry) || void 0 === MU ? void 0 : MU.backoffMultiplier) && void 0 !== nU ? nU : 2
```

#### 74. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3329` → after: `L3484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3484) · [Before (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3329)

```diff
-           getRandom: null !== (FD = DD.getRandom) && void 0 !== FD ? FD : Math.random,
+           getRandom: null !== (KU = UU.getRandom) && void 0 !== KU ? KU : Math.random,
```

#### 75. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3331` → after: `L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3486) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3331)

```diff
-             this.logDebug(`Retrying failed request after ${DD}ms. Attempt ${ED}.`)
+             this.logDebug(`Retrying failed request after ${UU}ms. Attempt ${pU}.`)
```

#### 76. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3334-L3335` → after: `L3489-L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3489-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3489-L3490) · [Before (L3334-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3334-L3335)

```diff
-           size: null !== (jD = DD.bufferSize) && void 0 !== jD ? jD : 30,
-           concurrency: null !== (VD = DD.concurrency) && void 0 !== VD ? VD : 5
+           size: null !== (VU = UU.bufferSize) && void 0 !== VU ? VU : 30,
+           concurrency: null !== (bU = UU.concurrency) && void 0 !== bU ? bU : 5
```

#### 77. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3410` → after: `L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3565) · [Before (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3410)

```diff
-         return [this.options.url].concat(null !== (DD = this.config.ignoreUrls) && void 0 !== DD ? DD : [])
+         return [this.options.url].concat(null !== (UU = this.config.ignoreUrls) && void 0 !== UU ? UU : [])
```

#### 78. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3422` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3577) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3422)

```diff
-             vD = null !== (cD = ED.options.requestOptions) && void 0 !== cD ? cD : {},
+             HU = null !== (EU = pU.options.requestOptions) && void 0 !== EU ? EU : {},
```

#### 79. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3435-L3437` → after: `L3590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3590) · [Before (L3435-L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3435-L3437)

```diff
-             FD = function(DD) {
-               return "undefined" === typeof TextEncoder ? DD.length : (new TextEncoder).encode(DD).byteLength
-             }(TD);
+             KU = pd(dU);
```

#### 80. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3566` → after: `L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3719) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3566)

```diff
-           return Number.isFinite(DD) ? DD : Number.POSITIVE_INFINITY
+           return Number.isFinite(UU) ? UU : Number.POSITIVE_INFINITY
```

#### 81. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3569-L3630` → after: `L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3722) · [Before (L3569-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3569-L3630)

```diff
-           cD = function(DD, ED) {
-             const aD = mk.exec(DD);
-             if (aD) {
-               const [, DD, ED, cD, mD, kD, TD, vD] = aD;
-               return Ik({
-                 weekday: vk.indexOf(DD),
-                 day: Number(ED),
-                 month: sk.indexOf(cD),
-                 year: Number(mD),
-                 hour: Number(kD),
-                 minute: Number(TD),
-                 second: Number(vD)
-               })
-             }
-             const cD = kk.exec(DD);
-             if (cD) {
- ... (46 more removed lines; see GitHub link above)
+           EU = eX(pU, aU);
```

#### 82. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3722` → after: `L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3814) · [Before (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3722)

```diff
-         DD.error(`${aD.prefix}\n`, ...cD)
+         UU.error(`${aU.prefix}\n`, ...EU)
```

#### 83. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3725` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3817) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3725)

```diff
-         DD.warn(`${aD.prefix}\n`, ...cD)
+         UU.warn(`${aU.prefix}\n`, ...EU)
```

#### 84. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3728` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3820) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3728)

```diff
-         DD.info(`${aD.prefix}\n`, ...cD)
+         UU.info(`${aU.prefix}\n`, ...EU)
```

#### 85. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3731` → after: `L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3823) · [Before (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3731)

```diff
-         DD.debug(`${aD.prefix}\n`, ...cD)
+         UU.debug(`${aU.prefix}\n`, ...EU)
```

#### 86. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3766` → after: `L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3858) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3766)

```diff
-         dataAttributeName: Zc(null !== (aD = null === (mD = DD.userActionsInstrumentation) || void 0 === mD ? void 0 : mD.dataAttributeName) && void 0 !== aD ? aD : Uc),
+         dataAttributeName: Kc(null !== (aU = null === (cU = UU.userActionsInstrumentation) || void 0 === cU ? void 0 : cU.dataAttributeName) && void 0 !== aU ? aU : Ac),
```

#### 87. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3785` → after: `L3877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3877) · [Before (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3785)

```diff
-         ignoreUrls: [...null !== (vD = DD.ignoreUrls) && void 0 !== vD ? vD : [], ...MD ? [MD] : [], /\/collect(?:\/[\w]*)?$/],
+         ignoreUrls: [...null !== (HU = UU.ignoreUrls) && void 0 !== HU ? HU : [], ...WU ? [WU] : [], /\/collect(?:\/[\w]*)?$/],
```

#### 88. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3811` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3903) · [Before (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3811)

```diff
-       } = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.pageTracking) && void 0 !== ED ? ED : {}, TD = [Um, pm, Nk({
+       } = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.pageTracking) && void 0 !== pU ? pU : {}, dU = [lX, RX, Hd({
```

#### 89. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3814` → after: `L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3906) · [Before (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3814)

```diff
-       }), ...null !== (aD = DD.metas) && void 0 !== aD ? aD : [], Zm];
+       }), ...null !== (aU = UU.metas) && void 0 !== aU ? aU : [], PX];
```

#### 90. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3826` → after: `L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3918) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3826)

```diff
-         session: IE(IE({}, null !== (cD = null === aD || void 0 === aD ? void 0 : aD.session) && void 0 !== cD ? cD : {}), {}, {
+         session: Ap(Ap({}, null !== (EU = null === aU || void 0 === aU ? void 0 : aU.session) && void 0 !== EU ? EU : {}), {}, {
```

#### 91. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3843-L3872` → after: `L3935-L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3935-L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L3935-L4022) · [Before (L3843-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3843-L3872)

```diff
-     function Lk(DD) {
-       const ED = `__faroBundleId_${DD}`,
-         aD = null === ID || void 0 === ID ? void 0 : ID[ED];
-       if ("string" === typeof aD && "" !== aD) return aD;
-       const cD = "undefined" !== typeof window ? window[ED] : void 0;
-       return "string" === typeof cD && "" !== cD ? cD : void 0
-     }
- 
-     function xk(DD) {
-       var ED, aD;
-       const cD = DD.config.app.name,
-         mD = cD ? function(DD) {
-           return null === ID || void 0 === ID ? void 0 : ID[`__faroGitHash_${DD}`]
-         }(cD) : void 0,
-         kD = {
-           sdk: {
- ... (14 more removed lines; see GitHub link above)
+     function rd(UU, pU, aU) {
+       let EU, cU = [],
+         XU = [],
+         dU = [],
+         HU = 0,
+         sU = 0;
+       const hU = () => cU.reduce(((UU, pU) => Object.assign(UU, ZU(pU) ? pU() : pU)), {}),
+         DU = () => {
+           if (XU.length) {
+             const UU = hU();
+             XU.forEach((pU => pU(UU)))
+           }
+         };
+       return {
+         add: function() {
+           for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
+ ... (72 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3874` → after: `L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4024) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3874)

```diff
-         this.signalBuffer = [], this.itemLimit = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.itemLimit) && void 0 !== aD ? aD : 50, this.sendTimeout = null !== (cD = null === ED || void 0 === ED ? void 0 : ED.sendTimeout) && void 0 !== cD ? cD : 250, this.paused = ( … [truncated]
+         this.signalBuffer = [], this.itemLimit = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.itemLimit) && void 0 !== aU ? aU : 50, this.sendTimeout = null !== (EU = null === pU || void 0 === pU ? void 0 : pU.sendTimeout) && void 0 !== EU ? EU : 250, this.paused = ( … [truncated]
```

#### 93. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3916-L3923` → after: `L4066-L4083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4066-L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4066-L4083) · [Before (L3916-L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3916-L3923)

```diff
-         let ED = DD;
-         for (const cD of TD) {
-           const DD = ED.map(cD).filter(Boolean);
-           if (0 === DD.length) return [];
-           ED = fk(DD, aD)
-         }
-         return ED
-       };
+           let pU = UU;
+           for (const EU of dU) {
+             const UU = pU.map(EU).filter(Boolean);
+             if (0 === UU.length) return [];
+             pU = Rd(UU, aU)
+           }
+           return pU
+         },
+         sU = UU => {
+           var EU;
+           if ((null === (EU = aU.batching) || void 0 === EU ? void 0 : EU.enabled) && XU.every((UU => UU.isBatched()))) return;
+           const [cU] = HU([UU]);
+           if (void 0 !== cU)
+             for (const HU of XU) {
+               var dU;
+               pU.debug(`Transporting item using ${HU.name}\n`, cU), HU.isBatched() ? (null === (dU = aU.batching) || void 0 === dU ? void 0 : dU.enabled) || HU.send([cU]) : HU.send(cU)
+ ... (2 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3928` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4088) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3928)

```diff
-           for (const cD of kD) ED.debug(`Transporting item using ${cD.name}\n`, aD), cD.isBatched() && cD.send(aD)
+           for (const EU of XU) pU.debug(`Transporting item using ${EU.name}\n`, aU), EU.isBatched() && EU.send(aU)
```

#### 95. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3939` → after: `L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4099) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3939)

```diff
-             ED.debug(`Adding "${mD.name}" transport`), kD.some((DD => DD === mD)) ? ED.warn(`Transport ${mD.name} is already added`) : (mD.unpatchedConsole = DD, mD.internalLogger = ED, mD.config = aD, mD.metas = cD, kD.push(mD))
+             pU.debug(`Adding "${cU.name}" transport`), XU.some((UU => UU === cU)) ? pU.warn(`Transport ${cU.name} is already added`) : (cU.unpatchedConsole = UU, cU.internalLogger = pU, cU.config = aU, cU.metas = EU, XU.push(cU))
```

#### 96. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3964-L3973` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4124) · [Before (L3964-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3964-L3973)

```diff
-             (null === (mD = aD.batching) || void 0 === mD ? void 0 : mD.enabled) && (null === nD || void 0 === nD || nD.addItem(DD)), (DD => {
-               var cD;
-               if ((null === (cD = aD.batching) || void 0 === cD ? void 0 : cD.enabled) && kD.every((DD => DD.isBatched()))) return;
-               const [mD] = vD([DD]);
-               if (void 0 !== mD)
-                 for (const vD of kD) {
-                   var TD;
-                   ED.debug(`Transporting item using ${vD.name}\n`, mD), vD.isBatched() ? (null === (TD = aD.batching) || void 0 === TD ? void 0 : TD.enabled) || vD.send([mD]) : vD.send(mD)
-                 }
-             })(DD)
+             (null === (pU = aU.batching) || void 0 === pU ? void 0 : pU.enabled) && (null === hU || void 0 === hU || hU.addItem(UU)), sU(UU)
```

#### 97. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3984-L3985` → after: `L4135-L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4135-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4135-L4136) · [Before (L3984-L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L3984-L3985)

```diff
-             ED.debug(`Removing "${DD.name}" transport`);
-             const aD = kD.indexOf(DD); - 1 !== aD ? kD.splice(aD, 1) : ED.warn(`Transport "${DD.name}" is not added`)
+             pU.debug(`Removing "${UU.name}" transport`);
+             const aU = XU.indexOf(UU); - 1 !== aU ? XU.splice(aU, 1) : pU.warn(`Transport "${UU.name}" is not added`)
```

#### 98. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4010` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4161) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4010)

```diff
-       return lk = null !== (ED = DD.unpatchedConsole) && void 0 !== ED ? ED : lk, lk
+       return Fd = null !== (pU = UU.unpatchedConsole) && void 0 !== pU ? pU : Fd, Fd
```

#### 99. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4030` → after: `L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4238) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4030)

```diff
-       Yk = null !== (vD = aD.parseStacktrace) && void 0 !== vD ? vD : Yk;
+       Id = null !== (HU = aU.parseStacktrace) && void 0 !== HU ? HU : Id;
```

#### 100. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4032` → after: `L4240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4240) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4032)

```diff
-           ED.debug("Changing stacktrace parser"), Yk = null !== DD && void 0 !== DD ? DD : Yk
+           pU.debug("Changing stacktrace parser"), Id = null !== UU && void 0 !== UU ? UU : Id
```

#### 101. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4053-L4061` → after: `L4261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4261) · [Before (L4053-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4053-L4061)

```diff
-           if (! function(DD, ED) {
-               const {
-                 message: aD,
-                 name: cD,
-                 stack: mD
-               } = ED;
-               return kD = DD, TD = aD + " " + cD + " " + mD, kD.some((DD => MD(DD) ? TD.includes(DD) : !!TD.match(DD)));
-               var kD, TD
-             }(ID, null !== jD && void 0 !== jD ? jD : DD)) try {
+           if (!Nd(DU, null !== VU && void 0 !== VU ? VU : UU)) try {
```

#### 102. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4064-L4070` → after: `L4264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4264) · [Before (L4064-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4064-L4070)

```diff
-             const ID = RE(OE(OE({}, function(DD) {
-                 let ED = DD.cause;
-                 XD(ED) ? ED = DD.cause.toString() : null !== ED && (tD(DD.cause) || HD(DD.cause)) ? ED = JE(DD.cause) : null != ED && (ED = DD.cause.toString());
-                 return null == ED ? {} : {
-                   cause: ED
-                 }
-               }(null !== jD && void 0 !== jD ? jD : DD)), null !== SD && void 0 !== SD ? SD : {})),
+             const DU = jp(ca(ca({}, Yd(null !== VU && void 0 !== VU ? VU : UU)), null !== nU && void 0 !== nU ? nU : {})),
```

#### 103. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4088` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4282) · [Before (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4088)

```diff
-             sD = null !== (bD = sD) && void 0 !== bD ? bD : DD.stack ? null === Yk || void 0 === Yk ? void 0 : Yk(DD).frames : void 0, (null === sD || void 0 === sD ? void 0 : sD.length) && (MD.stacktrace = {
+             hU = null !== (rU = hU) && void 0 !== rU ? rU : UU.stack ? null === Id || void 0 === Id ? void 0 : Id(UU).frames : void 0, (null === hU || void 0 === hU ? void 0 : hU.length) && (fU.stacktrace = {
```

#### 104. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4117-L4118` → after: `L4311-L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4311-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4311-L4338) · [Before (L4117-L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4117-L4118)

```diff
-     function Zk(DD, ED, aD, cD, mD) {
-       ED.debug("Initializing API");
+     function Yd(UU) {
+       let pU = UU.cause;
+       return GU(pU) ? pU = UU.cause.toString() : null !== pU && (IU(UU.cause) || xU(UU.cause)) ? pU = ip(UU.cause) : null != pU && (pU = UU.cause.toString()), null == pU ? {} : {
+         cause: pU
+       }
+     }
+ 
+     function Nd(UU, pU) {
+       const {
+         message: aU,
+         name: EU,
+         stack: cU
+       } = pU;
+       return XU = aU + " " + EU + " " + cU, UU.some((UU => qU(UU) ? XU.includes(UU) : !!XU.match(UU)));
+       var XU
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4120` → after: `L4340-L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4340-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4340-L4342) · [Before (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4120)

```diff
-       const TD = function(DD) {
+       const hU = null !== (HU = aU.logArgsSerializer) && void 0 !== HU ? HU : Sa;
+       return {
+         pushLog: function(UU) {
```

#### 106. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4122-L4126` → after: `L4344-L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4344-L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4344-L4450) · [Before (L4122-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4122-L4126)

```diff
-             transports: ED,
-             internalLogger: aD,
-             config: cD,
-             pushEvent: mD
-           } = DD;
+             context: HU,
+             level: DU,
+             skipDedupe: vU,
+             spanContext: AU,
+             timestampOverwriteMs: nU
+           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           try {
+             if (!Jp(EU).shouldCapture()) return;
+             const MU = jp(HU),
+               KU = {
+                 message: hU(UU),
+                 level: null !== DU && void 0 !== DU ? DU : "log",
+                 context: kU(MU) ? void 0 : MU,
+                 timestamp: nU ? Cp(nU) : bp(),
+                 trace: AU ? {
+                   trace_id: AU.traceId,
+ ... (91 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4128-L4153` → after: `L4452-L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4452-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4452-L4517) · [Before (L4128-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4128-L4153)

```diff
-           const TD = null === (kD = cD.userActionsInstrumentation) || void 0 === kD ? void 0 : kD.excludeItem;
-           let vD;
-           const nD = () => vD;
-           return {
-             startUserAction: (DD, cD, kD) => {
-               if (void 0 === nD()) {
-                 const aD = new wm({
-                   name: DD,
-                   transports: ED,
-                   attributes: cD,
-                   trigger: (null === kD || void 0 === kD ? void 0 : kD.triggerName) || "faroApiCall",
-                   importance: (null === kD || void 0 === kD ? void 0 : kD.importance) || bm.Normal,
-                   trackUserActionsExcludeItem: TD,
-                   pushEvent: mD
-                 });
-                 return aD.filter((DD => [3, 2].includes(DD))).first().subscribe((() => {
- ... (10 more removed lines; see GitHub link above)
+           const cU = null === aU || void 0 === aU ? void 0 : aU.overrides,
+             XU = cU ? {
+               overrides: ca(ca({}, null === pU || void 0 === pU || null === (EU = pU.session) || void 0 === EU ? void 0 : EU.overrides), cU)
+             } : {};
+           pU && dU.remove(pU), pU = {
+             session: ca(ca({}, kU(UU) ? void 0 : UU), XU)
+           }, dU.add(pU)
+         },
+         hU = (UU, pU) => {
+           Jp(dU).notifySessionUpdate({
+             type: "replace",
+             session: UU,
+             overrides: null === pU || void 0 === pU ? void 0 : pU.overrides
+           }), sU(UU, pU)
+         },
+         DU = () => dU.value.session,
+ ... (50 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4155` → after: `L4519-L4540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4519-L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4519-L4540) · [Before (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4155)

```diff
-         }({
+         },
+         isOTELInitialized: () => !!XU,
+         pushTraces: UU => {
+           try {
+             if (!Jp(EU).shouldCapture()) return;
+             const aU = {
+               type: "trace",
+               payload: UU,
+               meta: Cd(EU)
+             };
+             pU.debug("Pushing trace\n", aU), cU.execute(aU)
+           } catch (aU) {
+             pU.error("Error pushing trace\n", aU)
+           }
+         }
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4168-L4200` → after: `L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4553) · [Before (L4168-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4168-L4200)

```diff
-         vD = function(DD, ED, aD, cD, mD) {
-           let kD;
-           return ED.debug("Initializing traces API"), {
-             getOTEL: () => kD,
-             getTraceContext: () => {
-               const DD = null === kD || void 0 === kD ? void 0 : kD.trace.getSpanContext(kD.context.active());
-               return DD ? {
-                 trace_id: DD.traceId,
-                 span_id: DD.spanId
-               } : void 0
-             },
-             initOTEL: (DD, aD) => {
-               ED.debug("Initializing OpenTelemetry"), kD = {
-                 trace: DD,
-                 context: aD
-               }
- ... (17 more removed lines; see GitHub link above)
+         HU = jd(0, pU, 0, EU, cU),
```

#### 110. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4210-L4428` → after: `L4563-L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4563-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4563-L4589) · [Before (L4210-L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4210-L4428)

```diff
-         sD = function(DD) {
-           let {
-             internalLogger: ED,
-             config: aD,
-             metas: cD,
-             transports: mD,
-             tracesApi: kD,
-             userActionsApi: TD
-           } = DD, vD = null;
-           return {
-             pushEvent: function(DD, nD, sD) {
-               let {
-                 skipDedupe: ID,
-                 spanContext: uD,
-                 timestampOverwriteMs: yD,
-                 customPayloadTransformer: SD = DD => DD
- ... (203 more removed lines; see GitHub link above)
+         hU = Bd(sU);
+       return XU = hU.pushEvent, ca(ca(ca(ca(ca(ca(ca({}, HU), ud(sU)), Sd(sU)), Ld(sU)), Gd(sU)), hU), dU)
+     }
+ 
+     function Qd(UU, pU, aU, EU, cU, XU) {
+       pU.debug("Initializing instrumentations");
+       const dU = [];
+       return {
+         add: function() {
+           pU.debug("Adding instrumentations");
+           for (var HU = arguments.length, sU = new Array(HU), hU = 0; hU < HU; hU++) sU[hU] = arguments[hU];
+           sU.forEach((HU => {
+             pU.debug(`Adding "${HU.name}" instrumentation`), dU.some((UU => UU.name === HU.name)) ? pU.warn(`Instrumentation ${HU.name} is already added`) : (HU.unpatchedConsole = UU, HU.internalLogger = pU, HU.config = aU, HU.metas = EU, HU.transports = cU, HU.api = XU, dU.push( … [truncated]
+           }))
+         },
+         get instrumentations() {
+ ... (11 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4430` → after: `L4591-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4591-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4591-L4595) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4430)

```diff
-       }(nD)), sD), TD)
+       }
+     }
+ 
+     function td(UU) {
+       UU.instrumentations.add(...UU.config.instrumentations)
```

#### 112. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4438-L4492` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4603) · [Before (L4438-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4438-L4492)

```diff
-       const cD = function(DD, ED) {
-           let aD, cD = [],
-             mD = [],
-             kD = [],
-             TD = 0,
-             vD = 0;
-           const nD = () => cD.reduce(((DD, ED) => Object.assign(DD, KD(ED) ? ED() : ED)), {}),
-             sD = () => {
-               if (mD.length) {
-                 const DD = nD();
-                 mD.forEach((ED => ED(DD)))
-               }
-             };
-           return {
-             add: function() {
-               for (var DD = arguments.length, aD = new Array(DD), mD = 0; mD < DD; mD++) aD[mD] = arguments[mD];
- ... (39 more removed lines; see GitHub link above)
+       const EU = rd(0, aU),
```

#### 113. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4495-L4528` → after: `L4606-L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4606-L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4606-L4607) · [Before (L4495-L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4495-L4528)

```diff
-         TD = function(DD, ED, aD, cD, mD, kD) {
-           ED.debug("Initializing instrumentations");
-           const TD = [];
-           return {
-             add: function() {
-               ED.debug("Adding instrumentations");
-               for (var vD = arguments.length, nD = new Array(vD), sD = 0; sD < vD; sD++) nD[sD] = arguments[sD];
-               nD.forEach((vD => {
-                 ED.debug(`Adding "${vD.name}" instrumentation`), TD.some((DD => DD.name === vD.name)) ? ED.warn(`Instrumentation ${vD.name} is already added`) : (vD.unpatchedConsole = DD, vD.internalLogger = ED, vD.config = aD, vD.metas = cD, vD.transports = mD, vD.api = kD, TD.p … [truncated]
-               }))
-             },
-             get instrumentations() {
-               return [...TD]
-             },
-             remove: function() {
-               ED.debug("Removing instrumentations");
- ... (18 more removed lines; see GitHub link above)
+         dU = bU(pU, aU, UU, EU, cU, XU, Qd(pU, aU, UU, EU, cU, XU));
+       return Wd(dU), zd(dU), td(dU), dU
```

#### 114. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4536` → after: `L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4615) · [Before (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4536)

```diff
-   11202: function(DD, ED, aD) {
+   11352: function(UU, pU, aU) {
```

#### 115. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4593` → after: `L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4677) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4593)

```diff
-           if (typeof DD === sD) return DD = DD.replace(/^\s\s*/, ""), typeof ED === vD ? DD : DD.substring(0, 500)
+           if (typeof UU === hU) return UU = UU.replace(/^\s\s*/, ""), typeof pU === HU ? UU : UU.substring(0, 500)
```

#### 116. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4601` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4685) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4601)

```diff
-                 for (mD = 0; mD < SD.length; mD++) ID = sD[++cD], typeof(vD = SD[mD]) === nD && vD.length > 0 ? 2 === vD.length ? typeof vD[1] == TD ? this[vD[0]] = vD[1].call(this, ID) : this[vD[0]] = vD[1] : 3 === vD.length ? typeof vD[1] !== TD || vD[1].exec && vD[1].test ? th … [truncated]
+                 for (cU = 0; cU < nU.length; cU++) DU = hU[++EU], typeof(HU = nU[cU]) === sU && HU.length > 0 ? 2 === HU.length ? typeof HU[1] == dU ? this[HU[0]] = HU[1].call(this, DU) : this[HU[0]] = HU[1] : 3 === HU.length ? typeof HU[1] !== dU || HU[1].exec && HU[1].test ? th … [truncated]
```

#### 117. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4609-L4610` → after: `L4693-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L4693-L4694) · [Before (L4609-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L4609-L4610)

```diff
-                 if (OD(ED[aD][cD], DD)) return "?" === aD ? kD : aD
-             } else if (OD(ED[aD], DD)) return "?" === aD ? kD : aD;
+                 if (OU(pU[aU][EU], UU)) return "?" === aU ? XU : aU
+             } else if (OU(pU[aU], UU)) return "?" === aU ? XU : aU;
```

#### 118. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L5324-L5328` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L5408) · [Before (L5324-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L5324-L5328)

```diff
-             WD = ED ? function(DD, ED) {
-               var aD = {};
-               for (var cD in DD) ED[cD] && ED[cD].length % 2 === 0 ? aD[cD] = ED[cD].concat(DD[cD]) : aD[cD] = DD[cD];
-               return aD
-             }(mE, ED) : mE,
+             TU = pU ? mU(Xp, pU) : Xp,
```

#### 119. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L5339` → after: `L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L5419) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L5339)

```diff
-           }, this.bV = function() {
+           }, this.KV = function() {
```

#### 120. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L5349` → after: `L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/errorLogging.js#L5429) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/errorLogging.js#L5349)

```diff
-               engine: this.bV(),
+               engine: this.KV(),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/fa-renderer.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/fa-renderer.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741)

#### 1. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1)

```diff
- /*! For license information please see 1snwdh.fa-renderer.98b85851.chunk.js.LICENSE.txt */
+ /*! For license information please see emduab.fa-renderer.642e4be2.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L5)

```diff
-   11299: (DD, ED, aD) => {
+   11440: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L9-L10)

```diff
-     var cD = aD(11293),
-       mD = aD(8768),
+     var EU = aU(11438),
+       cU = aU(8846),
```

#### 4. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L12)

```diff
-       TD = aD(70);
+       dU = aU(76);
```

#### 5. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L21-L33` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L29) · [Before (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L21-L33)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != typeof DD || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != typeof cD) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == typeof ED ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = WU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 6. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L65-L92` → after: `L98-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L98-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L98-L118) · [Before (L65-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L65-L92)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
- ... (12 more removed lines; see GitHub link above)
+       if (null == UU) return {};
+       var aU, EU, cU = CU(UU, pU);
+       if (Object.getOwnPropertySymbols) {
+         var XU = Object.getOwnPropertySymbols(UU);
+         for (EU = 0; EU < XU.length; EU++) aU = XU[EU], -1 === pU.indexOf(aU) && {}.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
+       }
+       return cU
+     }
+ 
+     function CU(UU, pU) {
+       if (null == UU) return {};
+       var aU = {};
+       for (var EU in UU)
+         if ({}.hasOwnProperty.call(UU, EU)) {
+           if (-1 !== pU.indexOf(EU)) continue;
+           aU[EU] = UU[EU]
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L96-L102` → after: `L122-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L122-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L122-L138) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L96-L102)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return vD(DD)
-       }(DD) || function(DD) {
-         if ("undefined" != typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || CD(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return hU(UU) || vU(UU) || lU(UU) || MU()
+     }
+ 
+     function fU(UU, pU) {
+       if ("object" != typeof UU || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != typeof EU) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
+     }
+ 
+     function WU(UU) {
+       var pU = fU(UU, "string");
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L122` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L158) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L122)

```diff
-       var jD = aD(11303);
+       var FU = aU(11443);
```

#### 9. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L158-L172` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L194) · [Before (L158-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L158-L172)

```diff
-         ND = function(DD, ED) {
-           for (var aD = uD(DD.split("-"), 2), cD = aD[0], mD = aD[1], kD = uD(ED.split("-"), 2), TD = kD[0], vD = kD[1], nD = cD.split("."), sD = TD.split("."), ID = 0; ID < Math.max(nD.length, sD.length); ID++) {
-             var yD = nD[ID] || "0",
-               SD = sD[ID] || "0",
-               CD = parseInt(yD, 10),
-               FD = parseInt(SD, 10);
-             if (CD !== FD) return CD > FD
-           }
-           for (var jD = 0; jD < Math.max(nD.length, sD.length); jD++) {
-             var VD = nD[jD] || "0",
-               eD = sD[jD] || "0";
-             if (VD !== eD && VD.length !== eD.length) return VD.length < eD.length
-           }
-           return !(mD && !vD)
-         }(FD, "7.0.0"),
+         qU = IU(RU, "7.0.0"),
```

#### 10. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L193` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L215) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L193)

```diff
-         return GD[DD] ? DD : null
+         return lU[UU] ? UU : null
```

#### 11. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L200` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L238) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L200)

```diff
-       return ED = DD, (ED -= 0) === ED ? DD : (DD = DD.replace(/[\-_\s]+(.)?/g, (function(DD, ED) {
+       return pU = UU, (pU -= 0) === pU ? UU : (UU = UU.replace(/[\-_\s]+(.)?/g, (function(UU, pU) {
```

#### 12. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L212` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L255) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L212)

```diff
-       return DD && "object" === SD(DD) && DD.prefix && DD.iconName && DD.icon ? DD : cD.parse.icon ? cD.parse.icon(DD) : null === DD ? null : DD && "object" === SD(DD) && DD.prefix && DD.iconName ? DD : Array.isArray(DD) && 2 === DD.length ? {
+       return UU && "object" === qU(UU) && UU.prefix && UU.iconName && UU.icon ? UU : EU.parse.icon ? EU.parse.icon(UU) : null === UU ? null : UU && "object" === qU(UU) && UU.prefix && UU.iconName ? UU : Array.isArray(UU) && 2 === UU.length ? {
```

#### 13. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L273-L276` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L316) · [Before (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L273-L276)

```diff
-         if (!eD) return function() {
-           var DD;
-           !WD && console && "function" === typeof console.error && (DD = console).error.apply(DD, arguments)
-         }("Could not find icon", SD), null;
+         if (!KU) return BU("Could not find icon", vU), null;
```

#### 14. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L337` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L377) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L337)

```diff
-                 return mD.startsWith("webkit") ? DD[(aD = mD, aD.charAt(0).toUpperCase() + aD.slice(1))] = kD : DD[mD] = kD, DD
+                 return cU.startsWith("webkit") ? UU[(aU = cU, aU.charAt(0).toUpperCase() + aU.slice(1))] = XU : UU[cU] = XU, UU
```

#### 15. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L341` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L381) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L341)

```diff
-               0 === ED.indexOf("aria-") || 0 === ED.indexOf("data-") ? DD.attrs[ED.toLowerCase()] = cD : DD.attrs[eD(ED)] = cD
+               0 === pU.indexOf("aria-") || 0 === pU.indexOf("data-") ? UU.attrs[pU.toLowerCase()] = EU : UU.attrs[ZU(pU)] = EU
```

#### 16. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L349-L365` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L389) · [Before (L349-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L349-L365)

```diff
-         nD = function(DD, ED) {
-           if (null == DD) return {};
-           var aD, cD, mD = function(DD, ED) {
-             if (null == DD) return {};
-             var aD = {};
-             for (var cD in DD)
-               if ({}.hasOwnProperty.call(DD, cD)) {
-                 if (-1 !== ED.indexOf(cD)) continue;
-                 aD[cD] = DD[cD]
-               } return aD
-           }(DD, ED);
-           if (Object.getOwnPropertySymbols) {
-             var kD = Object.getOwnPropertySymbols(DD);
-             for (cD = 0; cD < kD.length; cD++) aD = kD[cD], -1 === ED.indexOf(aD) && {}.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
-           }
-           return mD
- ... (1 more removed lines; see GitHub link above)
+         sU = bU(EU, xU);
```

#### 17. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L369-L370` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L393-L394) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L369-L370)

```diff
-   8770: (DD, ED, aD) => {
-     var cD = aD(8775);
+   8855: (UU, pU, aU) => {
+     var EU = aU(8862);
```

#### 18. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L413-L414` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L437-L438) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L413-L414)

```diff
-   8768: (DD, ED, aD) => {
-     DD.exports = aD(8770)()
+   8846: (UU, pU, aU) => {
+     UU.exports = aU(8855)()
```

#### 19. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L416` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L440) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L416)

```diff
-   8775: DD => {
+   8862: UU => {
```

#### 20. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L419` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L443) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L419)

```diff
-   11293: (DD, ED, aD) => {
+   11438: (UU, pU, aU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L514-L541` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L593) · [Before (L514-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L514-L541)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
- ... (12 more removed lines; see GitHub link above)
+       return cU(UU) || AU(UU, pU) || WU(UU, pU) || nU()
```

#### 22. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L545-L551` → after: `L597-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L597-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L597-L608) · [Before (L545-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L545-L551)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return cD(DD)
-       }(DD) || function(DD) {
-         if ("undefined" != typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || SD(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return XU(UU) || vU(UU) || WU(UU) || MU()
+     }
+ 
+     function rU(UU, pU) {
+       if ("object" != typeof UU || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != typeof EU) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 23. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L555-L565` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L612-L613) · [Before (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L555-L565)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != typeof DD || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != typeof cD) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == typeof ED ? ED : ED + ""
+       var pU = rU(UU, "string");
+       return "symbol" == typeof pU ? pU : pU + ""
```

#### 24. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1290-L1295` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1347) · [Before (L1290-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1290-L1295)

```diff
-           mD = function(DD) {
-             return "" === DD || "false" !== DD && ("true" === DD || DD)
-           }(function(DD) {
-             var ED = PD.querySelector("script[" + DD + "]");
-             if (ED) return ED.getAttribute(DD)
-           }(aD));
+           cU = wp(mp(aU));
```

#### 25. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1400-L1411` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1504) · [Before (L1400-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1400-L1411)

```diff
-       zE.autoAddCss && !Da && (! function(DD) {
-         if (DD && tD) {
-           var ED = PD.createElement("style");
-           ED.setAttribute("type", "text/css"), ED.innerHTML = DD;
-           for (var aD = PD.head.childNodes, cD = null, mD = aD.length - 1; mD > -1; mD--) {
-             var kD = aD[mD],
-               TD = (kD.tagName || "").toUpperCase();
-             ["STYLE", "LINK"].indexOf(TD) > -1 && (cD = kD)
-           }
-           PD.head.insertBefore(ED, cD)
-         }
-       }(dE()), Da = !0)
+       pa.autoAddCss && !Va && (Xa(Ka()), Va = !0)
```

#### 26. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1450-L1454` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1543) · [Before (L1450-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1450-L1454)

```diff
-       return "string" === typeof DD ? gE(DD) : "<".concat(ED, " ").concat(function(DD) {
-         return Object.keys(DD || {}).reduce((function(ED, aD) {
-           return ED + "".concat(aD, '="').concat(gE(DD[aD]), '" ')
-         }), "").trim()
-       }(cD), ">").concat(kD.map(na).join(""), "</").concat(ED, ">")
+       return "string" === typeof UU ? ha(UU) : "<".concat(pU, " ").concat(Da(EU), ">").concat(XU.map(la).join(""), "</").concat(pU, ">")
```

#### 27. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1465-L1475` → after: `L1554-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1554-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1554-L1565) · [Before (L1465-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1465-L1475)

```diff
-     var Ia = function(DD, ED, aD, cD) {
-       var mD, kD, TD, vD = Object.keys(DD),
-         nD = vD.length,
-         sD = void 0 !== cD ? function(DD, ED) {
-           return function(aD, cD, mD, kD) {
-             return DD.call(ED, aD, cD, mD, kD)
-           }
-         }(ED, cD) : ED;
-       for (void 0 === aD ? (mD = 1, TD = DD[vD[0]]) : (mD = 0, TD = aD); mD < nD; mD++) TD = sD(TD, DD[kD = vD[mD]], kD, DD);
-       return TD
-     };
+     var Fa = function(UU, pU) {
+         return function(aU, EU, cU, XU) {
+           return UU.call(pU, aU, EU, cU, XU)
+         }
+       },
+       Pa = function(UU, pU, aU, EU) {
+         var cU, XU, dU, HU = Object.keys(UU),
+           sU = HU.length,
+           hU = void 0 !== EU ? Fa(pU, EU) : pU;
+         for (void 0 === aU ? (cU = 1, dU = UU[HU[0]]) : (cU = 0, dU = aU); cU < sU; cU++) dU = hU(dU, UU[XU = HU[cU]], XU, UU);
+         return dU
+       };
```

#### 28. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1586` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1700) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1586)

```diff
-         aD = void 0 === ED ? rD : ED,
+         aU = void 0 === pU ? jU : pU,
```

#### 29. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1590` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1704) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1590)

```diff
-         kD = DD in ma.styles ? DD : null;
+         XU = UU in Ta.styles ? UU : null;
```

#### 30. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1615-L1636` → after: `L1741-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1741-L1742) · [Before (L1615-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1615-L1636)

```diff
-         ID = function(DD) {
-           var ED = rD,
-             aD = ja.reduce((function(DD, ED) {
-               return DD[ED] = "".concat(zE.cssPrefix, "-").concat(ED), DD
-             }), {});
-           return OD.forEach((function(cD) {
-             (DD.includes(aD[cD]) || DD.some((function(DD) {
-               return Va[cD].includes(DD)
-             }))) && (ED = cD)
-           })), ED
-         }(mD),
-         uD = nD(nD({}, function(DD) {
-           var ED = [],
-             aD = null;
-           return DD.forEach((function(DD) {
-             var cD = Pa(zE.cssPrefix, DD);
- ... (6 more removed lines; see GitHub link above)
+         sU = ma(cU),
+         hU = VU(VU({}, Oa(XU)), {}, {
```

#### 31. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1641-L1667` → after: `L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1747) · [Before (L1641-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1641-L1667)

```diff
-       return nD(nD(nD({}, uD), function(DD) {
-         var ED = DD.values,
-           aD = DD.family,
-           cD = DD.canonical,
-           mD = DD.givenPrefix,
-           kD = void 0 === mD ? "" : mD,
-           TD = DD.styles,
-           vD = void 0 === TD ? {} : TD,
-           nD = DD.config,
-           sD = void 0 === nD ? {} : nD,
-           ID = aD === qD,
-           uD = ED.includes("fa-duotone") || ED.includes("fad"),
-           yD = "duotone" === sD.familyDefault,
-           SD = "fad" === cD.prefix || "fa-duotone" === cD.prefix;
-         !ID && (uD || yD || SD) && (cD.prefix = "fad");
-         (ED.includes("fa-brands") || ED.includes("fab")) && (cD.prefix = "fab");
- ... (11 more removed lines; see GitHub link above)
+       return VU(VU(VU({}, hU), dE({
```

#### 32. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1674-L1688` → after: `L1754-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1754-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1754-L1769) · [Before (L1674-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1674-L1688)

```diff
-       })), function(DD, ED, aD) {
-         var cD = aD.prefix,
-           mD = aD.iconName;
-         if (DD || !cD || !mD) return {
-           prefix: cD,
-           iconName: mD
-         };
-         var kD = "fa" === ED ? Ha(mD) : {},
-           TD = Ka(cD, mD);
-         mD = kD.iconName || TD || mD, "far" !== (cD = kD.prefix || cD) || Ca.far || !Ca.fas || zE.autoFetchSvg || (cD = "fas");
-         return {
-           prefix: cD,
-           iconName: mD
-         }
-       }(aD, cD, uD))
+       })), EE(aU, EU, hU))
+     }
+ 
+     function EE(UU, pU, aU) {
+       var EU = aU.prefix,
+         cU = aU.iconName;
+       if (UU || !EU || !cU) return {
+         prefix: EU,
+         iconName: cU
+       };
+       var XU = "fa" === pU ? ka(cU) : {},
+         dU = ya(EU, cU);
+       return cU = XU.iconName || dU || cU, "far" !== (EU = XU.prefix || EU) || za.far || !za.fas || pa.autoFetchSvg || (EU = "fas"), {
+         prefix: EU,
+         iconName: cU
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1699-L1706` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1803-L1804) · [Before (L1699-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1699-L1706)

```diff
-         return function(DD, ED, aD) {
-           return ED && mD(DD.prototype, ED), aD && mD(DD, aD), Object.defineProperty(DD, "prototype", {
-             writable: !1
-           }), DD
-         }((function DD() {
-           ! function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, DD), this.definitions = {}
+         return sU((function UU() {
+           dU(this, UU), this.definitions = {}
```

#### 34. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1834` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L1932) · [Before (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1834)

```diff
-           ED = void 0 === DD ? PD : DD;
+           pU = void 0 === UU ? uU : UU;
```

#### 35. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1871` → after: `L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2020) · [Before (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1871)

```diff
-         SD = cD.found ? cD : aD,
+         AU = EU.found ? EU : aU,
```

#### 36. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1889-L1893` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2038) · [Before (L1889-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1889-L1893)

```diff
-       (function(DD) {
-         return ["aria-label", "aria-labelledby", "title", "role"].some((function(ED) {
-           return ED in DD
-         }))
-       })(ID.attributes) || ID.attributes["aria-hidden"] || (VD.attributes["aria-hidden"] = "true"), yD && (VD.attributes[jE] = "");
+       qE(hU.attributes) || hU.attributes["aria-hidden"] || (bU.attributes["aria-hidden"] = "true"), vU && (bU.attributes[Rp] = "");
```

#### 37. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1913-L1954` → after: `L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2058) · [Before (L1913-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1913-L1954)

```diff
-       return eD.children = WD, eD.attributes = wD, vD ? function(DD) {
-         var ED = DD.prefix,
-           aD = DD.iconName,
-           cD = DD.children,
-           mD = DD.attributes,
-           kD = DD.symbol,
-           TD = !0 === kD ? "".concat(ED, "-").concat(zE.cssPrefix, "-").concat(aD) : kD;
-         return [{
-           tag: "svg",
-           attributes: {
-             style: "display: none;"
-           },
-           children: [{
-             tag: "symbol",
-             attributes: nD(nD({}, mD), {}, {
-               id: TD
- ... (26 more removed lines; see GitHub link above)
+       return CU.children = TU, CU.attributes = fU, HU ? WE(CU) : fE(CU)
```

#### 38. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1970-L1980` → after: `L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2074) · [Before (L1970-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L1970-L1980)

```diff
-       OE(mD) && (ID.transform = function(DD) {
-         var ED = DD.transform,
-           aD = DD.width,
-           cD = void 0 === aD ? 16 : aD,
-           mD = DD.height,
-           kD = void 0 === mD ? 16 : mD,
-           TD = DD.startCentered,
-           vD = void 0 !== TD && TD,
-           nD = "";
-         return nD += vD && KD ? "translate(".concat(ED.x / lE - cD / 2, "em, ").concat(ED.y / lE - kD / 2, "em) ") : vD ? "translate(calc(-50% + ".concat(ED.x / lE, "em), calc(-50% + ").concat(ED.y / lE, "em)) ") : "translate(".concat(ED.x / lE, "em, ").concat(ED.y / lE, "em) "), … [truncated]
-       }({
+       Aa(cU) && (hU.transform = Ma({
```

#### 39. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2048-L2050` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2162) · [Before (L2048-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2048-L2050)

```diff
-         ! function(DD, ED) {
-           AE || zE.showMissingIcons || !DD || console.error('Icon with name "'.concat(DD, '" and prefix "').concat(ED, '" is missing.'))
-         }(DD, ED), cD(nD(nD({}, cc), {}, {
+         xE(UU, pU), EU(VU(VU({}, ZE), {}, {
```

#### 40. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2056` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2168) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2056)

```diff
-       Tc = zE.measurePerformance && GD && GD.mark && GD.measure ? GD : {
+       uE = pa.measurePerformance && NU && NU.mark && NU.measure ? NU : {
```

#### 41. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2086` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2204) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2086)

```diff
-         aD = void 0 === ED ? "svg" === DD.tag ? yc : Sc : ED;
+         aU = void 0 === pU ? "svg" === UU.tag ? jE : eE : pU;
```

#### 42. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2104-L2107` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2227) · [Before (L2104-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2104-L2107)

```diff
-             var aD = PD.createComment(function(DD) {
-               var ED = " ".concat(DD.outerHTML, " ");
-               return "".concat(ED, "Font Awesome fontawesome.com ")
-             }(ED));
+             var aU = uU.createComment(tE(pU));
```

#### 43. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2137` → after: `L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2257) · [Before (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2137)

```diff
-       var aD = "function" === typeof ED ? ED : Ic;
+       var aU = "function" === typeof pU ? pU : GE;
```

#### 44. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2162` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2282) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2162)

```diff
-           aD = void 0 === ED ? Ic : ED,
+           aU = void 0 === pU ? GE : pU,
```

#### 45. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2164` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2284) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2164)

```diff
-           mD = void 0 === cD ? Ic : cD,
+           cU = void 0 === EU ? GE : EU,
```

#### 46. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2166` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2286) · [Before (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2166)

```diff
-           TD = void 0 === kD ? Ic : kD,
+           dU = void 0 === XU ? GE : XU,
```

#### 47. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2168` → after: `L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2288) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2168)

```diff
-           nD = void 0 === vD ? PD : vD;
+           sU = void 0 === HU ? uU : HU;
```

#### 48. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2174-L2178` → after: `L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2294) · [Before (L2174-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2174-L2178)

```diff
-                 if ("class" === DD.attributeName && function(DD) {
-                     var ED = DD.getAttribute ? DD.getAttribute(eE) : null,
-                       aD = DD.getAttribute ? DD.getAttribute(bE) : null;
-                     return ED && aD
-                   }(DD.target)) {
+                 if ("class" === UU.attributeName && iE(UU.target)) {
```

#### 49. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2212-L2216` → after: `L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2345) · [Before (L2212-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2212-L2216)

```diff
-         TD = function(DD) {
-           return UE(DD.attributes).reduce((function(DD, ED) {
-             return "class" !== DD.name && "style" !== DD.name && (DD[ED.name] = ED.value), DD
-           }), {})
-         }(DD),
+         dU = ac(UU),
```

#### 50. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2218-L2227` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2347) · [Before (L2218-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2218-L2227)

```diff
-         sD = ED.styleParser ? function(DD) {
-           var ED = DD.getAttribute("style"),
-             aD = [];
-           return ED && (aD = ED.split(";").reduce((function(DD, ED) {
-             var aD = ED.split(":"),
-               cD = aD[0],
-               mD = aD.slice(1);
-             return cD && mD.length > 0 && (DD[cD] = mD.join(":").trim()), DD
-           }), {})), aD
-         }(DD) : [];
+         sU = pU.styleParser ? Uc(UU) : [];
```

#### 51. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2307` → after: `L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2427) · [Before (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2307)

```diff
-           cD = void 0 === aD ? hE : aD,
+           EU = void 0 === aU ? ca : aU,
```

#### 52. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2359` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2479) · [Before (L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2359)

```diff
-                 cD = (ED || {}).icon ? ED : Ya(ED || {}),
+                 EU = (pU || {}).icon ? pU : KE(pU || {}),
```

#### 53. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2361` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2481) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2361)

```diff
-               return mD && (mD = (mD || {}).icon ? mD : Ya(mD || {})), DD(cD, nD(nD({}, aD), {}, {
+               return cU && (cU = (cU || {}).icon ? cU : KE(cU || {})), UU(EU, VU(VU({}, aU), {}, {
```

#### 54. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2378` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2498) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2378)

```diff
-               aD = void 0 === ED ? PD : ED,
+               aU = void 0 === pU ? uU : pU,
```

#### 55. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2481-L2506` → after: `L2601-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2601-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2601-L2611) · [Before (L2481-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2481-L2506)

```diff
-                     content: DD,
-                     params: ED
-                   }),
-                   function(DD) {
-                     var ED = DD.content,
-                       aD = DD.extra,
-                       cD = nD(nD({}, aD.attributes), {}, {
-                         class: aD.classes.join(" ")
-                       }),
-                       mD = ZE(aD.styles);
-                     mD.length > 0 && (cD.style = mD);
-                     var kD = [];
-                     return kD.push({
-                       tag: "span",
-                       attributes: cD,
-                       children: [ED]
- ... (10 more removed lines; see GitHub link above)
+                   content: UU,
+                   params: pU
+                 }), FE({
+                   content: UU.toString(),
+                   title: EU,
+                   extra: {
+                     attributes: HU,
+                     styles: hU,
+                     classes: ["".concat(pa.cssPrefix, "-layers-counter")].concat(CU(XU))
+                   }
+                 })
```

#### 56. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2518` → after: `L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2623) · [Before (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2518)

```diff
-                 cD = void 0 === aD ? hE : aD,
+                 EU = void 0 === aU ? ca : aU,
```

#### 57. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2722-L2730` → after: `L2847-L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2847-L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2847-L2848) · [Before (L2722-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2722-L2730)

```diff
-             CD = function(DD, ED) {
-               var aD = DD.replace(/^['"]|['"]$/g, "").toLowerCase(),
-                 cD = parseInt(ED),
-                 mD = isNaN(cD) ? "normal" : cD;
-               return (oc[aD] || {})[mD] || Lc[aD]
-             }(vD, uD),
-             FD = function(DD) {
-               return ua(ID(DD.replace(Jc, ""))[0] || "")
-             }(SD),
+             AU = Tc(HU, hU),
+             nU = Cc(vU),
```

#### 58. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2732-L2739` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2850) · [Before (L2732-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2732-L2739)

```diff
-             VD = function(DD) {
-               var ED = DD.getPropertyValue("font-feature-settings").includes("ss01"),
-                 aD = DD.getPropertyValue("content").replace(Jc, ""),
-                 cD = aD.codePointAt(0),
-                 mD = cD >= Rc[0] && cD <= Rc[1],
-                 kD = 2 === aD.length && aD[0] === aD[1];
-               return mD || kD || ED
-             }(TD),
+             KU = rc(dU),
```

#### 59. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2743-L2753` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2854) · [Before (L2743-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2743-L2753)

```diff
-             var WD = function(DD) {
-               var ED = Ma[DD],
-                 aD = ta("fas", DD);
-               return ED || (aD ? {
-                 prefix: "fas",
-                 iconName: aD
-               } : null) || {
-                 prefix: null,
-                 iconName: null
-               }
-             }(FD);
+             var rU = oa(nU);
```

#### 60. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2821` → after: `L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L2922) · [Before (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2821)

```diff
-           return DD.includes("(") ? DD : DD.split(",").map((function(DD) {
+           return UU.includes("(") ? UU : UU.split(",").map((function(UU) {
```

#### 61. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2914` → after: `L3015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L3015) · [Before (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L2914)

```diff
-               aD = void 0 === ED ? PD : ED;
+               aU = void 0 === pU ? uU : pU;
```

#### 62. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L3054-L3073` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R3155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L3155) · [Before (L3054-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L3054-L3073)

```diff
-               SD = function(DD) {
-                 var ED = DD.transform,
-                   aD = DD.containerWidth,
-                   cD = DD.iconWidth,
-                   mD = {
-                     transform: "translate(".concat(aD / 2, " 256)")
-                   },
-                   kD = "translate(".concat(32 * ED.x, ", ").concat(32 * ED.y, ") "),
-                   TD = "scale(".concat(ED.size / 16 * (ED.flipX ? -1 : 1), ", ").concat(ED.size / 16 * (ED.flipY ? -1 : 1), ") "),
-                   vD = "rotate(".concat(ED.rotate, " 0 0)");
-                 return {
-                   outer: mD,
-                   inner: {
-                     transform: "".concat(kD, " ").concat(TD, " ").concat(vD)
-                   },
-                   path: {
- ... (4 more removed lines; see GitHub link above)
+               AU = na({
```

#### 63. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L3280` → after: `L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R3362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/fa-renderer.js#L3362) · [Before (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/fa-renderer.js#L3280)

```diff
-   11303: DD => {
+   11443: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365)

#### 1. `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L2` → after: `L2-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365) · [After (L2-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L2-L6) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L2)

```diff
-   (() => {
+   function UU(UU) {
+     for (let pU = 3; pU < UU.length; pU += 4)
+       if (0 !== UU[pU]) return !0;
+     return !1
+   }(() => {
```

#### 2. `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L7` → after: `L11-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365) · [After (L11-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L11-L118) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L7)

```diff
-         cD = {};
+         EU = {},
+         cU = function(UU) {
+           return 500 * Math.pow(2, UU) * (.75 + .5 * Math.random())
+         },
+         XU = function(UU) {
+           return (403 === UU.status || 429 === UU.status || UU.status >= 500) && UU.headers.has("cf-ray")
+         },
+         dU = __webpack_require__.miniCssF;
+       dU && (__webpack_require__.miniCssF = function(UU) {
+         return dU(UU) + (aU.hasOwnProperty(UU) ? "?" + aU[UU] : "")
+       });
+       var HU = {},
+         sU = [],
+         hU = null,
+         DU = 0;
+ 
+ ... (92 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L15-L23` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L126) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L15-L23)

```diff
-             if (ED.message = "Loading chunk " + mD + " failed after 4 retries.\n(" + TD + ")", ED.request = TD, aD[mD] = "cache-bust=" + Date.now(), setTimeout((function() {
-                 delete cD[mD]
-               }), 0), "CSS_CHUNK_LOAD_FAILED" === ED.code) {
-               var vD = __webpack_require__.miniCssF(mD);
-               ED.message = ED.message.replace("Loading chunk", "Loading CSS chunk").replace(TD, vD), ED.request = vD, "function" === typeof reportError ? reportError(ED) : console.error(ED);
-               var nD = [];
-               return __webpack_require__.f.j(mD, nD), Promise.all(nD)
-             }
-             throw ED
+             return pU.message = "Loading chunk " + XU + " failed after 4 retries.\n(" + HU + ")", pU.request = HU, rU(XU, pU)
```

#### 4. `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L28` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L131) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L28)

```diff
-               var ED = "cache-bust=" + Date.now();
+               var pU = AU();
```

#### 5. `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L30-L32` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L133) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L30-L32)

```diff
-             }), function(DD) {
-               return 500 * Math.pow(2, DD)
-             }(ED))
+             }), cU(pU))
```

#### 6. `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L57` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L158) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L57)

```diff
-                 aD(null !== (DD = cD.error) && void 0 !== DD ? DD : new Error("the picture did not encode"))
+                 aU(null !== (UU = EU.error) && void 0 !== UU ? UU : new Error("the picture did not encode"))
```

#### 7. `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L81-L85` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L182) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L81-L85)

```diff
-             nD = null !== mD && function(DD) {
-               for (let ED = 3; ED < DD.length; ED += 4)
-                 if (0 !== DD[ED]) return !0;
-               return !1
-             }(mD.pixels) ? await mD.encode() : null;
+             hU = null !== XU && UU(XU.pixels) ? await XU.encode() : null;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/frameDebug.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/frameDebug.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084)

#### 1. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L4)

```diff
-   66261: (DD, ED, aD) => {
+   66648: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L17-L27` → after: `L17-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L17-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L17-L37) · [Before (L17-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L17-L27)

```diff
-     var cD = aD(8578),
-       mD = aD(8568),
-       kD = aD(13752),
-       TD = aD(2381),
-       vD = aD(8345),
-       nD = aD(1415),
-       sD = aD(1407),
-       ID = aD(1729),
-       uD = aD(1723),
-       yD = aD(28),
-       SD = aD(45150);
+     var EU = aU(8673),
+       cU = aU(8662),
+       XU = aU(13939),
+       dU = aU(2387),
+       HU = aU(8471),
+       sU = aU(1436),
+       hU = aU(1428),
+       DU = aU(1787),
+       vU = aU(1784),
+       AU = aU(31),
+       nU = aU(45303);
+ 
+     function MU(UU, pU) {
+       const aU = (0, DU.f)(UU),
+         EU = [`loaf split: render start ${UU.renderStart>0?`${Math.round(UU.renderStart-UU.startTime)} ms`:"none"}, first UI event ${null===aU?"none":`${aU} ms`}, scripts (start ms type)`];
+       for (const cU of (0, DU.n)(UU, pU, 40)) {
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L33-L43` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L43-L45) · [Before (L33-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L33-L43)

```diff
-         for (const mD of function(DD, ED) {
-             const aD = (0, ID.d)(DD),
-               cD = [`loaf split: render start ${DD.renderStart>0?`${Math.round(DD.renderStart-DD.startTime)} ms`:"none"}, first UI event ${null===aD?"none":`${aD} ms`}, scripts (start ms type)`];
-             for (const mD of (0, ID.l)(DD, ED, 40)) {
-               const DD = `${cD[cD.length-1]}, ${mD}`;
-               DD.length <= 340 ? cD[cD.length - 1] = DD : cD.push(`loaf split: ${mD}`)
-             }
-             return cD
-           }(DD, ED)) this.log(mD);
-         const aD = `loaf press (frame at ${Math.round(DD.startTime)} ms)`,
-           cD = new ID.b(DD, (DD => {
+         for (const cU of MU(UU, pU)) this.log(cU);
+         const aU = `loaf press (frame at ${Math.round(UU.startTime)} ms)`,
+           EU = new DU.d(UU, (UU => {
```

#### 4. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L45-L46` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L47-L48) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L45-L46)

```diff
-               this.log(`${aD}: ${DD}`)
-             })), 0 === DD.length ? this.log(`${aD}: none reported yet`) : DD.length > 6 && this.log(`${aD}: ${DD.length-6} more`)
+               this.log(`${aU}: ${UU}`)
+             })), 0 === UU.length ? this.log(`${aU}: none reported yet`) : UU.length > 6 && this.log(`${aU}: ${UU.length-6} more`)
```

#### 5. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L67-L71` → after: `L69-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L69-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L69-L75) · [Before (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L67-L71)

```diff
-       return function(DD) {
-         if (DD.length <= 70) return DD;
-         const ED = Math.floor(33.5);
-         return `${DD.slice(0,ED)}...${DD.slice(DD.length-(67-ED))}`
-       }(DD.replace(/^https?:\/\//, ""))
+       if (UU.length <= 70) return UU;
+       const pU = Math.floor(33.5);
+       return `${UU.slice(0,pU)}...${UU.slice(UU.length-(67-pU))}`
+     }
+ 
+     function TU(UU) {
+       return rU(UU.replace(/^https?:\/\//, ""))
```

#### 6. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L76-L77` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L80-L81) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L76-L77)

```diff
-         source: (0, uD.p)(DD.sourceURL, 1 / 0),
-         invoker: (0, uD.k)(DD.invoker, DD.invokerType, 1 / 0)
+         source: (0, vU.v)(UU.sourceURL, 1 / 0),
+         invoker: (0, vU.n)(UU.invoker, UU.invokerType, 1 / 0)
```

#### 7. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L86-L88` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L90-L92) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L86-L88)

```diff
-       aD !== ED && cD.push(eD(aD)), cD.push(`src ${""===ED?"-":eD(ED)}`), DD.sourceCharPosition >= 0 && cD.push(`@${DD.sourceCharPosition}`);
-       const mD = (0, uD.i)(DD.sourceFunctionName).slice(0, 70);
-       return "" !== mD && cD.push(`fn ${mD}`), cD.join(" ")
+       aU !== pU && EU.push(TU(aU)), EU.push(`src ${""===pU?"-":TU(pU)}`), UU.sourceCharPosition >= 0 && EU.push(`@${UU.sourceCharPosition}`);
+       const cU = (0, vU.j)(UU.sourceFunctionName).slice(0, 70);
+       return "" !== cU && EU.push(`fn ${cU}`), EU.join(" ")
```

#### 8. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L114` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L118) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L114)

```diff
-         }, this.marks = null !== (ED = DD.marks) && void 0 !== ED ? ED : VD, this.afterNextFrame = null !== (aD = DD.afterNextFrame) && void 0 !== aD ? aD : jD, this.freezes = new CD(DD.log)
+         }, this.marks = null !== (pU = UU.marks) && void 0 !== pU ? pU : CU, this.afterNextFrame = null !== (aU = UU.afterNextFrame) && void 0 !== aU ? aU : bU, this.freezes = new KU(UU.log)
```

#### 9. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L121-L122` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L125-L126) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L121-L122)

```diff
-         if (null !== cD && MD(cD, DD) ? this.addToWindow(cD, DD) : null !== aD && MD(aD, DD) ? this.addToWindow(aD, DD) : null !== mD && MD(mD, DD) && mD.lateFrames < 3 && (mD.lateFrames++, this.logLateFrame(mD, DD)), Math.max(DD.blockingDuration, (0, uD.n)(DD)) < 1e3) return;
-         const kD = this.marks(SD.g)[0];
+         if (null !== EU && lU(EU, UU) ? this.addToWindow(EU, UU) : null !== aU && lU(aU, UU) ? this.addToWindow(aU, UU) : null !== cU && lU(cU, UU) && cU.lateFrames < 3 && (cU.lateFrames++, this.logLateFrame(cU, UU)), Math.max(UU.blockingDuration, (0, vU.s)(UU)) < 1e3) return;
+         const XU = this.marks(nU.f)[0];
```

#### 10. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L130` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L134) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L130)

```diff
-         const aD = null !== (ED = this.marks(SD.g).at(-1)) && void 0 !== ED ? ED : DD;
+         const aU = null !== (pU = this.marks(nU.f).at(-1)) && void 0 !== pU ? pU : UU;
```

#### 11. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L138` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L142) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L138)

```diff
-         const aD = this.marks(SD.d).at(-1);
+         const aU = this.marks(nU.c).at(-1);
```

#### 12. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L148` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L152) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L148)

```diff
-         const ED = this.marks(SD.g).at(-1);
+         const pU = this.marks(nU.f).at(-1);
```

#### 13. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L151` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L155) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L151)

```diff
-           cD = this.marks(SD.d).at(-1);
+           EU = this.marks(nU.c).at(-1);
```

#### 14. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L187` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L191) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L187)

```diff
-         DD.frames++, DD.durationMs += ED.duration, DD.blockingMs += ED.blockingDuration, DD.scriptMs += (0, uD.n)(ED);
+         UU.frames++, UU.durationMs += pU.duration, UU.blockingMs += pU.blockingDuration, UU.scriptMs += (0, vU.s)(pU);
```

#### 15. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L204-L206` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L208-L210) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L204-L206)

```diff
-         this.deps.log(`join late frame (window from ${Math.round(DD.joinMs)} ms): ${Math.round(ED.duration)} ms at ${Math.round(ED.startTime)} ms, blocking ${Math.round(ED.blockingDuration)}, script ${Math.round((0,uD.n)(ED))}`);
-         const aD = (0, ID.k)(ED.scripts)[0];
-         void 0 !== aD && this.deps.log(`join late s1 ${Math.round(aD.duration)} ms ${WD(aD)}`)
+         this.deps.log(`join late frame (window from ${Math.round(UU.joinMs)} ms): ${Math.round(pU.duration)} ms at ${Math.round(pU.startTime)} ms, blocking ${Math.round(pU.blockingDuration)}, script ${Math.round((0,vU.s)(pU))}`);
+         const aU = (0, DU.m)(pU.scripts)[0];
+         void 0 !== aU && this.deps.log(`join late s1 ${Math.round(aU.duration)} ms ${WU(aU)}`)
```

#### 16. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L210-L212` → after: `L214-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L214-L216) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L210-L212)

```diff
-         const cD = null !== (aD = DD.endedAtMs) && void 0 !== aD ? aD : performance.now(),
-           mD = [null === DD.firstView ? "no first view yet" : `first view +${((DD.firstView.atMs-DD.joinMs)/1e3).toFixed(1)} s (${DD.firstView.anchor})`, `window ${((cD-DD.joinMs)/1e3).toFixed(1)} s`, `${DD.frames} frames ${Math.round(DD.durationMs)} ms, blocking ${Math.round(DD. … [truncated]
-         null !== ED && mD.push(ED), this.deps.log(`join loafs${DD.lateStart?" (late start)":""}: ${mD.join(", ")}`);
+         const EU = null !== (aU = UU.endedAtMs) && void 0 !== aU ? aU : performance.now(),
+           cU = [null === UU.firstView ? "no first view yet" : `first view +${((UU.firstView.atMs-UU.joinMs)/1e3).toFixed(1)} s (${UU.firstView.anchor})`, `window ${((EU-UU.joinMs)/1e3).toFixed(1)} s`, `${UU.frames} frames ${Math.round(UU.durationMs)} ms, blocking ${Math.round(UU. … [truncated]
+         null !== pU && cU.push(pU), this.deps.log(`join loafs${UU.lateStart?" (late start)":""}: ${cU.join(", ")}`);
```

#### 17. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L214` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L218) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L214)

```diff
-           this.deps.log(`join s${ED+1} ${Math.round(DD.ms)} ms x${DD.count} ${DD.names}`)
+           this.deps.log(`join s${pU+1} ${Math.round(UU.ms)} ms x${UU.count} ${UU.names}`)
```

#### 18. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L221-L224` → after: `L225-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L225-L228) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L221-L224)

```diff
-         this.deps.log(`loaf ${Math.round(DD.duration)} ms at ${Math.round(DD.startTime)} ms: blocking ${Math.round(DD.blockingDuration)}, script ${Math.round((0,uD.n)(DD))}, render ${Math.round(aD)}, style/layout ${Math.round(cD)}, ${DD.scripts.length} scripts, menus ${this.deps. … [truncated]
-         (0, ID.k)(DD.scripts).slice(0, 3).forEach(((DD, ED) => {
-           this.deps.log(`loaf s${ED+1} ${Math.round(DD.duration)} ms forced ${Math.round(DD.forcedStyleAndLayoutDuration)} ${WD(DD)}`)
-         })), (0, ID.e)(DD) && this.freezes.freeze(DD, 3)
+         this.deps.log(`loaf ${Math.round(UU.duration)} ms at ${Math.round(UU.startTime)} ms: blocking ${Math.round(UU.blockingDuration)}, script ${Math.round((0,vU.s)(UU))}, render ${Math.round(aU)}, style/layout ${Math.round(EU)}, ${UU.scripts.length} scripts, menus ${this.deps. … [truncated]
+         (0, DU.m)(UU.scripts).slice(0, 3).forEach(((UU, pU) => {
+           this.deps.log(`loaf s${pU+1} ${Math.round(UU.duration)} ms forced ${Math.round(UU.forcedStyleAndLayoutDuration)} ${WU(UU)}`)
+         })), (0, DU.j)(UU) && this.freezes.freeze(UU, 3)
```

#### 19. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L227` → after: `L231-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L231-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L231-L252) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L227)

```diff
-     var PD = aD(1734);
+ 
+     function FU(UU, pU) {
+       const aU = new RU({
+         openMenus: pU,
+         log: UU => {
+           (0, dU.h)("frame", UU)
+         },
+         drain: () => {
+           UU.drain()
+         }
+       });
+       return "loaf" !== UU.kind || (UU.listen((UU => {
+         aU.onEntry(UU)
+       })), AU.n.subscribe("gameJoined", (() => {
+         aU.joined(performance.now())
+       })), AU.n.subscribe("gamePlayable", (() => {
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L233` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L258) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L233)

```diff
-           this.add(aD.startTime, aD.duration, aD.blockingDuration, (0, uD.n)(aD), aD.scripts), null === (ED = this.listener) || void 0 === ED || ED.call(this, aD)
+           this.add(aU.startTime, aU.duration, aU.blockingDuration, (0, vU.s)(aU), aU.scripts), null === (pU = this.listener) || void 0 === pU || pU.call(this, aU)
```

#### 21. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L260-L261` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L285-L286) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L260-L261)

```diff
-         const TD = "loaf" === this.kind && aD > 0 ? ` (blocking ${mD.toFixed(0)}, script ${kD.toFixed(0)})` : "";
-         return `${aD} ${this.kind} ${cD.toFixed(0)} ms${TD}`
+         const dU = "loaf" === this.kind && aU > 0 ? ` (blocking ${cU.toFixed(0)}, script ${XU.toFixed(0)})` : "";
+         return `${aU} ${this.kind} ${EU.toFixed(0)} ms${dU}`
```

#### 22. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L272-L273` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L297-L298) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L272-L273)

```diff
-             const vD = "loaf" === this.kind ? ` (script ${TD.toFixed(0)})` : "";
-             return `${this.kind} past end ${kD.toFixed(0)} ms, ${cD.toFixed(0)} in it${vD}`
+             const HU = "loaf" === this.kind ? ` (script ${dU.toFixed(0)})` : "";
+             return `${this.kind} past end ${XU.toFixed(0)} ms, ${EU.toFixed(0)} in it${HU}`
```

#### 23. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L279-L281` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L304-L306) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L279-L281)

```diff
-     var GD = aD(2772),
-       tD = aD(6974),
-       KD = aD(2927);
+     var ZU = aU(2760),
+       xU = aU(7096),
+       zU = aU(2938);
```

#### 24. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L288` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L313) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L288)

```diff
-         return `${ED} ${aD}`
+         return `${pU} ${aU}`
```

#### 25. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L310` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L335) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L310)

```diff
-           return `${ED} ${Math.round(aD)} ms`
+           return `${pU} ${Math.round(aU)} ms`
```

#### 26. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L312` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L337) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L312)

```diff
-         return `creative list open to all ${DD.length} visible icons drawn: ${Math.round(ED)} ms (${rD(DD)}; last ${aD.join(", ")})`
+         return `creative list open to all ${UU.length} visible icons drawn: ${Math.round(pU)} ms (${YU(UU)}; last ${aU.join(", ")})`
```

#### 27. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L316` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L341) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L316)

```diff
-         return 0 === ED.length ? null : `creative list closed after ${Math.round(DD)} ms, ${ED.length} of ${this.icons.length} visible icons not drawn (${rD(ED)})`
+         return 0 === pU.length ? null : `creative list closed after ${Math.round(UU)} ms, ${pU.length} of ${this.icons.length} visible icons not drawn (${YU(pU)})`
```

#### 28. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L348` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L405) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L348)

```diff
-           return void(null !== DD && (0, TD.k)("frame", DD))
+           return void(null !== UU && (0, dU.h)("frame", UU))
```

#### 29. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L350-L380` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L407) · [Before (L350-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L350-L380)

```diff
-         const nD = function(DD) {
-           const ED = document.querySelector(".CreativeItemSlots");
-           if (null === ED || !(0, KD.b)(ED)) return null;
-           const aD = ED.getBoundingClientRect(),
-             cD = GD.gameBridge.latest("inventory").player.length,
-             mD = [];
-           for (const nD of ED.querySelectorAll(".LazyLoadedItemWrapper")) {
-             var kD, TD, vD;
-             const {
-               top: ED,
-               bottom: sD,
-               height: ID
-             } = nD.getBoundingClientRect();
-             if (0 === ID || sD <= aD.top || ED >= aD.bottom) continue;
-             const uD = nD.querySelector("[data-inven-idx]");
-             if (null === uD) return null;
- ... (15 more removed lines; see GitHub link above)
+         const sU = SU(UU.creativeItemIds());
```

#### 30. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L383` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L410) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L383)

```diff
-         null !== sD ? (0, TD.k)("frame", sD) : (mD || vD < QD) && requestAnimationFrame(kD)
+         null !== hU ? (0, dU.h)("frame", hU) : (cU || HU < uU) && requestAnimationFrame(XU)
```

#### 31. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L388` → after: `L415-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L415-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L415-L433) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L388)

```diff
-     var oD = aD(45091);
+ 
+     function eU() {
+       if (jU) return;
+       jU = !0;
+       let UU = 0,
+         pU = !1;
+       AU.n.subscribe("appManagerUpdated|menuStack", (EU => {
+         const cU = "inventory" === (0, sU.y)(EU);
+         if (cU && !pU) {
+           const EU = ++UU,
+             cU = performance.now();
+           Promise.resolve().then((() => aU(40373))).then((aU => {
+             iU(aU, cU, (() => pU && UU === EU))
+           }))
+         }
+         pU = cU
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L396` → after: `L441-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L441-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L441-L451) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L396)

```diff
-       return DD < 0 ? "not yet" : DD < ED ? "before the join" : `+${((DD-ED)/1e3).toFixed(1)} s`
+       return UU < 0 ? "not yet" : UU < pU ? "before the join" : `+${((UU-pU)/1e3).toFixed(1)} s`
+     }
+ 
+     function kU(UU, pU, aU, EU, cU) {
+       const XU = aU.textureMs - pU.textureMs,
+         dU = aU.rasterMs - pU.rasterMs,
+         HU = aU.encodeMs - pU.encodeMs,
+         sU = aU.modelMs - pU.modelMs,
+         hU = aU.pageDraws - pU.pageDraws,
+         DU = aU.modelPageDraws - pU.modelPageDraws;
+       return `icons ${UU} (${yU(cU,EU)}): page ${hU+DU} drawn (models ${DU}), ${JU(XU+dU+HU+sU)} ms main thread (textures ${JU(XU)}, raster ${JU(dU)}, encode ${JU(HU)}, models ${JU(sU)}), longest piece ${JU(aU.maxMs)} ms; worker ${aU.workerDraws-pU.workerDraws} drawn, asked ${yU( … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L402-L413` → after: `L457-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L457-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L457-L460) · [Before (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L402-L413)

```diff
-       (0, TD.k)("frame", function(DD, ED, aD, cD, mD) {
-         const kD = aD.textureMs - ED.textureMs,
-           TD = aD.rasterMs - ED.rasterMs,
-           vD = aD.encodeMs - ED.encodeMs,
-           nD = aD.modelMs - ED.modelMs,
-           sD = aD.pageDraws - ED.pageDraws,
-           ID = aD.modelPageDraws - ED.modelPageDraws;
-         return `icons ${DD} (${iD(mD,cD)}): page ${sD+ID} drawn (models ${ID}), ${xD(kD+TD+vD+nD)} ms main thread (textures ${xD(kD)}, raster ${xD(TD)}, encode ${xD(vD)}, models ${xD(nD)}), longest piece ${xD(aD.maxMs)} ms; worker ${aD.workerDraws-ED.workerDraws} drawn, asked ${i … [truncated]
-       }(DD, ED, (0, oD.c)(), aD, performance.now()))
-     }
-     var hD = aD(13739),
-       YD = aD(43089);
+       (0, dU.h)("frame", kU(UU, pU, (0, QU.d)(), aU, performance.now()))
+     }
+     var wU = aU(13921),
+       OU = aU(3971);
```

#### 34. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L423` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L470) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L423)

```diff
-         ED >= DD || (ED++, (0, TD.k)("frame", `${aD}${ED===DD?" (last of these lines)":""}`))
+         pU >= UU || (pU++, (0, dU.h)("frame", `${aU}${pU===UU?" (last of these lines)":""}`))
```

#### 35. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L442` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L489) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L442)

```diff
-         null !== ID && (clearTimeout(ID), ID = null), 0 !== nD && (aD(`chat keys ${nD} in ${(0,kD.c)(performance.now()-sD)} ms from ${(0,kD.c)(sD)} ms`), nD = 0, vD++)
+         null !== DU && (clearTimeout(DU), DU = null), 0 !== sU && (aU(`chat keys ${sU} in ${(0,XU.b)(performance.now()-hU)} ms from ${(0,XU.b)(hU)} ms`), sU = 0, HU++)
```

#### 36. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L447-L455` → after: `L494-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L494-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L494-L504) · [Before (L447-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L447-L455)

```diff
-         cD = performance.now(), mD = !1, TD = 0, vD = 0, DD(`chat ${ED?"already open":"opened"} at ${(0,kD.c)(cD)} ms`)
-       }(0, YD.i)((() => {
-         (0, YD.e)() ? yD(): function() {
-           uD();
-           const DD = performance.now();
-           ED(`chat closed (${mD?"sent":"not sent"}) at ${(0,kD.c)(DD)} ms: open ${(0,kD.c)(DD-cD)} ms, ${TD} keys in ${vD} batches`)
-         }()
-       })), (0, YD.k)((() => {
-         (0, YD.e)() && (mD = !0)
+         EU = performance.now(), cU = !1, dU = 0, HU = 0, UU(`chat ${pU?"already open":"opened"} at ${(0,XU.b)(EU)} ms`)
+       }
+ 
+       function nU() {
+         vU();
+         const UU = performance.now();
+         pU(`chat closed (${cU?"sent":"not sent"}) at ${(0,XU.b)(UU)} ms: open ${(0,XU.b)(UU-EU)} ms, ${dU} keys in ${HU} batches`)
+       }(0, OU.m)((() => {
+         (0, OU.d)() ? AU(): nU()
+       })), (0, OU.o)((() => {
+         (0, OU.d)() && (cU = !0)
```

#### 37. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L457` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L506) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L457)

```diff
-         (0, YD.e)() && DD.target instanceof HTMLElement && DD.target.classList.contains(ZD) && (TD++, 0 === nD && (sD = performance.now(), ID = setTimeout(uD, UD)), nD++)
+         (0, OU.d)() && UU.target instanceof HTMLElement && UU.target.classList.contains(Ep) && (dU++, 0 === sU && (hU = performance.now(), DU = setTimeout(vU, Up)), sU++)
```

#### 38. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L461` → after: `L510-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L510-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L510-L519) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L461)

```diff
-       }), (0, YD.e)() && yD(!0)
+       }), (0, OU.d)() && AU(!0)
+     }
+     var Hp = aU(45232),
+       sp = aU(55282);
+ 
+     function hp(UU, pU) {
+       const aU = [`chunks +${(0,sp.b)(UU.chunksReceived,pU.chunksReceived)} got`, `+${(0,sp.b)(UU.chunksCancelled,pU.chunksCancelled)} cancelled`];
+       UU.chunksStored >= 0 && aU.push(`${UU.chunksStored} stored`);
+       const EU = `jobs +${(0,sp.b)(UU.jobsSent,pU.jobsSent)} sent, +${(0,sp.b)(UU.jobsDone,pU.jobsDone)} done, ${UU.jobsInFlight} in flight`;
+       return `${aU.join(", ")}; ${EU}; workers ${UU.workersLive} live, ${UU.workersRetired} retired`
```

#### 39. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L485` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L541) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L485)

```diff
-         }, this.lastMs = 0, this.hidden = new EE.e, this.hiddenBefore = {
+         }, this.lastMs = 0, this.hidden = new Hp.c, this.hiddenBefore = {
```

#### 40. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L509-L514` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L565) · [Before (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L509-L514)

```diff
-           aD.push(function(DD, ED) {
-             const aD = [`chunks +${(0,aE.e)(DD.chunksReceived,ED.chunksReceived)} got`, `+${(0,aE.e)(DD.chunksCancelled,ED.chunksCancelled)} cancelled`];
-             DD.chunksStored >= 0 && aD.push(`${DD.chunksStored} stored`);
-             const cD = `jobs +${(0,aE.e)(DD.jobsSent,ED.jobsSent)} sent, +${(0,aE.e)(DD.jobsDone,ED.jobsDone)} done, ${DD.jobsInFlight} in flight`;
-             return `${aD.join(", ")}; ${cD}; workers ${DD.workersLive} live, ${DD.workersRetired} retired`
-           }(this.now, this.before));
+           aU.push(hp(this.now, this.before));
```

#### 41. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L526` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L577) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L526)

```diff
-         const nD = `load ${Math.round((DD-this.lastMs)/1e3)}s: ${aD.join("; ")}`;
+         const sU = `load ${Math.round((UU-this.lastMs)/1e3)}s: ${aU.join("; ")}`;
```

#### 42. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L543` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L594) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L543)

```diff
-         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${DD} other, longest ${this.longest} in ${(0,kD.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
+         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${UU} other, longest ${this.longest} in ${(0,XU.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
```

#### 43. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L561` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L612) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L561)

```diff
-       null === ED ? (0, TD.k)("frame", DD) : DD.length + 2 + ED.length <= 360 ? (0, TD.k)("frame", `${DD}; ${ED}`) : ((0, TD.k)("frame", DD), (0, TD.k)("frame", `${aD}: ${ED}`))
+       null === pU ? (0, dU.h)("frame", UU) : UU.length + 2 + pU.length <= 360 ? (0, dU.h)("frame", `${UU}; ${pU}`) : ((0, dU.h)("frame", UU), (0, dU.h)("frame", `${aU}: ${pU}`))
```

#### 44. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L565` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L616) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L565)

```diff
-       return `uploaded ${DD.opened.total} bytes, frame before ${ED=DD.before.total,ED>=0?ED:"n/a"}`;
+       return `uploaded ${UU.opened.total} bytes, frame before ${pU=UU.before.total,pU>=0?pU:"n/a"}`;
```

#### 45. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L573-L574` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L624-L625) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L573-L574)

```diff
-       } = DD, cD = DD.join > 0 ? `${Math.round(DD.sinceJoinMs)} ms into join ${DD.join}` : "join n/a";
-       return `KiB images ${nE(ED.images)}+${nE(aD.images)}, largest ${nE(Math.max(ED.largest,aD.largest))}, growth ${nE(ED.growth)}+${nE(aD.growth)}, after ${nE(DD.after)}; ${cD}`
+       } = UU, EU = UU.join > 0 ? `${Math.round(UU.sinceJoinMs)} ms into join ${UU.join}` : "join n/a";
+       return `KiB images ${Kp(pU.images)}+${Kp(aU.images)}, largest ${Kp(Math.max(pU.largest,aU.largest))}, growth ${Kp(pU.growth)}+${Kp(aU.growth)}, after ${Kp(UU.after)}; ${EU}`
```

#### 46. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L594-L595` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L645-L646) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L594-L595)

```diff
-           const DD = this.missedMs > 0 ? `, its first ${(0,kD.c)(this.missedMs/1e3)} s not counted` : "";
-           (0, TD.k)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,kD.c)(Math.min(aD,TE)/1e3)} s${DD}`)
+           const UU = this.missedMs > 0 ? `, its first ${(0,XU.b)(this.missedMs/1e3)} s not counted` : "";
+           (0, dU.h)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,XU.b)(Math.min(aU,np)/1e3)} s${UU}`)
```

#### 47. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L600` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L651) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L600)

```diff
-         this.current = vE(this.before), this.before = DD ? ED : vE(ED), DD || (this.pause = null)
+         this.current = Mp(this.before), this.before = UU ? pU : Mp(pU), UU || (this.pause = null)
```

#### 48. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L603` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L654) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L603)

```diff
-         const kD = null === DD ? kE : DD.headerWord(cD.lb.UploadBytes);
+         const XU = null === UU ? Ap : UU.headerWord(EU.mb.UploadBytes);
```

#### 49. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L607` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L658) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L607)

```diff
-         TD.total = Math.max(TD.total, 0) + kD, TD.images = Math.max(TD.images, 0) + DD.headerWord(cD.lb.UploadImageBytes), TD.largest = Math.max(TD.largest, DD.headerWord(cD.lb.UploadLargestImage)), TD.growth = Math.max(TD.growth, 0) + DD.headerWord(cD.lb.GrowthCopyBytes), null ! … [truncated]
+         dU.total = Math.max(dU.total, 0) + XU, dU.images = Math.max(dU.images, 0) + UU.headerWord(EU.mb.UploadImageBytes), dU.largest = Math.max(dU.largest, UU.headerWord(EU.mb.UploadLargestImage)), dU.growth = Math.max(dU.growth, 0) + UU.headerWord(EU.mb.GrowthCopyBytes), null ! … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L637` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L688) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L637)

```diff
-         } = this, ED = DD.some((DD => DD > 0)) ? `upload MiB .5/2/4/8: ${DD.join("/")}` : null;
+         } = this, pU = UU.some((UU => UU > 0)) ? `upload MiB .5/2/4/8: ${UU.join("/")}` : null;
```

#### 51. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L669-L670` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L720-L721) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L669-L670)

```diff
-       const aD = sD.f.stack();
-       return [null !== (DD = null === (ED = (0, vD.c)(aD)) || void 0 === ED ? void 0 : ED.toLowerCase()) && void 0 !== DD ? DD : null, (0, nD.u)(aD)].filter((DD => null !== DD)).join("+") || "none"
+       const aU = hU.d.stack();
+       return [null !== (UU = null === (pU = (0, HU.g)(aU)) || void 0 === pU ? void 0 : pU.toLowerCase()) && void 0 !== UU ? UU : null, (0, sU.y)(aU)].filter((UU => null !== UU)).join("+") || "none"
```

#### 52. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L674-L693` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L725) · [Before (L674-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L674-L693)

```diff
-         this.longTasks = new ND, this.loafScripts = function(DD, ED) {
-           const aD = new AD({
-             openMenus: ED,
-             log: DD => {
-               (0, TD.k)("frame", DD)
-             },
-             drain: () => {
-               DD.drain()
-             }
-           });
-           return "loaf" !== DD.kind || (DD.listen((DD => {
-             aD.onEntry(DD)
-           })), yD.l.subscribe("gameJoined", (() => {
-             aD.joined(performance.now())
-           })), yD.l.subscribe("gamePlayable", (() => {
-             aD.playable(performance.now())
- ... (4 more removed lines; see GitHub link above)
+         this.longTasks = new IU, this.loafScripts = FU(this.longTasks, Bp), this.summary = new zp, this.current = xp(), this.uploads = new rp, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = lp, this.joinLines = 0, this.lastRefillMs = performance … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L700` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L732) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L700)

```diff
-           this.ahead = DD.headerWord(cD.lb.Pacing) & cD.Lb.AheadMask, this.frame(ED, aD, mD, kD, DD.headerWord(cD.lb.RenderUs) / 1e3, DD.headerWord(cD.lb.TicksRun), TD, DD.headerWord(cD.lb.RenderPending), DD)
+           this.ahead = UU.headerWord(EU.mb.Pacing) & EU.Qb.AheadMask, this.frame(pU, aU, cU, XU, UU.headerWord(EU.mb.RenderUs) / 1e3, UU.headerWord(EU.mb.TicksRun), dU, UU.headerWord(EU.mb.RenderPending), UU)
```

#### 54. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L718-L719` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L750-L751) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L718-L719)

```diff
-             const cD = [`long frame ${(0,kD.c)(aD.intervalMs)} ms ending at ${(0,kD.c)(aD.endMs)} ms: main ${(0,kD.c)(aD.mainMs)} (render ${(0,kD.c)(aD.renderMs)}, ${aD.ticks} ticks ${(0,kD.c)(aD.tickMs)}), outside ${(0,kD.c)(aD.intervalMs-aD.mainMs)}`, `${aD.rafs} rafs`];
-             aD.pendingBefore >= 0 && cD.push(`pending ${aD.pendingBefore} -> ${aD.pendingAfter} (max ${aD.pendingMax})`), cD.push(this.longTasks.describe(aD.endMs - aD.intervalMs, aD.endMs));
+             const EU = [`long frame ${(0,XU.b)(aU.intervalMs)} ms ending at ${(0,XU.b)(aU.endMs)} ms: main ${(0,XU.b)(aU.mainMs)} (render ${(0,XU.b)(aU.renderMs)}, ${aU.ticks} ticks ${(0,XU.b)(aU.tickMs)}), outside ${(0,XU.b)(aU.intervalMs-aU.mainMs)}`, `${aU.rafs} rafs`];
+             aU.pendingBefore >= 0 && EU.push(`pending ${aU.pendingBefore} -> ${aU.pendingAfter} (max ${aU.pendingMax})`), EU.push(this.longTasks.describe(aU.endMs - aU.intervalMs, aU.endMs));
```

#### 55. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L721` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L753) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L721)

```diff
-             null !== mD && cD.push(mD), null !== aD.uploads && cD.push(IE(aD.uploads)), sE(cD.join("; "), aD.uploads && uE(aD.uploads), `long frame ending at ${(0,kD.c)(aD.endMs)} ms`)
+             null !== cU && EU.push(cU), null !== aU.uploads && EU.push(bp(aU.uploads)), Vp(EU.join("; "), aU.uploads && Cp(aU.uploads), `long frame ending at ${(0,XU.b)(aU.endMs)} ms`)
```

#### 56. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L731` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L763) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L731)

```diff
-             null !== ED && (0, TD.k)("frame", ED)
+             null !== pU && (0, dU.h)("frame", pU)
```

#### 57. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L738` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L770) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L738)

```diff
-         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, TD.k)("frame", `start: ${DD} client, ${ED}, dpr ${window.devicePixelRatio}, long tasks ${null!==(aD=this.longTasks.kind)&& … [truncated]
+         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, dU.h)("frame", `start: ${UU} client, ${pU}, dpr ${window.devicePixelRatio}, long tasks ${null!==(aU=this.longTasks.kind)&& … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L746` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L778) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L746)

```diff
-         this.startedMs = performance.now(), DD && (this.joinLines = this.uploads.joined(this.startedMs, ED) <= WE ? bE : 0), this.scheduleFlush()
+         this.startedMs = performance.now(), UU && (this.joinLines = this.uploads.joined(this.startedMs, pU) <= Pp ? Fp : 0), this.scheduleFlush()
```

#### 59. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L757` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L789) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L757)

```diff
-         this.flushTimer = setTimeout(this.flush, DD ? CE : SE)
+         this.flushTimer = setTimeout(this.flush, UU ? fp : Tp)
```

#### 60. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L761` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L793) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L761)

```diff
-         const ID = (0, mD.c)(aD);
+         const DU = (0, cU.e)(aU);
```

#### 61. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L773` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L805) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L773)

```diff
-         aD.frames < wE && (aD.intervals[aD.frames] = DD), aD.frames++, aD.maxMs = Math.max(aD.maxMs, DD), (0, hD.w)(DD), this.uploads.closed(DD, ED);
+         aU.frames < Ip && (aU.intervals[aU.frames] = UU), aU.frames++, aU.maxMs = Math.max(aU.maxMs, UU), (0, wU.v)(UU), this.uploads.closed(UU, pU);
```

#### 62. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L795` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L827) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L795)

```diff
-         if (0 === ED.frames) return ED.undrawn.count > 0 && (0, TD.k)("frame", `${DD}s: no frames drawn, ${ED.undrawn.describe()}; pending max ${aD.pendingMax}`), ED.undrawn.count > 0;
+         if (0 === pU.frames) return pU.undrawn.count > 0 && (0, dU.h)("frame", `${UU}s: no frames drawn, ${pU.undrawn.describe()}; pending max ${aU.pendingMax}`), pU.undrawn.count > 0;
```

#### 63. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L797-L798` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L829-L830) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L797-L798)

```diff
-           mD = [`${ED.frames} frames, median ${(0,kD.c)((0,kD.f)(cD,.5))} p95 ${(0,kD.c)((0,kD.f)(cD,.95))} max ${(0,kD.c)(ED.maxMs)} ms, ${ED.slow} over 50, ${ED.shown+ED.dropped} over ${jE}`, `${aD.rafs} rafs, ${ED.undrawn.describe()}`, `main ${(0,kD.c)(aD.mainMs)} ms (render $ … [truncated]
-         return aD.pendingMax >= 0 && mD.push(`pending max ${aD.pendingMax}`), this.ahead >= 0 && mD.push(`${this.ahead} frames ahead`), mD.push(`outliers ${ED.shown} logged, ${ED.dropped} dropped`), this.loafScripts.dropped > 0 && mD.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
+           cU = [`${pU.frames} frames, median ${(0,XU.b)((0,XU.d)(EU,.5))} p95 ${(0,XU.b)((0,XU.d)(EU,.95))} max ${(0,XU.b)(pU.maxMs)} ms, ${pU.slow} over 50, ${pU.shown+pU.dropped} over ${qp}`, `${aU.rafs} rafs, ${pU.undrawn.describe()}`, `main ${(0,XU.b)(aU.mainMs)} ms (render $ … [truncated]
+         return aU.pendingMax >= 0 && cU.push(`pending max ${aU.pendingMax}`), this.ahead >= 0 && cU.push(`${this.ahead} frames ahead`), cU.push(`outliers ${pU.shown} logged, ${pU.dropped} dropped`), this.loafScripts.dropped > 0 && cU.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L804-L828` → after: `L836-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L836-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L836-L843) · [Before (L804-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L804-L828)

```diff
-       return tE ??= new GE, (0, hD.K)(ED.split(",", 1)[0]), zD || (zD = !0, yD.l.subscribe("gameJoined", (() => {
-           null !== fD && (clearTimeout(fD), fD = null)
-         })), yD.l.subscribe("gamePlayable", (() => {
-           const DD = (0, oD.e)();
-           null !== DD ? (lD("at playable", DD.atJoin, DD.joinedMs), fD = setTimeout((() => {
-             fD = null, lD(LD / 1e3 + " s after playable", DD.atJoin, DD.joinedMs)
-           }), LD)) : (0, TD.k)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
-         }))),
-         function() {
-           if (XD) return;
-           XD = !0;
-           let DD = 0,
-             ED = !1;
-           yD.l.subscribe("appManagerUpdated|menuStack", (cD => {
-             const mD = "inventory" === (0, nD.u)(cD);
-             if (mD && !ED) {
- ... (9 more removed lines; see GitHub link above)
+       return Np ??= new Yp, (0, wU.J)(pU.split(",", 1)[0]), oU || (oU = !0, AU.n.subscribe("gameJoined", (() => {
+         null !== gU && (clearTimeout(gU), gU = null)
+       })), AU.n.subscribe("gamePlayable", (() => {
+         const UU = (0, QU.g)();
+         null !== UU ? (mU("at playable", UU.atJoin, UU.joinedMs), gU = setTimeout((() => {
+           gU = null, mU(tU / 1e3 + " s after playable", UU.atJoin, UU.joinedMs)
+         }), tU)) : (0, dU.h)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
+       }))), eU(), (0, wU.L)(), dp(), Np.start(UU, pU), Np
```

#### 65. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L831` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L846) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L831)

```diff
-   8345: (DD, ED, aD) => {
+   8471: (UU, pU, aU) => {
```

#### 66. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L835` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L849-L850) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L835)

```diff
-       f: () => SD
+       g: () => hU,
+       j: () => MU
```

#### 67. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L837-L838` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L852-L853) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L837-L838)

```diff
-     var cD = aD(1618),
-       mD = aD(1415);
+     var EU = aU(1685),
+       cU = aU(1436);
```

#### 68. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L846` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L861) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L846)

```diff
-       return void 0 === ED ? null : (0, mD.q)(ED)
+       return void 0 === pU ? null : (0, cU.x)(pU)
```

#### 69. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L850` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L865) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L850)

```diff
-       const ED = (null !== DD && void 0 !== DD ? DD : "").trim().replace(/[\s=,:]+/g, ".").slice(0, nD);
+       const pU = (null !== UU && void 0 !== UU ? UU : "").trim().replace(/[\s=,:]+/g, ".").slice(0, sU);
```

#### 70. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L867-L885` → after: `L893-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L893-L906) · [Before (L867-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L867-L885)

```diff
-         DD.defer((() => {
-           (ED => {
-             if (!yD) {
-               if (aD === kD) return yD = !0, void DD.log(`menu line cap reached: ${kD} lines logged this page load`);
-               aD++, DD.log(ED)
-             }
-           })(`${cD} ${function(DD,ED){const aD=[...DD].filter((DD=>{let[,aD]=DD;return ED-aD<=TD})).sort(((DD,ED)=>ED[1]-DD[1])).map((DD=>{let[aD,cD]=DD;return`
-             $ {
-               aD
-             }: $ {
-               Math.max(0, Math.round(ED - cD))
-             }
-             `}));return aD.length>0?`
-             recent = $ {
-               aD.join(",")
-             }
- ... (3 more removed lines; see GitHub link above)
+           if (!hU) {
+             if (aU === XU) return hU = !0, void UU.log(`menu line cap reached: ${XU} lines logged this page load`);
+             aU++, UU.log(pU)
+           }
+         },
+         MU = () => {
+           const pU = UU.page();
+           return `locked=${AU(pU.locked)} hidden=${AU(pU.hidden)} focus=${AU(pU.focused)}`
+         },
+         KU = aU => {
+           UU.defer((() => {
+             nU(`${aU} ${vU(pU,UU.now())} ${MU()}`)
+           }))
+         };
```

#### 71. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L892` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L913) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L892)

```diff
-           cD = DD, null === ED && null !== DD ? SD(`menu open name=${ID(DD)}`) : null !== ED && null === DD && SD(`menu close name=${ID(ED)}`)
+           EU = UU, null === pU && null !== UU ? KU(`menu open name=${DU(UU)}`) : null !== pU && null === UU && KU(`menu close name=${DU(pU)}`)
```

#### 72. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L898` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L919) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L898)

```diff
-           nD = !1, cD && SD(`chest close to=${ID(ED)} menu=${ID(DD.everythingMenu())} alive=${uD(DD.alive())}`)
+           dU = !1, EU && KU(`chest close to=${DU(pU)} menu=${DU(UU.everythingMenu())} alive=${AU(UU.alive())}`)
```

#### 73. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L903` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L924) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L903)

```diff
-           SD(`chest open again=${uD("inventory"===mD)}`)
+           KU(`chest open again=${AU("inventory"===cU)}`)
```

#### 74. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L909` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L930) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L909)

```diff
-       return "Escape" === DD.key ? "escape" : (0, cD.e)(DD.target) ? null : "Tab" === DD.key ? "tab" : "key"
+       return "Escape" === UU.key ? "escape" : (0, EU.h)(UU.target) ? null : "Tab" === UU.key ? "tab" : "key"
```

#### 75. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L912` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L933) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L912)

```diff
-   45150: (DD, ED, aD) => {
+   45303: (UU, pU, aU) => {
```

#### 76. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L914-L915` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/frameDebug.js#L935-L936) · [Before (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/frameDebug.js#L914-L915)

```diff
-       d: () => mD,
-       g: () => cD
+       c: () => cU,
+       f: () => EU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/glLookClassic.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/glLookClassic.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6e)

#### 1. `bundles/bloxd.io/chunks/js/glLookClassic.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/glLookClassic.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/glLookClassic.js#L4-L5)

```diff
-   46093: DD => {
-     DD.exports = "bloxd-gl-look 2 classic 12558 cc65779f1baa83b17ea72d087440e3feacc7c7777884a0bd023d538fc0010192\n493 4080 8414\n12558 37 38 39 43 82 88 1 1509 2126 2011 12559 12560 12561 1512 1758 12562 3466 12563 12564 12565 12566 12567 1 98 99 12568 12569 238 239 100 1 12570 2 … [truncated]
+   46300: UU => {
+     UU.exports = "bloxd-gl-look 2 classic 12558 695c14725006043caeb27f7aecd0fd233746114015e6894f8ad31a879bbc54f1\n485 4070 8406\n12558 37 38 39 43 82 88 1 1515 2132 2017 12559 12560 12561 1518 1764 12562 5192 12563 12564 12565 12566 12567 1 98 99 12568 12569 238 239 100 1 12570 2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/glLookLow.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/glLookLow.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21)

#### 1. `bundles/bloxd.io/chunks/js/glLookLow.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/glLookLow.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/glLookLow.js#L4-L5)

```diff
-   46084: DD => {
-     DD.exports = "bloxd-gl-look 2 low 12558 b6049201496a3b5a4f4f838de42e490a05e00c579b32cd297158faa77aef7803\n8803 28949 57458\n12558 12559 12560 12561 12562 12563 12564 9 12565 12566 12567 12568 12569 12570 12571 12572 12573 12574 12575 12576 12577 12578 12579 12580 9 12581 1258 … [truncated]
+   46295: UU => {
+     UU.exports = "bloxd-gl-look 2 low 12558 6cbcd673e5e1f6fca8f8feef68440583eb2d86b49a785425f9389ea289e9e133\n8778 28905 57412\n12558 12559 12560 12561 12562 12563 12564 9 12565 12566 12567 12568 12569 12570 12571 12572 12573 12574 12575 12576 12577 12578 12579 12580 9 12581 1258 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867)

#### 1. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L4)

```diff
-   8428: (DD, ED, aD) => {
+   8549: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L7-L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L7-L8)

```diff
-       g: () => sD,
-       j: () => nD
+       g: () => sU
```

#### 3. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L10-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L10-L13) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L10-L13)

```diff
-     var cD = aD(70),
-       mD = aD(28),
-       kD = aD(7110),
-       TD = aD(7116);
+     var EU = aU(76),
+       cU = aU(31),
+       XU = aU(7203),
+       dU = aU(7209);
```

#### 4. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L18-L19)

```diff
-         return DD && (cD.add("TouchHotbar"), cD.toggle("TouchHotbarKeysAbove", "above" === ED), cD.toggle("TouchHotbarBagOnly", "bagOnly" === ED), cD.toggle("TouchHotbarHasBag", aD)), (0, kD.j)(), mD.l.Ou(TD.c), () => {
-           cD.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, kD.j)(), (0, TD.r)()
+         return UU && (EU.add("TouchHotbar"), EU.toggle("TouchHotbarKeysAbove", "above" === pU), EU.toggle("TouchHotbarBagOnly", "bagOnly" === pU), EU.toggle("TouchHotbarHasBag", aU)), (0, XU.f)(), cU.n.Ov(dU.d), () => {
+           EU.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, XU.f)(), (0, dU.q)()
```

#### 5. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L30)

```diff
-       (0, cD.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", ED), mD.l.Ou(TD.c), () => {
+       (0, EU.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", pU), cU.n.Ov(dU.d), () => {
```

#### 6. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L40)

```diff
-   8358: (DD, ED, aD) => {
+   8485: (UU, pU, aU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L46-L51` → after: `L46-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L46-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L46-L51) · [Before (L46-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L46-L51)

```diff
-     var cD = aD(25),
-       mD = aD(5132),
-       kD = aD(8366),
-       TD = aD(8422),
-       vD = aD(8428),
-       nD = aD(2381);
+     var EU = aU(28),
+       cU = aU(5271),
+       XU = aU(8491),
+       dU = aU(8543),
+       HU = aU(8549),
+       sU = aU(2387);
```

#### 8. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L66-L81` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L81-L83) · [Before (L66-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L66-L81)

```diff
-       const aD = cD.d.get("deathScreenShown"),
-         nD = (0, vD.j)(DD),
-         sD = function(DD, ED) {
-           const aD = new Map;
-           for (const mD of DD.querySelectorAll(`${kD.b}, .TouchInventoryKey`)) {
-             const {
-               left: DD,
-               top: kD,
-               width: TD,
-               height: vD
-             } = mD.getBoundingClientRect(), nD = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(mD.className);
-             var cD;
-             TD > 0 && null !== nD && "hidden" !== ED.getComputedStyle(mD).visibility && aD.set(null !== (cD = nD[1]) && void 0 !== cD ? cD : nD[2], [Math.round(DD + TD / 2), Math.round(kD + vD / 2), Math.round(TD)])
-           }
-           return aD
-         }(DD, ED);
+       const aU = EU.e.get("deathScreenShown"),
+         XU = (0, HU.g)(UU),
+         sU = nU(UU, pU);
```

#### 9. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L88` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L90) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L88)

```diff
-         inputs: `win=${ID}x${uD} notch=${(0,mD.O)(cD.d.get("notchSize"),ID,uD).map((DD=>Math.round(DD))).join(",")} place=${null!==nD&&void 0!==nD?nD:"none"} fits=${(0,TD.g)(DD)} spare=${(0,TD.e)(DD,TD.b).toFixed(1)} unit=${yD(DD).toFixed(1)} dead=${aD?"yes":"no"}`,
+         inputs: `win=${hU}x${DU} notch=${(0,cU.X)(EU.e.get("notchSize"),hU,DU).map((UU=>Math.round(UU))).join(",")} place=${null!==XU&&void 0!==XU?XU:"none"} fits=${(0,dU.g)(UU)} spare=${(0,dU.e)(UU,dU.b).toFixed(1)} unit=${AU(UU).toFixed(1)} dead=${aU?"yes":"no"}`,
```

#### 10. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L104-L106` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L110) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L104-L106)

```diff
-             return function(DD, ED) {
-               return void 0 === DD || ED.some(((ED, aD) => Math.abs(ED - DD[aD]) >= uD))
-             }(aD.get(ED), cD)
+             return KU(aU.get(pU), EU)
```

#### 11. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L113` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L117) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L113)

```diff
-           return `${ED}:${aD.join(",")}`
+           return `${pU}:${aU.join(",")}`
```

#### 12. `bundles/bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L115` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5893c403c5399fb23920e27d956c1fc9abf82d4c96f1f3acbe8cec3a34395867) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L119) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/hudPlaceDebug.js#L115)

```diff
-         cD++, (0, nD.k)("hudplace", `${kD.inputs} keys=${sD.join(" ")||"none"}${cD===ID?" (last line this page)":""}`), cD === ID && clearInterval(mD)
+         EU++, (0, sU.h)("hudplace", `${XU.inputs} keys=${hU.join(" ")||"none"}${EU===DU?" (last line this page)":""}`), EU === DU && clearInterval(cU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/icons-brands.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/icons-brands.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621)

#### 1. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L4)

```diff
-   12985: (DD, ED) => {
+   13138: (UU, pU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L9)

```diff
-     ED.d = {
+     pU.e = {
```

#### 3. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L13)

```diff
-     }, ED.h = ED.d
+     }, pU.h = pU.e
```

#### 4. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L15)

```diff
-   12989: (DD, ED) => {
+   13144: (UU, pU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L20)

```diff
-     ED.e = {
+     pU.b = {
```

#### 6. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L24)

```diff
-     }, ED.g = ED.e
+     }, pU.f = pU.b
```

#### 7. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L26)

```diff
-   12997: (DD, ED) => {
+   13146: (UU, pU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L31)

```diff
-     ED.d = {
+     pU.b = {
```

#### 9. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L35)

```diff
-     }, ED.f = ED.d
+     }, pU.d = pU.b
```

#### 10. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L37)

```diff
-   13003: (DD, ED) => {
+   13149: (UU, pU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L48-L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L103) · [Before (L48-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L48-L103)

```diff
-   13009: (DD, ED) => {
-     var aD = "instagram",
-       cD = [],
-       mD = "f16d",
-       kD = "M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-3 … [truncated]
-     ED.d = {
-       prefix: "fab",
-       iconName: aD,
-       icon: [448, 512, cD, mD, kD]
-     }, ED.f = ED.d
-   },
-   13011: (DD, ED) => {
-     var aD = "reddit-alien",
-       cD = [],
-       mD = "f281",
-       kD = "M373 138.6c-25.2 0-46.3-17.5-51.9-41-30.6 4.3-54.2 30.7-54.2 62.4l0 .2c47.4 1.8 90.6 15.1 124.9 36.3 12.6-9.7 28.4-15.5 45.5-15.5 41.3 0 74.7 33.4 74.7 74.7 0 29.8-17.4 55.5-42.7 67.5-2.4 86.8-97 156.6-213.2 156.6S45.5 410.1 43 323.4c-25.4-11.9-43-37.7-43-67.7 0-41.3  … [truncated]
- ... (40 more removed lines; see GitHub link above)
+   13183: (UU, pU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L114)

```diff
-   13044: (DD, ED) => {
+   13188: (UU, pU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L119)

```diff
-     ED.d = {
+     pU.b = {
```

#### 14. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L123)

```diff
-     }, ED.f = ED.d
+     }, pU.d = pU.b
```

#### 15. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L125)

```diff
-   12983: (DD, ED, aD) => {
+   13132: (UU, pU, aU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L129-L139` → after: `L129-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L129-L139) · [Before (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L129-L139)

```diff
-     var cD = aD(12985),
-       mD = aD(12989),
-       kD = aD(12997),
-       TD = aD(13003),
-       vD = aD(13009),
-       nD = aD(13011),
-       sD = aD(13020),
-       ID = aD(13024),
-       uD = aD(13028),
-       yD = aD(13035),
-       SD = aD(13044);
+     var EU = aU(13138),
+       cU = aU(13144),
+       XU = aU(13146),
+       dU = aU(13149),
+       HU = aU(13152),
+       sU = aU(13161),
+       hU = aU(13165),
+       DU = aU(13167),
+       vU = aU(13176),
+       AU = aU(13183),
+       nU = aU(13188);
```

#### 17. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L142-L148` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L142-L148) · [Before (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L142-L148)

```diff
-       chrome: mD.g,
-       discord: kD.f,
-       "google-play": TD.d,
-       instagram: vD.f,
-       "reddit-alien": nD.d,
-       tiktok: sD.d,
-       twitch: ID.e,
+       chrome: cU.f,
+       discord: XU.d,
+       "google-play": dU.g,
+       instagram: HU.e,
+       "reddit-alien": sU.f,
+       tiktok: hU.f,
+       twitch: DU.f,
```

#### 18. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-brands.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-brands.js#L151)

```diff
-       youtube: SD.f
+       youtube: nU.d
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/icons-duotone.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/icons-duotone.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd)

#### 1. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-duotone.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-duotone.js#L4)

```diff
-   12969: (DD, ED) => {
+   13120: (UU, pU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-duotone.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-duotone.js#L9)

```diff
-     ED.c = {
+     pU.b = {
```

#### 3. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-duotone.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-duotone.js#L13)

```diff
-     }, ED.f = ED.c
+     }, pU.f = pU.b
```

#### 4. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-duotone.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-duotone.js#L15)

```diff
-   12976: (DD, ED) => {
+   13129: (UU, pU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-duotone.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-duotone.js#L24)

```diff
-     }, ED.g = ED.c
+     }, pU.e = pU.c
```

#### 6. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-duotone.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-duotone.js#L26)

```diff
-   12967: (DD, ED, aD) => {
+   13114: (UU, pU, aU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-duotone.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-duotone.js#L30-L31)

```diff
-     var cD = aD(12969),
-       mD = aD(12976);
+     var EU = aU(13120),
+       cU = aU(13129);
```

#### 8. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-duotone.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-duotone.js#L34)

```diff
-       "planet-ringed": mD.g
+       "planet-ringed": cU.e
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/icons-regular.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/icons-regular.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8)

#### 1. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L4)

```diff
-   12939: (DD, ED) => {
+   13086: (UU, pU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L9)

```diff
-     ED.b = {
+     pU.c = {
```

#### 3. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L13)

```diff
-     }, ED.f = ED.b
+     }, pU.d = pU.c
```

#### 4. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L15)

```diff
-   12942: (DD, ED) => {
+   13090: (UU, pU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L20)

```diff
-     ED.e = {
+     pU.d = {
```

#### 6. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L24)

```diff
-     }, ED.i = ED.e
+     }, pU.g = pU.d
```

#### 7. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L26)

```diff
-   12951: (DD, ED) => {
+   13094: (UU, pU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L35)

```diff
-     }, ED.e = ED.d
+     }, pU.g = pU.d
```

#### 9. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L37-L38)

```diff
-   12955: (DD, ED, aD) => {
-     var cD = aD(12960);
+   13098: (UU, pU, aU) => {
+     var EU = aU(13105);
```

#### 10. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L43)

```diff
-     }, ED.e = ED.b, cD.prefix, cD.iconName, cD.width, cD.height, cD.aliases, cD.unicode, cD.svgPathData, cD.aliases
+     }, pU.f = pU.b, EU.prefix, EU.iconName, EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData, EU.aliases
```

#### 11. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L45)

```diff
-   12960: (DD, ED) => {
+   13105: (UU, pU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L59)

```diff
-   12935: (DD, ED, aD) => {
+   13079: (UU, pU, aU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L63-L67` → after: `L63-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L63-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L63-L67) · [Before (L63-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L63-L67)

```diff
-     var cD = aD(12939),
-       mD = aD(12942),
-       kD = aD(12951),
-       TD = aD(12955),
-       vD = aD(12960);
+     var EU = aU(13086),
+       cU = aU(13090),
+       XU = aU(13094),
+       dU = aU(13098),
+       HU = aU(13105);
```

#### 14. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L69-L72` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-regular.js#L69-L72) · [Before (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-regular.js#L69-L72)

```diff
-       copy: cD.f,
-       flag: mD.i,
-       heart: kD.e,
-       "user-friends": TD.e,
+       copy: EU.d,
+       flag: cU.g,
+       heart: XU.g,
+       "user-friends": dU.f,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/icons-solid.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/icons-solid.js` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6)

#### 1. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L4)

```diff
-   11311: (DD, ED, aD) => {
+   11452: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L8-L37` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L8-L12) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L8-L37)

```diff
-     var cD = aD(11316),
-       mD = aD(11324),
-       kD = aD(11333),
-       TD = aD(11348),
-       vD = aD(11354),
-       nD = aD(11342),
-       sD = aD(11363),
-       ID = aD(11372),
-       uD = aD(11374),
-       yD = aD(11376),
-       SD = aD(11385),
-       CD = aD(11388),
-       FD = aD(11391),
-       jD = aD(11398),
-       VD = aD(11405),
-       eD = aD(11413),
- ... (14 more removed lines; see GitHub link above)
+     var EU = aU(11456),
+       cU = aU(11474),
+       XU = aU(11477),
+       dU = aU(11490),
+       HU = aU(11494),
```

#### 3. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L39-L43` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L14-L17) · [Before (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L39-L43)

```diff
-       JD = aD(11491),
-       RD = aD(11498),
-       XD = aD(11500),
-       oD = aD(11508),
-       LD = aD(11515),
+       hU = aU(11497),
+       DU = aU(11504),
+       vU = aU(11510),
+       AU = aU(11517),
```

#### 4. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L45-L49` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L19-L21) · [Before (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L45-L49)

```diff
-       iD = aD(11524),
-       zD = aD(11528),
-       fD = aD(11534),
-       lD = aD(11543),
-       hD = aD(11548),
+       MU = aU(11530),
+       KU = aU(11537),
+       VU = aU(11545),
```

#### 5. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L51-L69` → after: `L23-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L23-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L23-L42) · [Before (L51-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L51-L69)

```diff
-       UD = aD(11559),
-       pD = aD(11566),
-       gD = aD(11575),
-       ZD = aD(11580),
-       OD = aD(11583),
-       dD = aD(1918),
-       DE = aD(11585),
-       EE = aD(11591),
-       aE = aD(11596),
-       cE = aD(11604),
-       mE = aD(11610),
-       kE = aD(11615),
-       TE = aD(11624),
-       vE = aD(11630),
-       nE = aD(11636),
-       sE = aD(11648),
- ... (3 more removed lines; see GitHub link above)
+       CU = aU(11557),
+       rU = aU(11565),
+       TU = aU(11549),
+       fU = aU(11568),
+       WU = aU(11572),
+       qU = aU(11578),
+       lU = aU(11581),
+       RU = aU(11584),
+       FU = aU(11586),
+       PU = aU(11589),
+       IU = aU(11598),
+       ZU = aU(11606),
+       xU = aU(11614),
+       zU = aU(11620),
+       BU = aU(11629),
+       uU = aU(11632),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L71` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L44) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L71)

```diff
-       CE = aD(11673),
+       iU = aU(11677),
```

#### 7. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L73-L74` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L46-L50) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L73-L74)

```diff
-       jE = aD(11687),
-       VE = aD(11696),
+       eU = aU(11685),
+       QU = aU(11688),
+       tU = aU(11690),
+       JU = aU(11697),
+       yU = aU(11699),
```

#### 8. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L76` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L52) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L76)

```diff
-       bE = aD(11709),
+       oU = aU(11708),
```

#### 9. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L79-L86` → after: `L55-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L55-L66) · [Before (L79-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L79-L86)

```diff
-       ME = aD(11722),
-       AE = aD(11726),
-       PE = aD(11734),
-       NE = aD(11740),
-       GE = aD(11751),
-       tE = aD(11758),
-       KE = aD(11766),
-       HE = aD(11775),
+       wU = aU(11723),
+       OU = aU(1935),
+       Up = aU(11725),
+       pp = aU(11731),
+       ap = aU(11735),
+       Ep = aU(11744),
+       cp = aU(11753),
+       Xp = aU(11761),
+       dp = aU(11768),
+       Hp = aU(11772),
+       sp = aU(11777),
+       hp = aU(11784),
```

#### 10. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L89` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L69) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L89)

```diff
-       qE = aD(11800),
+       Ap = aU(11801),
```

#### 11. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L91-L93` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L71-L73) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L91-L93)

```diff
-       JE = aD(11817),
-       RE = aD(11825),
-       XE = aD(11833),
+       Mp = aU(11816),
+       Kp = aU(11824),
+       Vp = aU(11830),
```

#### 12. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L95-L98` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L75-L77) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L95-L98)

```diff
-       LE = aD(11846),
-       xE = aD(11854),
-       iE = aD(11748),
-       zE = aD(11856),
+       Cp = aU(11844),
+       rp = aU(11848),
+       Tp = aU(11851),
```

#### 13. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L101-L103` → after: `L80-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L80-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L80-L84) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L101-L103)

```diff
-       hE = aD(11875),
-       YE = aD(11883),
-       UE = aD(11891),
+       qp = aU(11873),
+       lp = aU(11882),
+       Rp = aU(11887),
+       Fp = aU(11896),
+       Pp = aU(11902),
```

#### 14. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L105-L108` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L86) · [Before (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L105-L108)

```diff
-       gE = aD(11895),
-       ZE = aD(11915),
-       OE = aD(11917),
-       dE = aD(11921),
+       Zp = aU(11913),
```

#### 15. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L111-L112` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L91) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L111-L112)

```diff
-       aa = aD(11948),
-       ca = aD(11956),
+       Np = aU(11958),
```

#### 16. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L114-L116` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L93-L94) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L114-L116)

```diff
-       ka = aD(11962),
-       Ta = aD(11970),
-       va = aD(11978),
+       Gp = aU(11968),
+       Sp = aU(11972),
```

#### 17. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L118-L124` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L96-L102) · [Before (L118-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L118-L124)

```diff
-       sa = aD(11645),
-       Ia = aD(11987),
-       ua = aD(11993),
-       ya = aD(11996),
-       Sa = aD(11998),
-       Ca = aD(12006),
-       Fa = aD(12013),
+       jp = aU(11982),
+       ep = aU(11890),
+       Qp = aU(11990),
+       tp = aU(11997),
+       Jp = aU(12001),
+       yp = aU(12010),
+       kp = aU(12012),
```

#### 18. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L127-L145` → after: `L105-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L105-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L105-L113) · [Before (L127-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L127-L145)

```diff
-       ea = aD(11935),
-       ba = aD(12033),
-       Wa = aD(12041),
-       wa = aD(12047),
-       Ma = aD(12056),
-       Aa = aD(12062),
-       Pa = aD(12064),
-       Na = aD(12069),
-       Ga = aD(12077),
-       ta = aD(12081),
-       Ka = aD(12086),
-       Ha = aD(12088),
-       Qa = aD(12097),
-       ra = aD(12100),
-       qa = aD(12108),
-       Ba = aD(12111),
- ... (3 more removed lines; see GitHub link above)
+       mp = aU(12023),
+       wp = aU(12040),
+       Op = aU(12049),
+       Ua = aU(12053),
+       pa = aU(12061),
+       aa = aU(12067),
+       Ea = aU(12076),
+       ca = aU(12084),
+       Xa = aU(12087),
```

#### 19. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L148` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L122) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L148)

```diff
-       xa = aD(12136),
+       Ma = aU(12132),
```

#### 20. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L150-L152` → after: `L124-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L124-L129) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L150-L152)

```diff
-       za = aD(12147),
-       fa = aD(12153),
-       la = aD(12160),
+       Va = aU(12141),
+       ba = aU(12148),
+       Ca = aU(12151),
+       ra = aU(12065),
+       Ta = aU(12158),
+       fa = aU(12164),
```

#### 21. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L155-L165` → after: `L132-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L132-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L132-L143) · [Before (L155-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L155-L165)

```diff
-       Ua = aD(12180),
-       pa = aD(12188),
-       ga = aD(12192),
-       Za = aD(12199),
-       Oa = aD(12208),
-       da = aD(12212),
-       Dc = aD(12215),
-       Ec = aD(12219),
-       ac = aD(12224),
-       cc = aD(12233),
-       mc = aD(12240),
+       la = aU(12183),
+       Ra = aU(12190),
+       Fa = aU(12197),
+       Pa = aU(12201),
+       Ia = aU(12204),
+       Za = aU(12209),
+       xa = aU(12214),
+       za = aU(12231),
+       Ba = aU(12238),
+       ua = aU(12241),
+       Ya = aU(12247),
+       Na = aU(12254),
```

#### 22. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L167-L181` → after: `L145-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L145-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L145-L164) · [Before (L167-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L167-L181)

```diff
-       Tc = aD(12261),
-       vc = aD(12267),
-       nc = aD(12273),
-       sc = aD(12282),
-       Ic = aD(12291),
-       uc = aD(12299),
-       yc = aD(12309),
-       Sc = aD(12316),
-       Cc = aD(12322),
-       Fc = aD(12329),
-       jc = aD(12337),
-       Vc = aD(12346),
-       ec = aD(12353),
-       bc = aD(12357),
-       Wc = aD(12366),
+       Ga = aU(12258),
+       Sa = aU(12222),
+       ia = aU(12262),
+       ja = aU(12270),
+       ea = aU(12279),
+       Qa = aU(12284),
+       ta = aU(12293),
+       Ja = aU(12296),
+       ya = aU(12304),
+       ka = aU(12307),
+       oa = aU(12314),
+       ga = aU(12319),
+       ma = aU(12323),
+       wa = aU(12325),
+       Oa = aU(12332),
+       UE = aU(12339),
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L183-L191` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L166-L170) · [Before (L183-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L183-L191)

```diff
-       Mc = aD(12380),
-       Ac = aD(11909),
-       Pc = aD(12384),
-       Nc = aD(12387),
-       Gc = aD(12395),
-       tc = aD(12403),
-       Kc = aD(11780),
-       Hc = aD(12247),
-       Qc = aD(12405),
+       dE = aU(12385),
+       HE = aU(12389),
+       sE = aU(12391),
+       hE = aU(12394),
+       DE = aU(12401),
```

#### 24. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L194-L199` → after: `L173-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L173-L176) · [Before (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L194-L199)

```diff
-       Bc = aD(12424),
-       Jc = aD(12427),
-       Rc = aD(12435),
-       Xc = aD(12442),
-       oc = aD(12451),
-       Lc = aD(11319),
+       nE = aU(12430),
+       ME = aU(12438),
+       KE = aU(12446),
+       VE = aU(12454),
```

#### 25. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L201-L215` → after: `L178-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L178-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L178-L193) · [Before (L201-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L201-L215)

```diff
-       ic = aD(12460),
-       zc = aD(12468),
-       fc = aD(12477),
-       lc = aD(12484),
-       hc = aD(12488),
-       Yc = aD(12497),
-       Uc = aD(12510),
-       pc = aD(12512),
-       gc = aD(12515),
-       Zc = aD(12520),
-       Oc = aD(12522),
-       dc = aD(12529),
-       Dm = aD(12503),
-       Em = aD(12532),
-       am = aD(11719),
+       CE = aU(12459),
+       rE = aU(12465),
+       TE = aU(12472),
+       fE = aU(12478),
+       WE = aU(12481),
+       qE = aU(12489),
+       lE = aU(12035),
+       RE = aU(12498),
+       FE = aU(12506),
+       PE = aU(12514),
+       IE = aU(12521),
+       ZE = aU(11918),
+       xE = aU(12379),
+       zE = aU(12524),
+       BE = aU(12530),
+       uE = aU(12537),
```

#### 26. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L217-L240` → after: `L195-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L195-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L195-L219) · [Before (L217-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L217-L240)

```diff
-       mm = aD(12545),
-       km = aD(12552),
-       Tm = aD(12558),
-       nm = aD(12555),
-       sm = aD(12561),
-       Im = aD(12565),
-       um = aD(12574),
-       ym = aD(12583),
-       Sm = aD(12591),
-       Cm = aD(12597),
-       Fm = aD(12601),
-       jm = aD(12606),
-       Vm = aD(12610),
-       em = aD(12614),
-       bm = aD(12620),
-       Wm = aD(12624),
- ... (8 more removed lines; see GitHub link above)
+       NE = aU(12548),
+       LE = aU(12550),
+       GE = aU(12556),
+       SE = aU(12560),
+       iE = aU(11465),
+       jE = aU(12568),
+       eE = aU(12576),
+       QE = aU(12581),
+       tE = aU(12590),
+       JE = aU(12594),
+       yE = aU(12603),
+       kE = aU(12605),
+       oE = aU(12619),
+       gE = aU(12625),
+       mE = aU(12627),
+       wE = aU(12630),
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L242-L245` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L221-L223) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L242-L245)

```diff
-       Qm = aD(12683),
-       rm = aD(12689),
-       qm = aD(12696),
-       Bm = aD(12704),
+       hc = aU(12688),
+       Dc = aU(12695),
+       vc = aU(12701),
```

#### 28. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L247-L254` → after: `L225-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L225-L228) · [Before (L247-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L247-L254)

```diff
-       Rm = aD(12712),
-       Xm = aD(12715),
-       om = aD(12719),
-       Lm = aD(12723),
-       xm = aD(11813),
-       im = aD(12732),
-       zm = aD(12739),
-       fm = aD(12741),
+       nc = aU(12718),
+       Mc = aU(12727),
+       Kc = aU(12735),
+       Vc = aU(12744),
```

#### 29. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L259-L265` → after: `L233-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L233-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L233-L241) · [Before (L259-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L259-L265)

```diff
-       pm = aD(12770),
-       gm = aD(12778),
-       Zm = aD(12781),
-       Om = aD(12789),
-       dm = aD(12798),
-       Dk = aD(12805),
-       Ek = aD(12808),
+       fc = aU(12422),
+       Wc = aU(12764),
+       qc = aU(12772),
+       lc = aU(12779),
+       Rc = aU(12782),
+       Fc = aU(12785),
+       Pc = aU(12790),
+       Ic = aU(12796),
+       Zc = aU(12803),
```

#### 30. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L267-L279` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L243-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L243-L254) · [Before (L267-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L267-L279)

```diff
-       ck = aD(12820),
-       mk = aD(12827),
-       kk = aD(12829),
-       Tk = aD(12837),
-       vk = aD(12839),
-       nk = aD(12842),
-       sk = aD(12845),
-       Ik = aD(12848),
-       uk = aD(12856),
-       yk = aD(12860),
-       Sk = aD(12868),
-       Ck = aD(12871),
-       Fk = aD(12877),
+       zc = aU(12821),
+       Bc = aU(12825),
+       uc = aU(12832),
+       Yc = aU(12838),
+       Nc = aU(12840),
+       Lc = aU(12846),
+       Gc = aU(12850),
+       Sc = aU(12859),
+       ic = aU(11949),
+       jc = aU(12865),
+       ec = aU(12867),
+       Qc = aU(12873),
```

#### 31. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L281-L283` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L256-L257) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L281-L283)

```diff
-       Vk = aD(12882),
-       ek = aD(12890),
-       bk = aD(12892),
+       Jc = aU(12888),
+       yc = aU(12894),
```

#### 32. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L285-L288` → after: `L259-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L259-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L259-L288) · [Before (L285-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L285-L288)

```diff
-       wk = aD(12905),
-       Mk = aD(12912),
-       Ak = aD(12920),
-       Pk = aD(12927);
+       oc = aU(12908),
+       gc = aU(12911),
+       mc = aU(12916),
+       wc = aU(12921),
+       Oc = aU(12930),
+       UX = aU(12934),
+       pX = aU(12942),
+       aX = aU(12950),
+       EX = aU(12953),
+       cX = aU(12957),
+       XX = aU(12963),
+       dX = aU(12969),
+       HX = aU(12973),
+       sX = aU(12979),
+       hX = aU(12984),
+       DX = aU(12990),
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L290-L294` → after: `L290-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L290-L294) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L290-L294)

```diff
-       add: cD.g,
-       "alarm-clock": mD.h,
-       "angle-double-up": kD.g,
-       "angle-down": TD.g,
-       "angle-up": vD.g,
+       add: EU.e,
+       "alarm-clock": cU.g,
+       "angle-double-up": XU.f,
+       "angle-down": dU.d,
+       "angle-up": HU.f,
```

#### 34. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L296)

```diff
-       archway: sD.c,
+       archway: hU.d,
```

#### 35. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L299-L301` → after: `L299-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L299-L301) · [Before (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L299-L301)

```diff
-       "arrow-right": yD.d,
-       "arrow-up": SD.g,
-       "arrow-up-from-line": CD.c,
+       "arrow-right": AU.f,
+       "arrow-up": nU.d,
+       "arrow-up-from-line": MU.h,
```

#### 36. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L304)

```diff
-       "arrows-h": VD.h,
+       "arrows-h": bU.g,
```

#### 37. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L308-L310` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L308-L310) · [Before (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L308-L310)

```diff
-       award: wD.d,
-       backpack: MD.f,
-       ban: AD.d,
+       award: fU.e,
+       backpack: WU.e,
+       ban: qU.g,
```

#### 38. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L312-L316` → after: `L312-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L312-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L312-L316) · [Before (L312-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L312-L316)

```diff
-       bed: ND.d,
-       bee: GD.f,
-       bell: tD.f,
-       bells: KD.h,
-       "block-brick": HD.f,
+       bed: RU.g,
+       bee: FU.i,
+       bell: PU.h,
+       bells: IU.d,
+       "block-brick": ZU.c,
```

#### 39. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L319)

```diff
-       bookmark: qD.h,
+       bookmark: BU.g,
```

#### 40. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L321-L328` → after: `L321-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L321-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L321-L328) · [Before (L321-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L321-L328)

```diff
-       bug: JD.e,
-       calendar: RD.h,
-       "camera-alt": XD.g,
-       "candy-cane": oD.h,
-       "caret-down": LD.d,
-       "caret-left": xD.g,
-       "caret-right": iD.g,
-       "caret-up": zD.d,
+       bug: YU.f,
+       calendar: NU.g,
+       "camera-alt": LU.f,
+       "candy-cane": GU.f,
+       "caret-down": SU.h,
+       "caret-left": iU.e,
+       "caret-right": jU.e,
+       "caret-up": eU.h,
```

#### 41. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L330)

```diff
-       check: lD.e,
+       check: tU.f,
```

#### 42. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L332-L335` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L332-L335) · [Before (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L332-L335)

```diff
-       "chess-rook": YD.g,
-       "child-reaching": UD.i,
-       circle: pD.e,
-       "circle-check": gD.d,
+       "chess-rook": yU.e,
+       "child-reaching": kU.f,
+       circle: oU.d,
+       "circle-check": gU.g,
```

#### 43. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L338-L339` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L338-L339) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L338-L339)

```diff
-       "circle-question": dD.d,
-       "circle-xmark": DE.e,
+       "circle-question": OU.g,
+       "circle-xmark": Up.d,
```

#### 44. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L341-L345` → after: `L341-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L341-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L341-L345) · [Before (L341-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L341-L345)

```diff
-       clover: aE.f,
-       "cloud-bolt": cE.h,
-       "cloud-fog": mE.e,
-       "cloud-rain": kE.c,
-       "cloud-snow": TE.f,
+       clover: ap.e,
+       "cloud-bolt": Ep.g,
+       "cloud-fog": cp.g,
+       "cloud-rain": Xp.i,
+       "cloud-snow": dp.g,
```

#### 45. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L347-L348) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L347-L348)

```diff
-       cog: nE.h,
-       coins: sE.i,
+       cog: sp.f,
+       coins: hp.h,
```

#### 46. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L350-L352` → after: `L350-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L350-L352) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L350-L352)

```diff
-       "comment-smile": uE.g,
-       commenting: yE.e,
-       compress: SE.e,
+       "comment-smile": vp.e,
+       commenting: Ap.g,
+       compress: np.d,
```

#### 47. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L354-L356` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L354-L356) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L354-L356)

```diff
-       cookie: FE.f,
-       copy: jE.e,
-       crosshairs: VE.e,
+       cookie: Kp.g,
+       copy: Vp.f,
+       crosshairs: bp.g,
```

#### 48. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L358-L359` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L358-L359) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L358-L359)

```diff
-       cube: bE.g,
-       cubes: WE.h,
+       cube: rp.d,
+       cubes: Tp.f,
```

#### 49. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L361-L367` → after: `L361-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L361-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L361-L367) · [Before (L361-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L361-L367)

```diff
-       deer: ME.h,
-       desktop: AE.d,
-       dice: PE.f,
-       dizzy: NE.e,
-       "door-closed": GE.e,
-       "door-open": tE.i,
-       download: KE.g,
+       deer: Wp.f,
+       desktop: qp.g,
+       dice: lp.c,
+       dizzy: Rp.d,
+       "door-closed": Fp.d,
+       "door-open": Pp.h,
+       download: Ip.f,
```

#### 50. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L371)

```diff
-       exclamation: qE.f,
+       exclamation: Bp.d,
```

#### 51. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L373-L376` → after: `L373-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L373-L376) · [Before (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L373-L376)

```diff
-       expand: JE.g,
-       "external-link": RE.d,
-       eye: XE.f,
-       "eye-slash": LE.e,
+       expand: Np.c,
+       "external-link": Lp.g,
+       eye: Gp.e,
+       "eye-slash": ip.c,
```

#### 52. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L380)

```diff
-       "face-raised-eyebrow": zE.g,
+       "face-raised-eyebrow": Qp.d,
```

#### 53. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L382-L383` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L382-L383) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L382-L383)

```diff
-       "face-worried": lE.e,
-       "feather-alt": hE.i,
+       "face-worried": Jp.d,
+       "feather-alt": yp.h,
```

#### 54. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L385-L386` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L385-L386) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L385-L386)

```diff
-       "file-alt": UE.g,
-       "file-clipboard": pE.h,
+       "file-alt": op.c,
+       "file-clipboard": gp.c,
```

#### 55. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L388-L393` → after: `L388-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L388-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L388-L393) · [Before (L388-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L388-L393)

```diff
-       "file-text": ZE.e,
-       film: OE.e,
-       fire: dE.d,
-       "fist-raised": Da.e,
-       flag: Ea.i,
-       folder: aa.h,
+       "file-text": wp.g,
+       film: Op.d,
+       fire: Ua.f,
+       "fist-raised": pa.g,
+       flag: aa.f,
+       folder: Ea.f,
```

#### 56. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L395-L397` → after: `L395-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L395-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L395-L397) · [Before (L395-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L395-L397)

```diff
-       "folder-open": ma.g,
-       gamepad: ka.f,
-       "gamepad-modern": Ta.c,
+       "folder-open": Xa.f,
+       gamepad: da.d,
+       "gamepad-modern": Ha.e,
```

#### 57. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L399)

```diff
-       gavel: na.g,
+       gavel: ha.i,
```

#### 58. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L401-L404` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L401-L404) · [Before (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L401-L404)

```diff
-       gem: Ia.g,
-       gift: ua.f,
-       "gingerbread-man": ya.e,
-       globe: Sa.i,
+       gem: va.e,
+       gift: Aa.g,
+       "gingerbread-man": na.g,
+       globe: Ma.d,
```

#### 59. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L406-L408` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L406-L408) · [Before (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L406-L408)

```diff
-       "grid-2": Fa.e,
-       hammer: ja.f,
-       "hand-back-point-up": Va.d,
+       "grid-2": Va.g,
+       hammer: ba.e,
+       "hand-back-point-up": Ca.f,
```

#### 60. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L410-L412` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L410-L412) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L410-L412)

```diff
-       "hand-holding-medical": ba.f,
-       "hand-point-left": Wa.c,
-       "hand-wave": wa.g,
+       "hand-holding-medical": Ta.g,
+       "hand-point-left": fa.d,
+       "hand-wave": Wa.d,
```

#### 61. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L414-L419` → after: `L414-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L414-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L414-L419) · [Before (L414-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L414-L419)

```diff
-       "hat-santa": Aa.d,
-       "hat-winter": Pa.d,
-       "hat-witch": Na.h,
-       "hat-wizard": Ga.e,
-       heart: ta.g,
-       "heart-crack": Ka.e,
+       "hat-santa": la.e,
+       "hat-winter": Ra.h,
+       "hat-witch": Fa.f,
+       "hat-wizard": Pa.h,
+       heart: Ia.c,
+       "heart-crack": Za.d,
```

#### 62. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L421-L422` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L421-L422) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L421-L422)

```diff
-       history: Qa.f,
-       "horse-saddle": ra.i,
+       history: za.e,
+       "horse-saddle": Ba.d,
```

#### 63. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L424-L425) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L424-L425)

```diff
-       "hourglass-clock": Ba.f,
-       "hourglass-empty": Ja.f,
+       "hourglass-clock": Ya.g,
+       "hourglass-empty": Na.g,
```

#### 64. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L427-L428` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L427-L428) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L427-L428)

```diff
-       "ice-skate": Ra.g,
-       icicles: Xa.f,
+       "ice-skate": La.e,
+       icicles: Ga.g,
```

#### 65. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L431-L438` → after: `L431-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L431-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L431-L438) · [Before (L431-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L431-L438)

```diff
-       "image-slash": xa.g,
-       "info-circle": ia.f,
-       joystick: za.f,
-       "lamp-street": fa.h,
-       "layer-group": la.h,
-       "left-from-bracket": ha.f,
-       lightbulb: Ya.f,
-       link: Ua.f,
+       "image-slash": ja.f,
+       "info-circle": ea.d,
+       joystick: Qa.i,
+       "lamp-street": ta.g,
+       "layer-group": Ja.d,
+       "left-from-bracket": ya.e,
+       lightbulb: ka.e,
+       link: oa.e,
```

#### 66. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L440)

```diff
-       "list-squares": ga.g,
+       "list-squares": ma.d,
```

#### 67. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L443)

```diff
-       lock: da.f,
+       lock: UE.d,
```

#### 68. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L446-L449` → after: `L446-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L446-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L446-L449) · [Before (L446-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L446-L449)

```diff
-       "magnifying-glass-plus": ac.d,
-       "hand-holding-box": cc.g,
-       male: mc.h,
-       "map-marker-check": kc.g,
+       "magnifying-glass-plus": EE.i,
+       "hand-holding-box": cE.d,
+       male: XE.i,
+       "map-marker-check": dE.f,
```

#### 69. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L451-L453` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L451-L453) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L451-L453)

```diff
-       "map-marker-xmark": vc.d,
-       "masks-theater": nc.i,
-       "message-lines": sc.e,
+       "map-marker-xmark": sE.e,
+       "masks-theater": hE.g,
+       "message-lines": DE.f,
```

#### 70. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L455-L465` → after: `L455-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L455-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L455-L465) · [Before (L455-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L455-L465)

```diff
-       "minus-square": uc.e,
-       mitten: yc.i,
-       "mobile-screen-button": Sc.f,
-       moon: Cc.h,
-       mouse: Fc.d,
-       "mug-hot": jc.g,
-       music: Vc.e,
-       "music-slash": ec.f,
-       navicon: bc.g,
-       palette: Wc.i,
-       pants: wc.e,
+       "minus-square": AE.d,
+       mitten: nE.f,
+       "mobile-screen-button": ME.h,
+       moon: KE.e,
+       mouse: VE.f,
+       "mug-hot": bE.h,
+       music: CE.f,
+       "music-slash": rE.e,
+       navicon: TE.e,
+       palette: fE.h,
+       pants: WE.f,
```

#### 71. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L469-L471` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L469-L471) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L469-L471)

```diff
-       paw: Nc.h,
-       pen: Gc.d,
-       "pen-field": tc.g,
+       paw: FE.f,
+       pen: PE.h,
+       "pen-field": IE.f,
```

#### 72. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L474)

```diff
-       "person-arrow-down-to-line": Qc.c,
+       "person-arrow-down-to-line": zE.e,
```

#### 73. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L476)

```diff
-       "person-falling-burst": qc.g,
+       "person-falling-burst": uE.i,
```

#### 74. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L478)

```diff
-       "person-skiing": Jc.f,
+       "person-skiing": NE.d,
```

#### 75. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L480-L481` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L480-L481) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L480-L481)

```diff
-       "person-walking": Xc.i,
-       play: oc.d,
+       "person-walking": GE.h,
+       play: SE.g,
```

#### 76. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L483-L490` → after: `L483-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L483-L490) · [Before (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L483-L490)

```diff
-       "plus-circle": xc.f,
-       "power-off": ic.d,
-       qrcode: zc.e,
-       rainbow: fc.f,
-       "ranking-star": lc.g,
-       recycle: hc.e,
-       "redo-alt": Yc.g,
-       refresh: Uc.e,
+       "plus-circle": jE.g,
+       "power-off": eE.g,
+       qrcode: QE.f,
+       rainbow: tE.d,
+       "ranking-star": JE.h,
+       recycle: yE.g,
+       "redo-alt": kE.c,
+       refresh: oE.f,
```

#### 77. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L492-L494` → after: `L492-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L492-L494) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L492-L494)

```diff
-       robot: gc.h,
-       "rocket-launch": Zc.h,
-       "rotate-forward": Oc.e,
+       robot: mE.f,
+       "rocket-launch": wE.c,
+       "rotate-forward": OE.g,
```

#### 78. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L497)

```diff
-       scarf: Em.f,
+       scarf: ac.e,
```

#### 79. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L499)

```diff
-       search: cm.f,
+       search: cc.g,
```

#### 80. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L501)

```diff
-       "shield-alt": km.e,
+       "shield-alt": dc.g,
```

#### 81. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L504-L507` → after: `L504-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L504-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L504-L507) · [Before (L504-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L504-L507)

```diff
-       shirt: sm.f,
-       shoe: Im.d,
-       "shopping-cart": um.g,
-       "sign-out-alt": ym.h,
+       shirt: hc.g,
+       shoe: Dc.e,
+       "shopping-cart": vc.e,
+       "sign-out-alt": Ac.e,
```

#### 82. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L511-L514` → after: `L511-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L511-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L511-L514) · [Before (L511-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L511-L514)

```diff
-       snowflake: jm.h,
-       snowman: Vm.i,
-       sparkle: em.g,
-       "square-dashed": Wm.c,
+       snowflake: Vc.g,
+       snowman: bc.f,
+       sparkle: Cc.d,
+       "square-dashed": Tc.e,
```

#### 83. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L516-L520` → after: `L516-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L516-L520) · [Before (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L516-L520)

```diff
-       star: Mm.e,
-       "star-christmas": bm.e,
-       stopwatch: Am.h,
-       store: Pm.g,
-       subtract: Nm.g,
+       star: Wc.i,
+       "star-christmas": rc.g,
+       stopwatch: qc.e,
+       store: lc.e,
+       subtract: Rc.e,
```

#### 84. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L522-L531` → after: `L522-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L522-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L522-L531) · [Before (L522-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L522-L531)

```diff
-       sword: tm.e,
-       swords: Km.f,
-       sync: Hm.d,
-       "t-shirt": Ak.c,
-       "tachometer-alt": Qm.c,
-       "tachometer-alt-fast": rm.g,
-       "teddy-bear": qm.g,
-       terminal: Bm.h,
-       "thumbs-up": Jm.c,
-       "ticket-perforated": Rm.e,
+       sword: Pc.d,
+       swords: Ic.g,
+       sync: Zc.f,
+       "t-shirt": qX.d,
+       "tachometer-alt": xc.d,
+       "tachometer-alt-fast": zc.e,
+       "teddy-bear": Bc.d,
+       terminal: uc.f,
+       "thumbs-up": Yc.e,
+       "ticket-perforated": Nc.i,
```

#### 85. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L534)

```diff
-       "tree-christmas": Lm.h,
+       "tree-christmas": Sc.g,
```

#### 86. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L536-L537` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L536-L537) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L536-L537)

```diff
-       trophy: im.g,
-       truck: zm.e,
+       trophy: jc.f,
+       truck: ec.f,
```

#### 87. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L540)

```diff
-       upload: lm.f,
+       upload: tc.d,
```

#### 88. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L542)

```diff
-       "user-astronaut": Ym.f,
+       "user-astronaut": yc.e,
```

#### 89. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L544-L545` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L544-L545) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L544-L545)

```diff
-       "user-clock": pm.d,
-       "user-friends": gm.g,
+       "user-clock": oc.g,
+       "user-friends": gc.f,
```

#### 90. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L548)

```diff
-       "user-magnifying-glass": dm.g,
+       "user-magnifying-glass": Oc.e,
```

#### 91. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L550) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L550)

```diff
-       "user-plus": Ek.f,
+       "user-plus": pX.g,
```

#### 92. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L552-L555` → after: `L552-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L552-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L552-L555) · [Before (L552-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L552-L555)

```diff
-       "user-slash": ck.c,
-       "user-unlock": mk.d,
-       "users-crown": kk.d,
-       "users-gear": Tk.f,
+       "user-slash": EX.g,
+       "user-unlock": cX.c,
+       "users-crown": XX.e,
+       "users-gear": dX.g,
```

#### 93. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L557)

```diff
-       "video-camera": nk.d,
+       "video-camera": sX.h,
```

#### 94. `bundles/bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-5c02dd3dbc69089e3ce6a977d180dd18b63c8518ccf12666ca65f95608bc3bb6) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/icons-solid.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/icons-solid.js#L559)

```diff
-       "volume-down": Ik.e,
+       "volume-down": DX.g,
```
