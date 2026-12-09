# Changed — Bundle Modifications Report (Part 069 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `69 / 127` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 068](part-068.md) · [Part 070 →](part-070.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L499-L556` → after: `L834-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L834-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L834-L849) · [Before (L499-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L499-L556)

```diff
-       }));
-       return Qe ? await Qe : le.authToken
-     }
- 
-     function YQ(ee) {
-       return QQ(ee, (ee => {
-         if (!rQ(ee)) throw Le.create("not-registered");
-         const Qe = ee.authToken;
-         return 1 === (je = Qe).requestStatus && je.requestTime + Fe < Date.now() ? Object.assign(Object.assign({}, ee), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : ee;
-         var je
-       }))
-     }
- ... (42 more removed lines; see GitHub link above)
+         let Qt = null;
+         if (It(tt) && (Qt = ot.shadowRoot(tt)))
+           for (const tt of Array.from(ot.childNodes(Qt))) {
+             const ht = ep(tt, pt);
+             ht && (Yt(Qt) && (ht.isShadow = !0), gt.childNodes.push(ht))
+           }
+       }
+       const nt = ot.parentNode(tt);
+       return nt && Qt(nt) && Yt(nt) && (gt.isShadow = !0), gt.type === Gt.Element && "iframe" === gt.tagName && function(tt, pt, ht) {
+         const Lt = tt.contentWindow;
+         if (!Lt) return;
+         let Rt, At = !1;
+         try {
+           Rt = Lt.document.readyState
+         } catch (Ut) {
+           return
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L558-L571` → after: `L851-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L851-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L851-L857) · [Before (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L558-L571)

```diff
-       },
-       wQ = ee => {
-         const Qe = ee.getProvider("app").getImmediate(),
-           je = (0, le.w)(Qe, iQ).getImmediate();
-         return {
-           getId: () => async function(ee) {
-             const Qe = ee,
-               {
-                 installationEntry: je,
-                 registrationPromise: le
-               } = await jQ(Qe);
-             return le ? le.catch(console.error) : nQ(Qe).catch(console.error), je.fid
-           }(je),
-           getToken: ee => oQ(je, ee)
+         if ("complete" !== Rt) {
+           const Lt = setTimeout((() => {
+             At || (pt(), At = !0)
+           }), ht);
+           return void tt.addEventListener("load", (() => {
+             clearTimeout(Lt), At = !0, pt()
+           }))
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L573-L577` → after: `L859-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L859-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L859-L937) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L573-L577)

```diff
-       };
-     (0, le.A)(new Re.f(iQ, AQ, "PUBLIC")), (0, le.A)(new Re.f("installations-internal", wQ, "PRIVATE")), (0, le.T)(he, Ge), (0, le.T)(he, Ge, "esm2017");
-     const fQ = "analytics",
-       NQ = "https://www.googletagmanager.com/gtag/js",
-       PQ = new Me.f("@firebase/analytics"),
+         const bt = "about:blank";
+         if (Lt.location.href !== bt || tt.src === bt || "" === tt.src) return setTimeout(pt, 0), tt.addEventListener("load", pt);
+         tt.addEventListener("load", pt)
+       }(tt, (() => {
+         const pt = tt.contentDocument;
+         if (pt && Bt) {
+           const ht = ep(pt, {
+             doc: pt,
+             mirror: Lt,
+             blockClass: Rt,
+             blockSelector: At,
+             needsMask: st,
+             maskTextClass: bt,
+             maskTextSelector: Ut,
+             skipChild: !1,
+             inlineStylesheet: kt,
+ ... (63 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L579-L590` → after: `L939-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L939-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L939-L945) · [Before (L579-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L579-L590)

```diff
-         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
-         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
-         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
-         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
-         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
-         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
-         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
-         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
-         "no-client-id": 'The "client_id" field is empty.',
-         "invalid-gtag-resource": "Trusted Types detected an invalid gtag resource: {$gtagURL}."
+         postcssPlugin: "postcss-custom-selectors",
+         prepare: () => ({
+           postcssPlugin: "postcss-custom-selectors",
+           AtRule: function(tt) {
+             tt.params.match(kp) && (tt.params = tt.params.replace(kp, "$1-$2"))
+           }
+         })
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L592` → after: `L947-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L947-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L947-L959) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L592)

```diff
-       pQ = new ae.d("analytics", "Analytics", mQ);
+       Tp = {
+         postcssPlugin: "postcss-hover-classes",
+         prepare: function() {
+           const tt = [];
+           return {
+             Rule: function(pt) {
+               -1 === tt.indexOf(pt) && (tt.push(pt), pt.selectors.forEach((function(tt) {
+                 tt.includes(":hover") && (pt.selector += ",\n" + tt.replace(/:hover/g, ".\\:hover"))
+               })))
+             }
+           }
+         }
+       };
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L595-L601` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L962) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L595-L601)

```diff
-       if (!ee.startsWith(NQ)) {
-         const Qe = pQ.create("invalid-gtag-resource", {
-           gtagURL: ee
-         });
-         return PQ.warn(Qe.message), ""
-       }
-       return ee
+       return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
```

#### 50. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L605` → after: `L966-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L966-L984) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L605)

```diff
-       return Promise.all(ee.map((ee => ee.catch((ee => ee)))))
+       if (tt.__esModule) return tt;
+       var pt = tt.default;
+       if ("function" == typeof pt) {
+         var ht = function tt() {
+           return this instanceof tt ? Reflect.construct(pt, arguments, this.constructor) : pt.apply(this, arguments)
+         };
+         ht.prototype = pt.prototype
+       } else ht = {};
+       return Object.defineProperty(ht, "__esModule", {
+         value: !0
+       }), Object.keys(tt).forEach((function(pt) {
+         var Lt = Object.getOwnPropertyDescriptor(tt, pt);
+         Object.defineProperty(ht, pt, Lt.get ? Lt : {
+           enumerable: !0,
+           get: function() {
+             return tt[pt]
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L608-L617` → after: `L990-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L990-L1024) · [Before (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L608-L617)

```diff
-     function SQ(ee, Qe) {
-       const je = function(ee, Qe) {
-           let je;
-           return window.trustedTypes && (je = window.trustedTypes.createPolicy(ee, Qe)), je
-         }("firebase-js-sdk-policy", {
-           createScriptURL: cQ
-         }),
-         le = document.createElement("script"),
-         Me = `${NQ}?l=${ee}&id=${Qe}`;
-       le.src = je ? null === je || void 0 === je ? void 0 : je.createScriptURL(Me) : Me, le.async = !0, document.head.appendChild(le)
+     function ip() {
+       if (fp) return Kp.exports;
+       fp = 1;
+       var tt = String,
+         pt = function() {
+           return {
+             isColorSupported: !1,
+             reset: tt,
+             bold: tt,
+             dim: tt,
+             italic: tt,
+             underline: tt,
+             inverse: tt,
+             hidden: tt,
+             strikethrough: tt,
+             black: tt,
+ ... (19 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L620-L674` → after: `L1034-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1034-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1034-L1074) · [Before (L620-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L620-L674)

```diff
-     function hQ(ee, Qe, je, le) {
-       return async function(Me) {
-         try {
-           for (var ae = arguments.length, Re = new Array(ae > 1 ? ae - 1 : 0), ne = 1; ne < ae; ne++) Re[ne - 1] = arguments[ne];
-           if ("event" === Me) {
-             const [le, Me] = Re;
-             await async function(ee, Qe, je, le, Me) {
-               try {
-                 let ae = [];
-                 if (Me && Me.send_to) {
-                   let ee = Me.send_to;
-                   Array.isArray(ee) || (ee = [ee]);
-                   const le = await vQ(je);
-                   for (const je of ee) {
-                     const ee = le.find((ee => ee.measurementId === je)),
-                       Me = ee && Qe[ee.appId];
- ... (39 more removed lines; see GitHub link above)
+     function Qp() {
+       if (Ip) return op;
+       Ip = 1;
+       let tt = ip(),
+         pt = qp;
+       class ht extends Error {
+         constructor(tt, pt, Lt, Rt, At, bt) {
+           super(tt), this.name = "CssSyntaxError", this.reason = tt, At && (this.file = At), Rt && (this.source = Rt), bt && (this.plugin = bt), "undefined" !== typeof pt && "undefined" !== typeof Lt && ("number" === typeof pt ? (this.line = pt, this.column = Lt) : (this.line = p … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(ht) {
+           if (!this.source) return "";
+           let Lt = this.source;
+           null == ht && (ht = tt.isColorSupported), pt && ht && (Lt = pt(Lt));
+ ... (25 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L678-L693` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1079) · [Before (L678-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L678-L693)

```diff
-     const GQ = new class {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = ee, this.intervalMillis = Qe
-       }
-       getThrottleMetadata(ee) {
-         return this.throttleMetadata[ee]
-       }
-       setThrottleMetadata(ee, Qe) {
-         this.throttleMetadata[ee] = Qe
-       }
-       deleteThrottleMetadata(ee) {
-         delete this.throttleMetadata[ee]
-       }
-     };
+     var Yp, Bp, Dp, Mp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, Np, wp, xp, Hp, Vp, cp, zp, ap, Ep, Sp, Jp, th, ph, hh, Lh, Rh, Ah, bh, Uh, Gh, eh, kh, mh, Th, Oh, rh, fh, Kh, ih, qh, oh, Ih, Qh, Yh, Bh, Dh = {};
```

#### 54. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L695-L699` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1081-L1082) · [Before (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L695-L699)

```diff
-     function FQ(ee) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": ee
-       })
+     function Mh() {
+       return Yp || (Yp = 1, Dh.isClean = Symbol("isClean"), Dh.my = Symbol("my")), Dh
```

#### 55. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L701-L749` → after: `L1084-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1084-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1084-L1170) · [Before (L701-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L701-L749)

```diff
-     async function gQ(ee) {
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GQ,
-         je = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: le,
-         apiKey: Me,
-         measurementId: ae
-       } = ee.options;
-       if (!le) throw pQ.create("no-app-id");
-       if (!Me) {
-         if (ae) return {
-           measurementId: ae,
-           appId: le
-         };
-         throw pQ.create("no-api-key")
-       }
- ... (33 more removed lines; see GitHub link above)
+ 
+     function Ch() {
+       if (Dp) return Bp;
+       Dp = 1;
+       const tt = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+ ... (71 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L781-L795` → after: `L1173-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1173-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1173-L1248) · [Before (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L781-L795)

```diff
-           return Re.json()
-         }(ee);
-         return Re.deleteThrottleMetadata(Ye), Qe
-       } catch (oe) {
-         const Qe = oe;
-         if (! function(ee) {
-             if (!(ee instanceof ae.g) || !ee.customData) return !1;
-             const Qe = Number(ee.customData.httpStatus);
-             return 429 === Qe || 500 === Qe || 503 === Qe || 504 === Qe
-           }(Qe)) {
-           if (Re.deleteThrottleMetadata(Ye), re) return PQ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${re} provided in the "measurementId" field in the local Firebase config. [${null===Qe||void 0===Qe?void 0:Qe.me … [truncated]
-             appId: Ye,
-             measurementId: re
-           };
-           throw oe
+           var Ut;
+           return "undefined" === typeof Rt && (Rt = tt[Lt]), bt.rawCache[Lt] = Rt, Rt
+         }
+         rawBeforeClose(tt) {
+           let pt;
+           return tt.walk((tt => {
+             if (tt.nodes && tt.nodes.length > 0 && "undefined" !== typeof tt.raws.after) return pt = tt.raws.after, pt.includes("\n") && (pt = pt.replace(/[^\n]+$/, "")), !1
+           })), pt && (pt = pt.replace(/\S/g, "")), pt
+         }
+         rawBeforeComment(tt, pt) {
+           let ht;
+           return tt.walkComments((tt => {
+             if ("undefined" !== typeof tt.raws.before) return ht = tt.raws.before, ht.includes("\n") && (ht = ht.replace(/[^\n]+$/, "")), !1
+           })), "undefined" === typeof ht ? ht = this.raw(pt, null, "beforeDecl") : ht && (ht = ht.replace(/\S/g, "")), ht
+         }
+         rawBeforeDecl(tt, pt) {
+ ... (60 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L818-L820` → after: `L1254-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1254-L1257) · [Before (L818-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L818-L820)

```diff
-     function TQ(ee) {
-       LQ = ee
-     }
+     function jh() {
+       if (Cp) return Mp;
+       Cp = 1;
+       let tt = Ch();
```

#### 58. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L822-L858` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1259-L1260) · [Before (L822-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L822-L858)

```diff
-     function UQ(ee) {
-       zQ = ee
-     }
-     async function qQ(ee, Qe, je, le, Me, Re, ne) {
-       var Ye;
-       const re = gQ(ee);
-       re.then((Qe => {
-         je[Qe.measurementId] = Qe.appId, ee.options.measurementId && Qe.measurementId !== ee.options.measurementId && PQ.warn(`The measurement ID in the local Firebase config (${ee.options.measurementId}) does not match the measurement ID fetched from the server (${Qe.measurement … [truncated]
-       })).catch((ee => PQ.error(ee))), Qe.push(re);
-       const oe = async function() {
-         if (!(0, ae.O)()) return PQ.warn(pQ.create("indexeddb-unavailable", {
-           errorInfo: "IndexedDB is not available in this environment."
-         }).message), !1;
-         try {
-           await (0, ae._)()
-         } catch (ee) {
- ... (21 more removed lines; see GitHub link above)
+       function pt(pt, ht) {
+         new tt(ht).stringify(pt)
```

#### 59. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L868-L871` → after: `L1265-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1265-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1265-L1271) · [Before (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L868-L871)

```diff
-     function kQ(ee) {
-       if (dQ) throw pQ.create("already-initialized");
-       ee.dataLayerName && (sQ = ee.dataLayerName), ee.gtagName && (bQ = ee.gtagName)
-     }
+     function lh() {
+       if (lp) return jp;
+       lp = 1;
+       let {
+         isClean: tt,
+         my: pt
+       } = Mh(), ht = Qp(), Lt = Ch(), Rt = jh();
```

#### 60. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L873-L881` → after: `L1273-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1273-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1273-L1280) · [Before (L873-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L873-L881)

```diff
-     function OQ(ee, Qe, je) {
-       ! function() {
-         const ee = [];
-         if ((0, ae.H)() && ee.push("This is a browser extension environment."), (0, ae.j)() || ee.push("Cookies are not available."), ee.length > 0) {
-           const Qe = ee.map(((ee, Qe) => `(${Qe+1}) ${ee}`)).join(" "),
-             je = pQ.create("invalid-analytics-context", {
-               errorInfo: Qe
-             });
-           PQ.warn(je.message)
+       function At(tt, pt) {
+         let ht = new tt.constructor;
+         for (let Lt in tt) {
+           if (!Object.prototype.hasOwnProperty.call(tt, Lt)) continue;
+           if ("proxyCache" === Lt) continue;
+           let Rt = tt[Lt],
+             bt = typeof Rt;
+           "parent" === Lt && "object" === bt ? pt && (ht[Lt] = pt) : "source" === Lt ? ht[Lt] = Rt : Array.isArray(Rt) ? ht[Lt] = Rt.map((tt => At(tt, ht))) : ("object" === bt && null !== Rt && (Rt = At(Rt)), ht[Lt] = Rt)
```

#### 61. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L883-L888` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1282) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L883-L888)

```diff
-       }();
-       const le = ee.options.appId;
-       if (!le) throw pQ.create("no-app-id");
-       if (!ee.options.apiKey) {
-         if (!ee.options.measurementId) throw pQ.create("no-api-key");
-         PQ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ee.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+         return ht
```

#### 62. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L890-L902` → after: `L1284-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1284-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1284-L1428) · [Before (L890-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L890-L902)

```diff
-       if (null != WQ[le]) throw pQ.create("already-exists", {
-         id: le
-       });
-       if (!dQ) {
-         ! function(ee) {
-           let Qe = [];
-           Array.isArray(window[ee]) ? Qe = window[ee] : window[ee] = Qe
-         }(sQ);
-         const {
-           wrappedGtag: ee,
-           gtagCore: Qe
-         } = function(ee, Qe, je, le, Me) {
-           let ae = function() {
+       class bt {
+         constructor() {
+           let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[tt] = !1, this[pt] = !0;
+           for (let tt in ht)
+             if ("nodes" === tt) {
+               this.nodes = [];
+               for (let pt of ht[tt]) "function" === typeof pt.clone ? this.append(pt.clone()) : this.append(pt)
+             } else this[tt] = ht[tt]
+         }
+         addToError(tt) {
+           if (tt.postcssNode = this, tt.stack && this.source && /\n\s{4}at /.test(tt.stack)) {
+             let pt = this.source;
+             tt.stack = tt.stack.replace(/\n\s{4}at /, `$&${pt.input.from}:${pt.start.line}:${pt.start.column}$&`)
+           }
+           return tt
+ ... (129 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L904-L908` → after: `L1430-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1430-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1430-L1458) · [Before (L904-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L904-L908)

```diff
-             window[le].push(arguments)
-           };
-           return window[Me] && "function" === typeof window[Me] && (ae = window[Me]), window[Me] = hQ(ae, ee, Qe, je), {
-             gtagCore: ae,
-             wrappedGtag: window[Me]
+             for (let tt of pt) tt === this ? Rt = !0 : Rt ? (this.parent.insertAfter(Lt, tt), Lt = tt) : this.parent.insertBefore(Lt, tt);
+             Rt || this.remove()
+           }
+           return this
+         }
+         root() {
+           let tt = this;
+           for (; tt.parent && "document" !== tt.parent.type;) tt = tt.parent;
+           return tt
+         }
+         toJSON(tt, pt) {
+           let ht = {},
+             Lt = null == pt;
+           pt = pt || new Map;
+           let Rt = 0;
+           for (let At in this) {
+ ... (13 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L910-L911` → after: `L1460-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1460-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1460-L1482) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L910-L911)

```diff
-         }(WQ, CQ, yQ, sQ, bQ);
-         HQ = ee, IQ = Qe, dQ = !0
+           return Lt && (ht.inputs = [...pt.keys()].map((tt => tt.toJSON()))), ht
+         }
+         toProxy() {
+           return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
+         }
+         toString() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt;
+           tt.stringify && (tt = tt.stringify);
+           let pt = "";
+           return tt(this, (tt => {
+             pt += tt
+           })), pt
+         }
+         warn(tt, pt, ht) {
+           let Lt = {
+             node: this
+ ... (7 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L913-L914` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1484) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L913-L914)

```diff
-       WQ[le] = qQ(ee, CQ, yQ, Qe, IQ, sQ, je);
-       return new JQ(ee)
+       return jp = bt, bt.default = bt, jp
```

#### 66. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L918-L943` → after: `L1488-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1488-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1488-L1500) · [Before (L918-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L918-L943)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.I)();
-       ee = (0, ae.D)(ee);
-       const Qe = (0, le.w)(ee, fQ);
-       return Qe.isInitialized() ? Qe.getImmediate() : xQ(ee)
-     }
- 
-     function xQ(ee) {
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const je = (0, le.w)(ee, fQ);
-       if (je.isInitialized()) {
-         const ee = je.getImmediate();
-         if ((0, ae.w)(Qe, je.getOptions())) return ee;
-         throw pQ.create("already-initialized")
-       }
-       return je.initialize({
-         options: Qe
- ... (10 more removed lines; see GitHub link above)
+       if (sp) return Xp;
+       sp = 1;
+       let tt = lh();
+       class pt extends tt {
+         constructor(tt) {
+           tt && "undefined" !== typeof tt.value && "string" !== typeof tt.value && (tt = {
+             ...tt,
+             value: String(tt.value)
+           }), super(tt), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
```

#### 67. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L947-L956` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1505-L1524) · [Before (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L947-L956)

```diff
-     function VQ(ee, Qe, je) {
-       ee = (0, ae.D)(ee), async function(ee, Qe, je, le) {
-         if (le && le.global) return ee("set", {
-           screen_name: je
-         }), Promise.resolve();
-         ee("config", await Qe, {
-           update: !0,
-           screen_name: je
-         })
-       }(HQ, WQ[ee.app.options.appId], Qe, je).catch((ee => PQ.error(ee)))
+     function sh() {
+       if (Wp) return dp;
+       Wp = 1;
+       return dp = {
+         nanoid: function() {
+           let tt = "",
+             pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; pt--;) tt += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return tt
+         },
+         customAlphabet: function(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let ht = "",
+               Lt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pt;
+             for (; Lt--;) ht += tt[Math.random() * tt.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L958-L964` → after: `L1526-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1526-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1526-L2132) · [Before (L958-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L958-L964)

```diff
-     async function uQ(ee) {
-       return ee = (0, ae.D)(ee), async function(ee, Qe) {
-         const je = await Qe;
-         return new Promise(((Qe, le) => {
-           ee("get", je, "client_id", (ee => {
-             ee || le(pQ.create("no-client-id")), Qe(ee)
-           }))
+ 
+     function dh() {
+       if (gp) return Pp;
+       gp = 1;
+       let {
+         SourceMapConsumer: tt,
+         SourceMapGenerator: pt
+       } = qp, {
+         existsSync: ht,
+         readFileSync: Lt
+       } = qp, {
+         dirname: Rt,
+         join: At
+       } = qp;
+       class bt {
+         constructor(tt, pt) {
+ ... (591 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L966` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2134) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L966)

```diff
-       }(HQ, WQ[ee.app.options.appId])
+       }, wp
```

#### 70. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L969-L978` → after: `L2137-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2137-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2137-L2157) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L969-L978)

```diff
-     function ZQ(ee, Qe, je) {
-       ee = (0, ae.D)(ee), async function(ee, Qe, je, le) {
-         if (le && le.global) return ee("set", {
-           user_id: je
-         }), Promise.resolve();
-         ee("config", await Qe, {
-           update: !0,
-           user_id: je
-         })
-       }(HQ, WQ[ee.app.options.appId], Qe, je).catch((ee => PQ.error(ee)))
+     function Fh() {
+       if (Vp) return Hp;
+       Vp = 1;
+       let tt, pt, ht = gh();
+       class Lt extends ht {
+         constructor(tt) {
+           super({
+             type: "document",
+             ...tt
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new tt(new pt, this, ht).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L981-L986` → after: `L2160-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2160-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2160-L2179) · [Before (L981-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L981-L986)

```diff
-     function DQ(ee, Qe, je) {
-       ee = (0, ae.D)(ee), async function(ee, Qe, je, le) {
-         if (le && le.global) {
-           const Qe = {};
-           for (const ee of Object.keys(je)) Qe[`user_properties.${ee}`] = je[ee];
-           return ee("set", Qe), Promise.resolve()
+     function nh() {
+       if (zp) return cp;
+       zp = 1;
+       let tt = {};
+       return cp = function(pt) {
+         tt[pt] || (tt[pt] = !0, "undefined" !== typeof console && console.warn && console.warn(pt))
+       }
+     }
+ 
+     function vh() {
+       if (Ep) return ap;
+       Ep = 1;
+       class tt {
+         constructor(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = tt, pt.node && pt.node.source) {
+ ... (4 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L988-L992` → after: `L2181-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2181-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2181-L2189) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L988-L992)

```diff
-         ee("config", await Qe, {
-           update: !0,
-           user_properties: je
-         })
-       }(HQ, WQ[ee.app.options.appId], Qe, je).catch((ee => PQ.error(ee)))
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+             word: this.word
+           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
+         }
+       }
+       return ap = tt, tt.default = tt, ap
```

#### 73. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L995-L999` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2192-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2192-L2216) · [Before (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L995-L999)

```diff
-     function ej(ee, Qe) {
-       ee = (0, ae.D)(ee), async function(ee, Qe) {
-         const je = await ee;
-         window[`ga-disable-${je}`] = !Qe
-       }(WQ[ee.app.options.appId], Qe).catch((ee => PQ.error(ee)))
+     function Zh() {
+       if (Jp) return Sp;
+       Jp = 1;
+       let tt = vh();
+       class pt {
+         constructor(tt, pt, ht) {
+           this.processor = tt, this.messages = [], this.root = pt, this.opts = ht, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(pt) {
+           let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           ht.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (ht.plugin = this.lastPlugin.postcssPlugin);
+           let Lt = new tt(pt, ht);
+           return this.messages.push(Lt), Lt
+ ... (9 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1002-L1003` → after: `L2219-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2219-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2219-L2234) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L1002-L1003)

```diff
-     function Qj(ee) {
-       HQ ? HQ("set", ee) : UQ(ee)
+     function yh() {
+       if (Lh) return hh;
+       Lh = 1;
+       let tt = gh();
+       class pt extends tt {
+         constructor(tt) {
+           super(tt), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return hh = pt, pt.default = pt, tt.registerAtRule(pt), hh
```

#### 75. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1006-L1013` → after: `L2237-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2237-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2237-L2259) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L1006-L1013)

```diff
-     function jj(ee, Qe, je, le) {
-       ee = (0, ae.D)(ee), async function(ee, Qe, je, le, Me) {
-         if (Me && Me.global) ee("event", je, le);
-         else {
-           const Me = await Qe;
-           ee("event", je, Object.assign(Object.assign({}, le), {
-             send_to: Me
-           }))
+     function Nh() {
+       if (Ah) return Rh;
+       Ah = 1;
+       let tt, pt, ht = gh();
+       class Lt extends ht {
+         constructor(tt) {
+           super(tt), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(tt, pt, ht) {
+           let Lt = super.normalize(tt);
+           if (pt)
+             if ("prepend" === ht) this.nodes.length > 1 ? pt.raws.before = this.nodes[1].raws.before : delete pt.raws.before;
+             else if (this.first !== pt)
+             for (let Rt of Lt) Rt.raws.before = pt.raws.before;
+           return Lt
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1015` → after: `L2261-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2261-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2261-L2266) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L1015)

```diff
-       }(HQ, WQ[ee.app.options.appId], Qe, je, le).catch((ee => PQ.error(ee)))
+       }
+       return Lt.registerLazyResult = pt => {
+         tt = pt
+       }, Lt.registerProcessor = tt => {
+         pt = tt
+       }, Rh = Lt, Lt.default = Lt, ht.registerRoot(Lt), Rh
```

#### 77. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1018-L1019` → after: `L2269-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2269-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2269-L2287) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L1018-L1019)

```diff
-     function lj(ee) {
-       HQ ? HQ("consent", "update", ee) : TQ(ee)
+     function wh() {
+       if (Uh) return bh;
+       Uh = 1;
+       let tt = {
+         comma: pt => tt.split(pt, [","], !0),
+         space: pt => tt.split(pt, [" ", "\n", "\t"]),
+         split(tt, pt, ht) {
+           let Lt = [],
+             Rt = "",
+             At = !1,
+             bt = 0,
+             Ut = !1,
+             Gt = "",
+             et = !1;
+           for (let kt of tt) et ? et = !1 : "\\" === kt ? et = !0 : Ut ? kt === Gt && (Ut = !1) : '"' === kt || "'" === kt ? (Ut = !0, Gt = kt) : "(" === kt ? bt += 1 : ")" === kt ? bt > 0 && (bt -= 1) : 0 === bt && pt.includes(kt) && (At = !0), At ? ("" !== Rt && Lt.push(Rt.trim … [truncated]
+           return (ht || "" !== Rt) && Lt.push(Rt.trim()), Lt
+ ... (3 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1021-L1032` → after: `L2289-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2289-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2289-L2741) · [Before (L1021-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L1021-L1032)

```diff
-     const Mj = "@firebase/analytics",
-       aj = "0.10.0";
-     (0, le.A)(new Re.f(fQ, ((ee, Qe) => {
-       let {
-         options: je
-       } = Qe;
-       return OQ(ee.getProvider("app").getImmediate(), ee.getProvider("installations-internal").getImmediate(), je)
-     }), "PUBLIC")), (0, le.A)(new Re.f("analytics-internal", (function(ee) {
-       try {
-         const Qe = ee.getProvider(fQ).getImmediate();
-         return {
-           logEvent: (ee, je, le) => jj(Qe, ee, je, le)
+ 
+     function xh() {
+       if (eh) return Gh;
+       eh = 1;
+       let tt = gh(),
+         pt = wh();
+       class ht extends tt {
+         constructor(tt) {
+           super(tt), this.type = "rule", this.nodes || (this.nodes = [])
+         }
+         get selectors() {
+           return pt.comma(this.selector)
+         }
+         set selectors(tt) {
+           let pt = this.selector ? this.selector.match(/,\s*/) : null,
+             ht = pt ? pt[0] : "," + this.raw("between", "beforeOpen");
+ ... (437 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1039` → after: `L2744-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2744-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L2744-L11249) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L1039)

```diff
-     }), "PRIVATE")), (0, le.T)(Mj, aj), (0, le.T)(Mj, aj, "esm2017")
+     }
+ 
+     function Vh() {
+       if (Oh) return Th;
+       Oh = 1;
+       let tt = gh(),
+         pt = Hh(),
+         ht = Wh();
+ 
+       function Lt(tt, Lt) {
+         let Rt = new ht(tt, Lt),
+           At = new pt(Rt);
+         try {
+           At.parse()
+         } catch (bt) {
+           throw bt
+ ... (8490 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5-L2621` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/341.js#L4-L38) · [Before (L5-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/341.js#L5-L2621)

```diff
-     44973: (ee, Qe, je) => {
-         je.r(Qe), je.d(Qe, {
-           ActionCodeOperation: () => ie,
-           ActionCodeURL: () => uQ,
-           AuthCredential: () => yQ,
-           AuthErrorCodes: () => Pe,
-           EmailAuthCredential: () => OQ,
-           EmailAuthProvider: () => DQ,
-           FacebookAuthProvider: () => lj,
-           FactorId: () => Ye,
-           GithubAuthProvider: () => aj,
-           GoogleAuthProvider: () => Mj,
-           OAuthCredential: () => xQ,
-           OAuthProvider: () => jj,
-           OperationType: () => Ke,
-           PhoneAuthCredential: () => VQ,
- ... (2601 more removed lines; see GitHub link above)
+   45343: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Tt,
+       installListedShaderPack: () => mt
+     });
+     var Lt = ht(8950),
+       Rt = ht(5210),
+       At = ht(1429),
+       bt = ht(8993),
+       Ut = ht(5203),
+       Gt = ht(5200),
+       et = ht(9026),
+       kt = ht(9016);
+     async function mt(tt) {
+       const pt = await (0, bt.loadPageShaderPackCompiler)();
+       if (null === pt) return {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3076-L4026` → after: `L41-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L41-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/341.js#L41-L88) · [Before (L3076-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/341.js#L3076-L4026)

```diff
-           return new Ll(le).toPromise()
-         }
- 
-         function Jl(ee, Qe) {
-           const je = Tl(ee, !0).delete(Qe);
-           return new Ll(je).toPromise()
-         }
-         class Wl {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await Ul()), this.db
-           }
-           async _withRetries(ee) {
-             let Qe = 0;
- ... (935 more removed lines; see GitHub link above)
+           if (!tt.ok) return console.error(`Failed to download shader pack ${pt} (${tt.status})`), null;
+           const Rt = await tt.json();
+           return "object" !== typeof Rt || null === Rt ? (console.error(`Shader pack ${pt}'s source isn't an object`), null) : Rt
+         } catch (Rt) {
+           return console.error(`Failed to download shader pack ${pt}`, Rt), null
+         }
+       }(tt);
+       if (null === ht) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: bt,
+         keepCircleShadows: Gt
+       } = ht;
+       if (!(0, Ut.h)(bt)) return {
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L143` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/342.js#L5-L24) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/342.js#L4-L143)

```diff
-   45026: (ee, Qe, je) => {
-     je.d(Qe, {
-       $e: () => Rl,
-       Ab: () => AQ,
-       Ac: () => ge,
-       Af: () => Ej,
-       Bc: () => rQ,
-       C: () => ie,
-       Ce: () => Uj,
-       Cf: () => Sj,
-       Dd: () => OQ,
-       De: () => Jj,
-       E: () => MQ,
-       Eb: () => nQ,
-       Ec: () => YQ,
-       Ee: () => qj,
- ... (124 more removed lines; see GitHub link above)
+   45352: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       FirebaseError: () => Lt.b,
+       SDK_VERSION: () => Lt.d,
+       _DEFAULT_ENTRY_NAME: () => Lt.h,
+       sbt: () => Lt.j,
+       _addOrOverwriteComponent: () => Lt.n,
+       _apps: () => Lt.q,
+       _clearComponents: () => Lt.u,
+       _components: () => Lt.y,
+       _getProvider: () => Lt.B,
+       _registerComponent: () => Lt.C,
+       _removeServiceInstance: () => Lt.D,
+       deleteApp: () => Lt.H,
+       getApp: () => Lt.K,
+       getApps: () => Lt.J,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L145-L1410` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/342.js#L26-L27) · [Before (L145-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/342.js#L145-L1410)

```diff
-     const le = -2147483648,
-       Me = 12,
-       ae = 12,
-       Re = 4095,
-       ne = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       Ye = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (1250 more removed lines; see GitHub link above)
+     var Lt = ht(45357);
+     (0, Lt.R)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L4)

```diff
-   45066: (ee, Qe, je) => {
+   45371: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L6-L30` → after: `L7-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L7-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L7-L21) · [Before (L6-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L6-L30)

```diff
-       b: () => Ye,
-       c: () => ne,
-       g: () => Re
-     });
-     var le = je(45069),
-       Me = je(6834),
-       ae = je(45074);
- 
-     function Re(ee) {
-       return ee.payloadKind === Me.mc.Msgpack ? (0, le.c)(ee.payload) : void 0
-     }
- 
-     function ne(ee, Qe) {
-       if (Qe.payloadKind === Me.mc.Bytes || Qe.payloadKind === Me.mc.MsgpackBin) return (0, ae.c)(ee, Qe.payload)
-     }
- 
- ... (9 more removed lines; see GitHub link above)
+       B: () => mt,
+       D: () => kt,
+       E: () => Tt,
+       F: () => Zt,
+       H: () => rt,
+       I: () => Kt,
+       K: () => Mt,
+       O: () => qt,
+       P: () => ot,
+       T: () => ft,
+       X: () => it,
+       Z: () => Xt,
+       _: () => lt,
+       cb: () => It,
+       d: () => Ot,
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L32` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L23-L30) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L32)

```diff
-       k: () => Ne
+       h: () => Yt,
+       i: () => Qt,
+       l: () => Ut,
+       n: () => bt,
+       p: () => vt,
+       s: () => dt,
+       w: () => Ct,
+       y: () => st
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L34-L79` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L32-L37) · [Before (L34-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L34-L79)

```diff
-     var le = je(6834),
-       Me = je(39696);
-     const ae = new Map,
-       Re = new Set,
-       ne = new Set;
-     let Ye = 0,
-       re = 0;
- 
-     function oe(ee, Qe) {
-       let je = ae.get(ee);
-       return je || (je = new Set, ae.set(ee, je)), je.add(Qe), () => {
-         je.delete(Qe)
-       }
-     }
- 
-     function Ke() {
- ... (30 more removed lines; see GitHub link above)
+     const Lt = function(tt) {
+         const pt = [];
+         let ht = 0;
+         for (let Lt = 0; Lt < tt.length; Lt++) {
+           let Rt = tt.charCodeAt(Lt);
+           Rt < 128 ? pt[ht++] = Rt : Rt < 2048 ? (pt[ht++] = Rt >> 6 | 192, pt[ht++] = 63 & Rt | 128) : 55296 === (64512 & Rt) && Lt + 1 < tt.length && 56320 === (64512 & tt.charCodeAt(Lt + 1)) ? (Rt = 65536 + ((1023 & Rt) << 10) + (1023 & tt.charCodeAt(++Lt)), pt[ht++] = Rt >> 1 … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L81-L87` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L39) · [Before (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L81-L87)

```diff
-         const Qe = ae.get(ee.Dr);
-         if (Qe && ee.conn === Ye && 0 !== Ye)
-           for (const le of Qe) try {
-             le(ee)
-           } catch (je) {
-             (0, Me.n)(je, we)
-           }
+         return pt
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L89-L211` → after: `L41-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L41-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L41-L69) · [Before (L89-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L89-L211)

```diff
-       close: function(ee) {
-         re = Math.max(re, ee, Ye), 0 !== Ye && (Ye = 0, fe(!1))
-       }
-     }
-   },
-   45069: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Me,
-       d: () => oe
-     });
-     const le = new TextDecoder;
- 
-     function Me(ee) {
-       const Qe = new ae(ee),
-         je = Qe.value();
-       if (Qe.at !== ee.length) throw new Error(`msgpack: ${ee.length-Qe.at} bytes after the value`);
- ... (107 more removed lines; see GitHub link above)
+       Rt = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+           return this.ENCODED_VALS_BASE + "+/="
+         },
+         get ENCODED_VALS_WEBSAFE() {
+           return this.ENCODED_VALS_BASE + "-_."
+         },
+         HAS_NATIVE_SUPPORT: "function" === typeof atob,
+         encodeByteArray(tt, pt) {
+           if (!Array.isArray(tt)) throw Error("encodeByteArray takes an array as a parameter");
+           this.init_();
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L213-L251` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L71-L94) · [Before (L213-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L213-L251)

```diff
-           return Me
-         }
-         return le.decode(je.subarray(Qe, Qe + ee))
-       }
-       bin(ee) {
-         const Qe = this.take(ee);
-         return this.bytes.subarray(Qe, Qe + ee)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(ee) {
-         this.enter();
-         const Qe = [];
-         for (let je = 0; je < ee; je++) Qe.push(this.value());
-         return this.depth--, Qe
- ... (23 more removed lines; see GitHub link above)
+           return Lt.join("")
+         },
+         encodeString(tt, pt) {
+           return this.HAS_NATIVE_SUPPORT && !pt ? btoa(tt) : this.encodeByteArray(Lt(tt), pt)
+         },
+         decodeString(tt, pt) {
+           return this.HAS_NATIVE_SUPPORT && !pt ? atob(tt) : function(tt) {
+             const pt = [];
+             let ht = 0,
+               Lt = 0;
+             for (; ht < tt.length;) {
+               const Rt = tt[ht++];
+               if (Rt < 128) pt[Lt++] = String.fromCharCode(Rt);
+               else if (Rt > 191 && Rt < 224) {
+                 const At = tt[ht++];
+                 pt[Lt++] = String.fromCharCode((31 & Rt) << 6 | 63 & At)
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L253-L256` → after: `L96-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L96-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L96-L117) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L253-L256)

```diff
-             if (12 === ee) {
-               const ee = this.view.getUint32(je, !1),
-                 Qe = 4294967296 * this.view.getInt32(je + 4, !1) + this.view.getUint32(je + 8, !1);
-               return new Date(1e3 * Qe + ee / 1e6)
+             return pt.join("")
+           }(this.decodeStringToByteArray(tt, pt))
+         },
+         decodeStringToByteArray(tt, pt) {
+           this.init_();
+           const ht = pt ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             Lt = [];
+           for (let Rt = 0; Rt < tt.length;) {
+             const pt = ht[tt.charAt(Rt++)],
+               bt = Rt < tt.length ? ht[tt.charAt(Rt)] : 0;
+             ++Rt;
+             const Ut = Rt < tt.length ? ht[tt.charAt(Rt)] : 64;
+             ++Rt;
+             const Gt = Rt < tt.length ? ht[tt.charAt(Rt)] : 64;
+             if (++Rt, null == pt || null == bt || null == Ut || null == Gt) throw new At;
+             const et = pt << 2 | bt >> 4;
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L259` → after: `L120-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L120-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L120-L126) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L259)

```diff
-           throw new Error(`msgpack: ext type ${Qe} of ${ee} bytes`)
+           return Lt
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let tt = 0; tt < this.ENCODED_VALS.length; tt++) this.byteToCharMap_[tt] = this.ENCODED_VALS.charAt(tt), this.charToByteMap_[this.byteToCharMap_[tt]] = tt, this.byteToCharMapWebSafe_[tt] = this.ENCODED_VALS_WEBSAFE.charAt(tt), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
```

#### 10. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L261-L272` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L128-L129) · [Before (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L261-L272)

```diff
-       }
-     }
-     const Re = new TextEncoder,
-       ne = -(2n ** 63n),
-       Ye = 2n ** 63n - 1n,
-       re = 2n ** 64n - 1n;
- 
-     function oe(ee) {
-       const Qe = new Ke;
-       return Qe.value(ee, 0), Qe.bytes()
-     }
-     class Ke {
+       };
+     class At extends Error {
```

#### 11. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L274-L341` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L131) · [Before (L274-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L274-L341)

```diff
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
-       }
-       value(ee, Qe) {
-         if (Qe > 512) throw new Error("msgpack: nested too deep");
-         switch (typeof ee) {
-           case "undefined":
-             return this.u8(212), this.u8(0), void this.u8(0);
-           case "boolean":
-             return void this.u8(ee ? 195 : 194);
-           case "number":
-             return void this.number(ee);
-           case "bigint":
-             return void this.bigint(ee);
- ... (52 more removed lines; see GitHub link above)
+         super(...arguments), this.name = "DecodeBase64StringError"
```

#### 12. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L344-L389` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L134-L144) · [Before (L344-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L344-L389)

```diff
-   },
-   45074: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re
-     });
-     var le = je(45057);
-     const Me = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class ae {
-       constructor(ee) {
-         this.buf = ee, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
- ... (30 more removed lines; see GitHub link above)
+     const bt = function(tt) {
+         return function(tt) {
+           const pt = Lt(tt);
+           return Rt.encodeByteArray(pt, !0)
+         }(tt).replace(/\./g, "")
+       },
+       Ut = function(tt) {
+         try {
+           return Rt.decodeString(tt, !0)
+         } catch (pt) {
+           console.error("base64Decode failed: ", pt)
```

#### 13. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L391-L409` → after: `L146-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L146-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L146-L170) · [Before (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L391-L409)

```diff
-         return Me.decode(this.buf.subarray(Qe, je))
-       }
-       bytes() {
-         return this.fixed(this.size())
-       }
-       fixed(ee) {
-         const Qe = this.take(ee);
-         return this.buf.slice(Qe, Qe + ee)
-       }
-       index(ee) {
-         const Qe = this.long();
-         if (!(Qe >= 0 && Qe < ee)) throw new RangeError(`avro: index ${Qe} of ${ee}`);
-         return Qe
-       }
-       mK(ee) {
-         const Qe = [];
- ... (3 more removed lines; see GitHub link above)
+         return null
+       };
+     const Gt = () => function() {
+         if ("undefined" !== typeof self) return self;
+         if ("undefined" !== typeof window) return window;
+         if ("undefined" !== typeof ht.g) return ht.g;
+         throw new Error("Unable to locate global object.")
+       }().__FIREBASE_DEFAULTS__,
+       et = () => {
+         try {
+           return Gt() || (() => {
+             if ("undefined" === typeof process) return
+           })() || (() => {
+             if ("undefined" === typeof document) return;
+             let tt;
+             try {
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L411` → after: `L172-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L172-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L172-L189) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L411)

```diff
-         return Qe
+       },
+       kt = tt => {
+         var pt, ht;
+         return null === (ht = null === (pt = et()) || void 0 === pt ? void 0 : pt.emulatorHosts) || void 0 === ht ? void 0 : ht[tt]
+       },
+       mt = () => {
+         var tt;
+         return null === (tt = et()) || void 0 === tt ? void 0 : tt.config
+       },
+       Tt = tt => {
+         var pt;
+         return null === (pt = et()) || void 0 === pt ? void 0 : pt[`_${tt}`]
+       };
+     class Ot {
+       constructor() {
+         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((tt, pt) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L413-L419` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L191-L193) · [Before (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L413-L419)

```diff
-       map(ee) {
-         const Qe = {};
-         for (let je = this.long(); 0 !== je; je = this.long()) {
-           je = this.block(je);
-           for (let le = 0; le < je; le++) {
-             Qe[this.str()] = ee(this)
-           }
+       wrapCallback(tt) {
+         return (pt, ht) => {
+           pt ? this.reject(pt) : this.resolve(ht), "function" === typeof tt && (this.promise.catch((() => {})), 1 === tt.length ? tt(pt) : tt(pt, ht))
```

#### 16. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L451-L454` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L198-L199) · [Before (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L451-L454)

```diff
-     function Re(ee, Qe) {
-       const je = new ae(Qe),
-         Me = (0, le.nb)(ee, je);
-       return je.end(), Me
+     function rt() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 17. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L512-L681` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L202-L203) · [Before (L512-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L512-L681)

```diff
-     function Be(ee, Qe) {
-       switch (ee) {
-         case le:
-           return function(ee) {
-             return {
-               je: Ee(ee),
-               Re: ee.float(),
-               ne: ee.long()
-             }
-           }(Qe);
-         case Me:
-           return function(ee) {
-             return {
-               WQ: qe(ee),
-               CQ: qe(ee)
-             }
- ... (154 more removed lines; see GitHub link above)
+     function ft() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())
```

#### 18. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L684-L687` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L206-L208) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L684-L687)

```diff
-     function ze(ee) {
-       return {
-         entityName: ee.str()
-       }
+     function Kt() {
+       const tt = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof tt && void 0 !== tt.id
```

#### 19. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L690-L692` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L211-L212) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L690-L692)

```diff
-     function Le(ee) {
-       const Qe = ee.index(4);
-       return 0 === Qe ? ee.str() : 1 === Qe ? ee.long() : 2 === Qe ? ee.bool() : ze(ee)
+     function it() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
```

#### 20. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L695-L698` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L215-L217) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L695-L698)

```diff
-     function Te(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return ee.map(Le)
-       }(ee)
+     function qt() {
+       const tt = rt();
+       return tt.indexOf("MSIE ") >= 0 || tt.indexOf("Trident/") >= 0
```

#### 21. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L701-L704` → after: `L220-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L220-L224) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L701-L704)

```diff
-     function Ue(ee) {
-       return {
-         translationKey: ee.str(),
-         params: Te(ee)
+     function ot() {
+       try {
+         return "object" === typeof indexedDB
+       } catch (tt) {
+         return !1
```

#### 22. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L708-L717` → after: `L228-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L228-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L228-L243) · [Before (L708-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L708-L717)

```diff
-     function qe(ee) {
-       return 0 === ee.index(2) ? null : ee.str()
-     }
- 
-     function Je(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           color: qe(ee),
-           colour: qe(ee),
-           fontSize: qe(ee)
+     function It() {
+       return new Promise(((tt, pt) => {
+         try {
+           let ht = !0;
+           const Lt = "validate-browser-context-for-indexeddb-analytics-module",
+             Rt = self.indexedDB.open(Lt);
+           Rt.onsuccess = () => {
+             Rt.result.close(), ht || self.indexedDB.deleteDatabase(Lt), tt(!0)
+           }, Rt.onupgradeneeded = () => {
+             ht = !1
+           }, Rt.onerror = () => {
+             var tt;
+             pt((null === (tt = Rt.error) || void 0 === tt ? void 0 : tt.message) || "")
+           }
+         } catch (ht) {
+           pt(ht)
```

#### 23. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L719` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L245) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L719)

```diff
-       }(ee)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L722-L726` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L248-L249) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L722-L726)

```diff
-     function We(ee) {
-       return {
-         icon: ee.str(),
-         style: Je(ee)
-       }
+     function Qt() {
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
```

#### 25. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L728-L736` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L251-L253) · [Before (L728-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L728-L736)

```diff
- 
-     function Ce(ee) {
-       const Qe = ee.index(3);
-       return 0 === Qe ? {
-         string: ee.str()
-       } : 1 === Qe ? {
-         styledEntityName: ze(ee)
-       } : {
-         styledTranslatedText: Ue(ee)
+     class Yt extends Error {
+       constructor(tt, pt, ht) {
+         super(pt), this.code = tt, this.customData = ht, this.name = "FirebaseError", Object.setPrototypeOf(this, Yt.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Bt.prototype.create)
```

#### 26. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L739-L746` → after: `L256-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L256-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L256-L272) · [Before (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L739-L746)

```diff
- 
-     function ye(ee) {
-       const Qe = ee.index(3);
-       return 0 === Qe ? null : 1 === Qe ? ee.str() : ee.long()
-     }
- 
-     function Ie(ee) {
-       return 0 === ee.index(2) ? null : ee.float()
+     class Bt {
+       constructor(tt, pt, ht) {
+         this.service = tt, this.serviceName = pt, this.errors = ht
+       }
+       create(tt) {
+         const pt = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           ht = `${this.service}/${tt}`,
+           Lt = this.errors[tt],
+           Rt = Lt ? function(tt, pt) {
+             return tt.replace(Dt, ((tt, ht) => {
+               const Lt = pt[ht];
+               return null != Lt ? String(Lt) : `<${ht}?>`
+             }))
+           }(Lt, pt) : "Error",
+           At = `${this.serviceName}: ${Rt} (${ht}).`;
+         return new Yt(ht, At, pt)
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L750-L759` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L277-L279) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L750-L759)

```diff
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           color: qe(ee),
-           colour: qe(ee),
-           fontWeight: ye(ee),
-           fontStyle: qe(ee),
-           fontSize: qe(ee),
-           opacity: Ie(ee)
-         }
-       }(ee)
+       for (const pt in tt)
+         if (Object.prototype.hasOwnProperty.call(tt, pt)) return !1;
+       return !0
```

#### 28. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L762-L766` → after: `L282-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L282-L292) · [Before (L762-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L762-L766)

```diff
-     function se(ee) {
-       return {
-         str: Ce(ee),
-         style: He(ee),
-         clickableUrl: qe(ee)
+     function Ct(tt, pt) {
+       if (tt === pt) return !0;
+       const ht = Object.keys(tt),
+         Lt = Object.keys(pt);
+       for (const Rt of ht) {
+         if (!Lt.includes(Rt)) return !1;
+         const ht = tt[Rt],
+           At = pt[Rt];
+         if (jt(ht) && jt(At)) {
+           if (!Ct(ht, At)) return !1
+         } else if (ht !== At) return !1
```

#### 29. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L771` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L300) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L771)

```diff
-       return ee.str()
+       return null !== tt && "object" === typeof tt
```

#### 30. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L775` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L304-L308) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L775)

```diff
-       return ee.mK(be)
+       const pt = [];
+       for (const [ht, Lt] of Object.entries(tt)) Array.isArray(Lt) ? Lt.forEach((tt => {
+         pt.push(encodeURIComponent(ht) + "=" + encodeURIComponent(tt))
+       })) : pt.push(encodeURIComponent(ht) + "=" + encodeURIComponent(Lt));
+       return pt.length ? "&" + pt.join("&") : ""
```

#### 31. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L779` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L312-L318) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L779)

```diff
-       return 0 === ee.index(2) ? null : de(ee)
+       const pt = {};
+       return tt.replace(/^\?/, "").split("&").forEach((tt => {
+         if (tt) {
+           const [ht, Lt] = tt.split("=");
+           pt[decodeURIComponent(ht)] = decodeURIComponent(Lt)
+         }
+       })), pt
```

#### 32. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L783-L790` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L322-L325) · [Before (L783-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L783-L790)

```diff
-       return {
-         type: ee.str(),
-         progress: ee.float(),
-         width: qe(ee),
-         height: qe(ee),
-         colours: ke(ee),
-         backgroundColour: qe(ee)
-       }
+       const pt = tt.indexOf("?");
+       if (!pt) return "";
+       const ht = tt.indexOf("#", pt);
+       return tt.substring(pt, ht > 0 ? ht : void 0)
```

#### 33. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L793-L798` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L328-L330) · [Before (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L793-L798)

```diff
-     function Xe(ee) {
-       return {
-         type: ee.str(),
-         action: ee.str(),
-         style: He(ee)
-       }
+     function dt(tt, pt) {
+       const ht = new Wt(tt, pt);
+       return ht.subscribe.bind(ht)
```

#### 34. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L800-L816` → after: `L332-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L332-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L332-L394) · [Before (L800-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L800-L816)

```diff
- 
-     function xe(ee) {
-       const Qe = ee.index(7);
-       return 0 === Qe ? {
-         string: ee.str()
-       } : 1 === Qe ? {
-         entityName: ze(ee)
-       } : 2 === Qe ? {
-         translatedText: Ue(ee)
-       } : 3 === Qe ? {
-         styledIcon: We(ee)
-       } : 4 === Qe ? {
-         Me: se(ee)
-       } : 5 === Qe ? {
-         styledProgressBar: Oe(ee)
-       } : {
- ... (1 more removed lines; see GitHub link above)
+     class Wt {
+       constructor(tt, pt) {
+         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = pt, this.task.then((() => {
+           tt(this)
+         })).catch((tt => {
+           this.error(tt)
+         }))
+       }
+       next(tt) {
+         this.forEachObserver((pt => {
+           pt.next(tt)
+         }))
+       }
+       error(tt) {
+         this.forEachObserver((pt => {
+           pt.error(tt)
+ ... (47 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L820-L823` → after: `L398-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L398-L402) · [Before (L820-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L820-L823)

```diff
-     function Ee(ee) {
-       return ee.mK(xe)
-     }
-     const Ve = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
+     function ut() {}
+     const Pt = 1e3,
+       gt = 2,
+       Ft = 144e5,
+       nt = .5;
```

#### 36. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L826` → after: `L405-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L405-L408) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L826)

```diff
-       return Ve[ee.index(5)]
+       let pt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gt;
+       const ht = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pt) * Math.pow(pt, tt),
+         Lt = Math.round(nt * ht * (Math.random() - .5) * 2);
+       return Math.min(Ft, ht + Lt)
```

#### 37. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L830` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L412) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L830)

```diff
-       return 0 === ee.index(2) ? null : ee.double()
+       return tt && tt._delegate ? tt._delegate : tt
```

#### 38. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L832-L843` → after: `L414-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L414-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L414-L450) · [Before (L832-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L832-L843)

```diff
- 
-     function De(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           BM: Ze(ee),
-           zM: ee.double(),
-           LM: ee.double(),
-           TM: ee.bool(),
-           description: Ee(ee),
-           UM: ee.str(),
-           scale: Ze(ee),
-           rotation: Ze(ee)
+   },
+   45357: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At.h,
+       d: () => Tp,
+       h: () => Jt,
+       j: () => Lp,
+       n: () => Rp,
+       q: () => pp,
+       u: () => Gp,
+       y: () => hp,
+       B: () => bp,
+       C: () => Ap,
+       D: () => Up,
+       H: () => Kp,
+       K: () => rp,
+ ... (21 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L845-L846` → after: `L452-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L452-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L452-L517) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L845-L846)

```diff
-       }(ee)
-     }
+         return Kt(tt[pt])
+       },
+       set: (tt, pt, ht) => (tt[pt] = ht, !0),
+       has: (tt, pt) => tt instanceof IDBTransaction && ("done" === pt || "store" === pt) || pt in tt
+     };
+ 
+     function rt(tt) {
+       return tt !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Ut || (Ut = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(tt) ? function() {
+         for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
+         return tt.apply(it(this), ht), Kt(Gt.get(this))
+       } : function() {
+         for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
+         return Kt(tt.apply(it(this), ht))
+       } : function(pt) {
+         for (var ht = arguments.length, Lt = new Array(ht > 1 ? ht - 1 : 0), Rt = 1; Rt < ht; Rt++) Lt[Rt - 1] = arguments[Rt];
+         const At = tt.call(it(this), pt, ...Lt);
+ ... (50 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L848-L850` → after: `L519-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L519-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L519-L613) · [Before (L848-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L848-L850)

```diff
-     function eQ(ee) {
-       return 0 === ee.index(2) ? null : ee.bool()
-     }
+     function Qt(tt, pt) {
+       if (!(tt instanceof IDBDatabase) || pt in tt || "string" !== typeof pt) return;
+       if (It.get(pt)) return It.get(pt);
+       const ht = pt.replace(/FromIndex$/, ""),
+         Lt = pt !== ht,
+         Rt = ot.includes(ht);
+       if (!(ht in (Lt ? IDBIndex : IDBObjectStore).prototype) || !Rt && !qt.includes(ht)) return;
+       const At = async function(tt) {
+         const pt = this.transaction(tt, Rt ? "readwrite" : "readonly");
+         let At = pt.store;
+         for (var bt = arguments.length, Ut = new Array(bt > 1 ? bt - 1 : 0), Gt = 1; Gt < bt; Gt++) Ut[Gt - 1] = arguments[Gt];
+         return Lt && (At = At.index(Ut.shift())), (await Promise.all([At[ht](...Ut), Rt && pt.done]))[0]
+       };
+       return It.set(pt, At), At
+     }
+     Ot = (tt => ({
+ ... (79 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L852-L863` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L615-L620) · [Before (L852-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L852-L863)

```diff
-     function QQ(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           JM: ee.double(),
-           icon: ee.str(),
-           label: Ee(ee),
-           WM: ee.bool(),
-           scale: Ze(ee),
-           rotation: Ze(ee),
-           CM: eQ(ee)
-         }
-       }(ee)
+     function Lp(tt, pt) {
+       try {
+         tt.container.Y5(pt)
+       } catch (ht) {
+         Mt.debug(`Component ${pt.name} failed to register with FirebaseApp ${tt.name}`, ht)
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L866-L881` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L623-L624) · [Before (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L866-L881)

```diff
-     function jQ(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           BM: Ze(ee),
-           IM: ee.double(),
-           HM: ee.double(),
-           sM: ee.double(),
-           gravity: ee.double(),
-           bM: ee.double(),
-           dM: ee.double(),
-           kM: ee.double(),
-           TM: ee.bool(),
-           description: Ee(ee),
-           icon: qe(ee)
-         }
-       }(ee)
+     function Rp(tt, pt) {
+       tt.container.addOrOverwriteComponent(pt)
```

#### 43. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L885-L894` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L628-L632) · [Before (L885-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L885-L894)

```diff
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           speed: ee.double(),
-           XM: ee.double(),
-           label: Ee(ee),
-           icon: qe(ee),
-           scale: Ze(ee),
-           rotation: Ze(ee)
-         }
-       }(ee)
+       const pt = tt.name;
+       if (hp.has(pt)) return Mt.debug(`There were multiple attempts to register component ${pt}.`), !1;
+       hp.set(pt, tt);
+       for (const ht of pp.values()) Lp(ht, tt);
+       return !0
```

#### 44. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L897-L898` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L635-L639) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L897-L898)

```diff
-     function MQ(ee) {
-       return 0 === ee.index(2) ? null : ee.long()
+     function bp(tt, pt) {
+       const ht = tt.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return ht && ht.triggerHeartbeat(), tt.container.getProvider(pt)
```

#### 45. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L901-L911` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L642-L644) · [Before (L901-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L901-L911)

```diff
-     function aQ(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           EM: ee.long(),
-           VM: ee.double(),
-           uM: ee.double(),
-           ZM: MQ(ee),
-           label: Ee(ee),
-           icon: qe(ee)
-         }
-       }(ee)
+     function Up(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Jt;
+       bp(tt, pt).clearInstance(ht)
```

#### 46. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L914-L921` → after: `L647-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L647-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L647-L695) · [Before (L914-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L914-L921)

```diff
-     function RQ(ee) {
-       return {
-         type: ue(ee),
-         progressBar: De(ee),
-         timedClick: QQ(ee),
-         gravityBar: jQ(ee),
-         precisionBar: lQ(ee),
-         rhythmClick: aQ(ee)
+     function Gp() {
+       hp.clear()
+     }
+     const ep = {
+         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
+         "bad-app-name": "Illegal App name: '{$appName}",
+         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
+         "app-deleted": "Firebase App named '{$appName}' already deleted",
+         "no-options": "Need to provide options, when not being deployed to hosting via source.",
+         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
+         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
+         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
+       },
+ ... (33 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L924` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L698) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L924)

```diff
-     const nQ = ["playerGone", "rateLimited"];
+     const Tp = "9.23.0";
```

#### 48. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L927-L929` → after: `L701-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L701-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L701-L727) · [Before (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L927-L929)

```diff
-       return 0 === ee.index(2) ? null : function(ee) {
-         return nQ[ee.index(2)]
-       }(ee)
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         ht = tt;
+       if ("object" !== typeof pt) {
+         pt = {
+           name: pt
+         }
+       }
+       const Rt = Object.assign({
+           name: Jt,
+           automaticDataCollectionEnabled: !1
+         }, pt),
+         bt = Rt.name;
+       if ("string" !== typeof bt || !bt) throw kp.create("bad-app-name", {
+         appName: String(bt)
+       });
+       if (ht || (ht = (0, At.B)()), !ht) throw kp.create("no-options");
+ ... (11 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L932-L933` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L730-L737) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L932-L933)

```diff
-     function rQ(ee) {
-       return ee.float()
+     function rp() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jt;
+       const pt = pp.get(tt);
+       if (!pt && tt === Jt && (0, At.B)()) return Op();
+       if (!pt) throw kp.create("no-app", {
+         appName: tt
+       });
+       return pt
```

#### 50. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L936-L937` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L740-L741) · [Before (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L936-L937)

```diff
-     function oQ(ee) {
-       return ee.mK(rQ)
+     function fp() {
+       return Array.from(pp.values())
```

#### 51. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L939-L941` → after: `L743-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L743-L745) · [Before (L939-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L939-L941)

```diff
- 
-     function KQ(ee) {
-       return 0 === ee.index(2) ? null : oQ(ee)
+     async function Kp(tt) {
+       const pt = tt.name;
+       pp.has(pt) && (pp.delete(pt), await Promise.all(tt.container.getProviders().map((tt => tt.delete()))), tt.isDeleted = !0)
```

#### 52. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L944-L945` → after: `L748-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L748-L761) · [Before (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L944-L945)

```diff
-     function iQ(ee) {
-       return 0 === ee.index(2) ? null : Ee(ee)
+     function ip(tt, pt, ht) {
+       var Rt;
+       let At = null !== (Rt = tp[tt]) && void 0 !== Rt ? Rt : tt;
+       ht && (At += `-${ht}`);
+       const bt = At.match(/\s|\//),
+         Ut = pt.match(/\s|\//);
+       if (bt || Ut) {
+         const tt = [`Unable to register library "${At}" with version "${pt}":`];
+         return bt && tt.push(`library name "${At}" contains illegal characters (whitespace or "/")`), bt && Ut && tt.push("and"), Ut && tt.push(`version name "${pt}" contains illegal characters (whitespace or "/")`), void Mt.warn(tt.join(" "))
+       }
+       Ap(new Lt.f(`${At}-version`, (() => ({
+         library: At,
+         version: pt
+       })), "VERSION"))
```

#### 53. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L948-L949` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L764-L766) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L948-L949)

```diff
-     function AQ(ee) {
-       return ee.long()
+     function qp(tt, pt) {
+       if (null !== tt && "function" !== typeof tt) throw kp.create("invalid-log-argument");
+       (0, Rt.k)(tt, pt)
```

#### 54. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L953-L955` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L770) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L953-L955)

```diff
-       return 0 === ee.index(2) ? null : function(ee) {
-         return ee.mK(AQ)
-       }(ee)
+       (0, Rt.i)(tt)
```

#### 55. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L958-L962` → after: `L775-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L775-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L775-L811) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L958-L962)

```diff
-     function fQ(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           la: ee.str(),
-           ra: ee.long()
+     function Yp() {
+       return Qp || (Qp = function(tt, pt) {
+         let {
+           blocked: ht,
+           upgrade: Lt,
+           blocking: Rt,
+           terminated: At
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const bt = indexedDB.open(tt, pt),
+           Ut = Kt(bt);
+         return Lt && bt.addEventListener("upgradeneeded", (tt => {
+           Lt(Kt(bt.result), tt.oldVersion, tt.newVersion, Kt(bt.transaction), tt)
+         })), ht && bt.addEventListener("blocked", (tt => ht(tt.oldVersion, tt.newVersion, tt))), Ut.then((tt => {
+           At && tt.addEventListener("close", (() => At())), Rt && tt.addEventListener("versionchange", (tt => Rt(tt.oldVersion, tt.newVersion, tt)))
+         })).catch((() => {})), Ut
+       }("firebase-heartbeat-database", 1, {
+ ... (21 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L990` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L817) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L990)

```diff
-       return ee.mK(mQ)
+       return `${tt.name}!${tt.options.appId}`
```

#### 57. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L992-L998` → after: `L819-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L819-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L819-L871) · [Before (L992-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L992-L998)

```diff
- 
-     function cQ(ee) {
-       return {
-         yl: ee.str(),
-         x: ee.long(),
-         y: ee.long(),
-         z: ee.long()
+     class Mp {
+       constructor(tt) {
+         this.container = tt, this._heartbeatsCache = null;
+         const pt = this.container.getProvider("app").getImmediate();
+         this.gf = new jp(pt), this._heartbeatsCachePromise = this.gf.read().then((tt => (this._heartbeatsCache = tt, tt)))
+       }
+       async triggerHeartbeat() {
+         const tt = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           pt = Cp();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== pt && !this._heartbeatsCache.heartbeats.some((tt => tt.date === pt))) return this._heartbeatsCache.heartbeats.push({
+           date: pt,
+           agent: tt
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((tt => {
+           const pt = new Date(tt.date).valueOf();
+           return Date.now() - pt <= 2592e6
+         })), this.gf.overwrite(this._heartbeatsCache)
+ ... (37 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1002-L1003` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L875-L876) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1002-L1003)

```diff
-     function vQ(ee) {
-       return ee.mK(cQ)
+     function Cp() {
+       return (new Date).toISOString().substring(0, 10)
```

#### 59. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1005-L1007` → after: `L878-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L878-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L878-L903) · [Before (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1005-L1007)

```diff
- 
-     function SQ(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
+     class jp {
+       constructor(tt) {
+         this.app = tt, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, At.P)() && (0, At.cb)().then((() => !0)).catch((() => !1))
+       }
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(tt) {
+             try {
+               const pt = await Yp();
+               return await pt.transaction(Ip).objectStore(Ip).get(Dp(tt))
+             } catch (pt) {
+               if (pt instanceof At.h) Mt.warn(pt.message);
+               else {
+ ... (10 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1009-L1011` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L905) · [Before (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1009-L1011)

```diff
-           RM: ee.float(),
-           nM: ee.long(),
-           YM: ee.long()
+           heartbeats: []
```

#### 61. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1027-L1038` → after: `L908-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L908-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L908-L916) · [Before (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1027-L1038)

```diff
-     }
- 
-     function GQ(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return ee.mK(hQ)
-       }(ee)
-     }
- 
-     function FQ(ee) {
-       return {
-         El: ee.str(),
-         Vl: GQ(ee)
+       async overwrite(tt) {
+         var pt;
+         if (await this._canUseIndexedDBPromise) {
+           const ht = await this.read();
+           return Bp(this.app, {
+             lastSentHeartbeatDate: null !== (pt = tt.lastSentHeartbeatDate) && void 0 !== pt ? pt : ht.lastSentHeartbeatDate,
+             heartbeats: tt.heartbeats
+           })
+         }
```

#### 62. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1040-L1045` → after: `L918-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L918-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L918-L926) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1040-L1045)

```diff
-     }
- 
-     function gQ(ee) {
-       return {
-         blockName: ee.str(),
-         frequency: ee.float()
+       async add(tt) {
+         var pt;
+         if (await this._canUseIndexedDBPromise) {
+           const ht = await this.read();
+           return Bp(this.app, {
+             lastSentHeartbeatDate: null !== (pt = tt.lastSentHeartbeatDate) && void 0 !== pt ? pt : ht.lastSentHeartbeatDate,
+             heartbeats: [...ht.heartbeats, ...tt.heartbeats]
+           })
+         }
```

#### 63. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1050` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L931-L934) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1050)

```diff
-       return ee.mK(gQ)
+       return (0, At.n)(JSON.stringify({
+         version: 2,
+         heartbeats: tt
+       })).length
```

#### 64. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1052-L1058` → after: `L936-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L936-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L936-L947) · [Before (L1052-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1052-L1058)

```diff
- 
-     function BQ(ee) {
-       return {
-         KM: ee.str(),
-         iM: ee.str(),
-         frequency: ee.float(),
-         AM: tQ(ee)
+     var Xp;
+     Xp = "", Ap(new Lt.f("platform-logger", (tt => new Yt(tt)), "PRIVATE")), Ap(new Lt.f("heartbeat", (tt => new Mp(tt)), "PRIVATE")), ip(Bt, Dt, Xp), ip(Bt, Dt, "esm2017"), ip("fire-js", "")
+   },
+   45363: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ut,
+       f: () => Rt
+     });
+     var Lt = ht(45371);
+     class Rt {
+       constructor(tt, pt, ht) {
+         this.name = tt, this.instanceFactory = pt, this.type = ht, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
```

#### 65. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1060-L1073` → after: `L949-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L949-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L949-L959) · [Before (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1060-L1073)

```diff
-     }
- 
-     function zQ(ee) {
-       return ee.mK(BQ)
-     }
- 
-     function LQ(ee) {
-       return {
-         blockName: ee.str(),
-         radius: ee.long(),
-         PM: ee.long(),
-         bl: ee.long(),
-         dl: ee.long(),
-         mM: ee.float()
+       setInstantiationMode(tt) {
+         return this.instantiationMode = tt, this
+       }
+       setMultipleInstances(tt) {
+         return this.multipleInstances = tt, this
+       }
+       setServiceProps(tt) {
+         return this.serviceProps = tt, this
+       }
+       setInstanceCreatedCallback(tt) {
+         return this.onInstanceCreated = tt, this
```

#### 66. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1076-L1089` → after: `L962-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L962-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L962-L1093) · [Before (L1076-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1076-L1089)

```diff
- 
-     function TQ(ee) {
-       return ee.mK(LQ)
-     }
- 
-     function UQ(ee) {
-       return {
-         bl: ee.long(),
-         dl: ee.long(),
-         kl: ee.long(),
-         Ol: ee.bool(),
-         Xl: FQ(ee),
-         rM: zQ(ee),
-         fM: TQ(ee)
+     const At = "[DEFAULT]";
+     class bt {
+       constructor(tt, pt) {
+         this.name = tt, this.container = pt, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       }
+       get(tt) {
+         const pt = this.normalizeInstanceIdentifier(tt);
+         if (!this.instancesDeferred.has(pt)) {
+           const tt = new Lt.d;
+           if (this.instancesDeferred.set(pt, tt), this.isInitialized(pt) || this.shouldAutoInitialize()) try {
+             const ht = this.getOrInitializeService({
+               instanceIdentifier: pt
+             });
+             ht && tt.resolve(ht)
+           } catch (ht) {}
+         }
+ ... (116 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1092-L1094` → after: `L1096-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1096-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L1096-L1115) · [Before (L1092-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1092-L1094)

```diff
- 
-     function qQ(ee) {
-       return ee.mK(UQ)
+     class Ut {
+       constructor(tt) {
+         this.name = tt, this.providers = new Map
+       }
+       Y5(tt) {
+         const pt = this.getProvider(tt.name);
+         if (pt.isComponentSet()) throw new Error(`Component ${tt.name} has already been registered with ${this.name}`);
+         pt.setComponent(tt)
+       }
+       addOrOverwriteComponent(tt) {
+         this.getProvider(tt.name).isComponentSet() && this.providers.delete(tt.name), this.Y5(tt)
+       }
+       getProvider(tt) {
+         if (this.providers.has(tt)) return this.providers.get(tt);
+         const pt = new bt(tt, this);
+         return this.providers.set(tt, pt), pt
+ ... (4 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1096-L1103` → after: `L1117-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1117-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L1117-L1200) · [Before (L1096-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1096-L1103)

```diff
- 
-     function JQ(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           name: ee.str(),
-           SM: qe(ee)
-         }
-       }(ee)
+   },
+   45380: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Rt,
+       f: () => et,
+       i: () => kt,
+       k: () => mt
+     });
+     const Lt = [];
+     var Rt;
+     ! function(tt) {
+       tt[tt.DEBUG = 0] = "DEBUG", tt[tt.VERBOSE = 1] = "VERBOSE", tt[tt.INFO = 2] = "INFO", tt[tt.WARN = 3] = "WARN", tt[tt.ERROR = 4] = "ERROR", tt[tt.SILENT = 5] = "SILENT"
+     }(Rt || (Rt = {}));
+     const At = {
+         debug: Rt.DEBUG,
+         verbose: Rt.VERBOSE,
+ ... (68 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1107-L1112` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L1204-L1206) · [Before (L1107-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1107-L1112)

```diff
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           terrain: JQ(ee),
-           hM: TQ(ee)
-         }
-       }(ee)
+       Lt.forEach((pt => {
+         pt.setLogLevel(tt)
+       }))
```

#### 70. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1115-L1119` → after: `L1209-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1209-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L1209-L1230) · [Before (L1115-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1115-L1119)

```diff
-     function CQ(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           layers: qQ(ee),
-           pM: WQ(ee)
+     function mt(tt, pt) {
+       for (const ht of Lt) {
+         let Lt = null;
+         pt && pt.level && (Lt = At[pt.level]), ht.userLogHandler = null === tt ? null : function(pt, ht) {
+           for (var At = arguments.length, bt = new Array(At > 2 ? At - 2 : 0), Ut = 2; Ut < At; Ut++) bt[Ut - 2] = arguments[Ut];
+           const Gt = bt.map((tt => {
+             if (null == tt) return null;
+             if ("string" === typeof tt) return tt;
+             if ("number" === typeof tt || "boolean" === typeof tt) return tt.toString();
+             if (tt instanceof Error) return tt.message;
+             try {
+               return JSON.stringify(tt)
+             } catch (pt) {
+               return null
+             }
+           })).filter((tt => tt)).join(" ");
+ ... (6 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1121` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/343.js#L1232) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/343.js#L1121)

```diff
-       }(ee)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L7` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/344.js#L5-L18) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/344.js#L4-L7)

```diff
-   45206: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Me,
-       e: () => ae
+   45383: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       getAnalytics: () => zp,
+       getGoogleAnalyticsClientId: () => Jp,
+       initializeAnalytics: () => ap,
+       isSupported: () => Ep,
+       logEvent: () => Rh,
+       setAnalyticsCollectionEnabled: () => hh,
+       setConsent: () => Ah,
+       setCurrentScreen: () => Sp,
+       setDefaultEventParameters: () => Lh,
+       setUserId: () => th,
+       setUserProperties: () => ph,
+       settings: () => Vp
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L9` → after: `L20-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/344.js#L20-L200) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/344.js#L9)

```diff
-     let le = Number.NEGATIVE_INFINITY;
+     var Lt = ht(45357),
+       Rt = ht(45380),
+       At = ht(45371),
+       bt = ht(45363);
+     let Ut, Gt;
+     const et = new WeakMap,
+       kt = new WeakMap,
+       mt = new WeakMap,
+       Tt = new WeakMap,
+       Ot = new WeakMap;
+     let rt = {
+       get(tt, pt, ht) {
+         if (tt instanceof IDBTransaction) {
+           if ("done" === pt) return kt.get(tt);
+           if ("objectStoreNames" === pt) return tt.objectStoreNames || mt.get(tt);
+           if ("store" === pt) return ht.objectStoreNames[1] ? void 0 : ht.objectStore(ht.objectStoreNames[0])
+ ... (165 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L12-L13` → after: `L203-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/344.js#L203-L220) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/344.js#L12-L13)

```diff
-       le = performance.now()
-     }
+       try {
+         const tt = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(tt), tt[0] = 112 + tt[0] % 16;
+         const pt = function(tt) {
+           const pt = (ht = tt, btoa(String.fromCharCode(...ht)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var ht;
+           return pt.substr(0, 22)
+         }(tt);
+         return Zt.test(pt) ? pt : ""
+       } catch (tt) {
+         return ""
+       }
+     }
+ 
+     function Nt(tt) {
+       return `${tt.appName}!${tt.appId}`
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L16-L44` → after: `L223-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L223-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/344.js#L223-L865) · [Before (L16-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/344.js#L16-L44)

```diff
-       return Qe - le <= ee
-     }
-   },
-   45183: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => le
-     });
-     const le = {
-       stop: () => le,
-       fade: () => le,
-       rate: () => le,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => le,
-       setPannerAttr: () => le,
-       setPosition: () => le,
- ... (13 more removed lines; see GitHub link above)
+       const ht = Nt(tt);
+       Ht(ht, pt),
+         function(tt, pt) {
+           const ht = ct();
+           ht && ht.postMessage({
+             key: tt,
+             fid: pt
+           });
+           zt()
+         }(ht, pt)
+     }
+ 
+     function Ht(tt, pt) {
+       const ht = wt.get(tt);
+       if (ht)
+         for (const Lt of ht) Lt(pt)
+ ... (627 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L48` → after: `L869-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L869-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/344.js#L869-L939) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/344.js#L48)

```diff
-       Re = !0;
+       if (Hp) throw Ip.create("already-initialized");
+       tt.dataLayerName && (wp = tt.dataLayerName), tt.gtagName && (xp = tt.gtagName)
+     }
+ 
+     function cp(tt, pt, ht) {
+       ! function() {
+         const tt = [];
+         if ((0, At.I)() && tt.push("This is a browser extension environment."), (0, At.i)() || tt.push("Cookies are not available."), tt.length > 0) {
+           const pt = tt.map(((tt, pt) => `(${pt+1}) ${tt}`)).join(" "),
+             ht = Ip.create("invalid-analytics-context", {
+               errorInfo: pt
+             });
+           qp.warn(ht.message)
+         }
+       }();
+       const Lt = tt.options.appId;
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L50-L53` → after: `L941-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L941-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/344.js#L941-L992) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/344.js#L50-L53)

```diff
-         ee()
-       } finally {
-         Re = !1
-       }
+         return await (0, At.cb)()
+       } catch (tt) {
+         return !1
+       }
+     }
+ 
+     function Sp(tt, pt, ht) {
+       tt = (0, At.F)(tt), async function(tt, pt, ht, Lt) {
+         if (Lt && Lt.global) return tt("set", {
+           screen_name: ht
+         }), Promise.resolve();
+         tt("config", await pt, {
+           update: !0,
+           screen_name: ht
+         })
+       }(Np, np[tt.app.options.appId], pt, ht).catch((tt => qp.error(tt)))
+ ... (36 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L57-L124` → after: `L996-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L996-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/344.js#L996-L1039) · [Before (L57-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/344.js#L57-L124)

```diff
-       if (Re) return !1;
-       switch (ee) {
-         case le.F.MouseDown:
-         case le.F.MouseUp:
-         case le.F.TouchStart:
-         case le.F.TouchEnd:
-         case le.F.TouchCancel:
-         case le.F.TouchButton:
-           return !0;
-         case le.F.KeyDown:
-         case le.F.KeyUp:
-           return 0 === (Qe & Me.g.Repeat) && !(0, ae.g)(document.activeElement);
-         default:
-           return !1
-       }
-     }
- ... (52 more removed lines; see GitHub link above)
+       tt = (0, At.F)(tt), async function(tt, pt) {
+         const ht = await tt;
+         window[`ga-disable-${ht}`] = !pt
+       }(np[tt.app.options.appId], pt).catch((tt => qp.error(tt)))
+     }
+ 
+     function Lh(tt) {
+       Np ? Np("set", tt) : Pp(tt)
+     }
+ 
+     function Rh(tt, pt, ht, Lt) {
+       tt = (0, At.F)(tt), async function(tt, pt, ht, Lt, Rt) {
+         if (Rt && Rt.global) tt("event", ht, Lt);
+         else {
+           const Rt = await pt;
+           tt("event", ht, Object.assign(Object.assign({}, Lt), {
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L44` → after: `L5-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L5-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/345.js#L5-L258) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/345.js#L4-L44)

```diff
-   45327: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       AchievementsMenuBody: () => Fe,
-       AchievementsTabLabel: () => pe,
-       AchievementsTabShown: () => he,
-       default: () => ve
-     });
-     je(39875);
-     var le = je(69),
-       Me = je(439),
-       ae = je(20),
-       Re = je(1412),
-       ne = je(1815),
-       Ye = je(45334),
-       re = je(45373),
-       oe = je(45379),
- ... (25 more removed lines; see GitHub link above)
+     45386: (tt, pt, ht) => {
+         ht.r(pt), ht.d(pt, {
+           ActionCodeOperation: () => Tt,
+           ActionCodeURL: () => Jp,
+           AuthCredential: () => Zp,
+           AuthErrorCodes: () => it,
+           EmailAuthCredential: () => cp,
+           EmailAuthProvider: () => ph,
+           FacebookAuthProvider: () => Ah,
+           FactorId: () => Gt,
+           GithubAuthProvider: () => Uh,
+           GoogleAuthProvider: () => bh,
+           OAuthCredential: () => ap,
+           OAuthProvider: () => Rh,
+           OperationType: () => mt,
+           PhoneAuthCredential: () => Sp,
+ ... (238 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L46-L100` → after: `L260-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L260-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/345.js#L260-L562) · [Before (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/345.js#L46-L100)

```diff
-           children: ie > me ? `${me.toLocaleString(Ae)}+` : ie.toLocaleString(Ae)
-         })]
-       })
-     }
-     const ce = {
-       claim: async ee => {
-         if (!Ye.achievementClientState.claim(ee)) throw new Error("The claim request wasn't sent");
-         (0, fe.d)()
-       },
-       claimAll: async () => {
-         if (!Ye.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, fe.d)()
-       }
-     };
- 
-     function ve() {
- ... (39 more removed lines; see GitHub link above)
+           it = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
+             DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
+             DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
+             EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
+             EMAIL_EXISTS: "auth/email-already-in-use",
+ ... (287 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L103-L201` → after: `L850-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L850-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/345.js#L850-L4026) · [Before (L103-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/345.js#L103-L201)

```diff
-         })
-       })
-     }
- 
-     function he(ee) {
-       let {
-         children: Qe
-       } = ee;
-       const {
-         hidden: je
-       } = (0, re.f)(), {
-         openEverythingMenuName: Re
-       } = (0, ae.n)(["openEverythingMenuName"]), ne = !0 === je && Re === Me.A;
-       return (0, le.useEffect)((() => {
-         ne && ae.d.set({
-           openEverythingMenuName: Me.r.SETTINGS
- ... (83 more removed lines; see GitHub link above)
+         }
+         class Rp {
+           constructor(tt) {
+             var {
+               uid: pt,
+               auth: ht,
+               stsTokenManager: Lt
+             } = tt, Rt = At(tt, ["uid", "auth", "stsTokenManager"]);
+             this.providerId = "firebase", this.proactiveRefresh = new St(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = pt, this.auth = ht, this.stsTokenManager = Lt, this.accessToken = Lt.accessToken, this.displayName = Rt.displayName || null, this.ema … [truncated]
+           }
+           async getIdToken(tt) {
+             const pt = await Et(this, this.stsTokenManager.getToken(this.auth, tt));
+             return Mt(pt, this.auth, "internal-error"), this.accessToken !== pt && (this.accessToken = pt, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), pt
+           }
+           getIdTokenResult(tt) {
+             return Vt(this, tt)
+ ... (3161 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L4)

```diff
-   45339: (ee, Qe, je) => {
+   45426: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L6-L8` → after: `L6-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L6-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L6-L143) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L6-L8)

```diff
-       c: () => ae,
-       g: () => Re,
-       i: () => Me
+       $: () => xp,
+       Ae: () => oh,
+       Af: () => hL,
+       Bb: () => nt,
+       C: () => Hp,
+       Cc: () => mp,
+       Dd: () => Yt,
+       Eb: () => Ah,
+       Ee: () => Bh,
+       Ef: () => RL,
+       Fb: () => bh,
+       Fc: () => et,
+       G: () => xt,
+       H: () => zp,
+       Hd: () => ut,
+       He: () => Hh,
+ ... (122 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L10` → after: `L145-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L145-L801) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L10)

```diff
-     var le = je(39922);
+     const Lt = -2147483648,
+       Rt = 12,
+       At = 12,
+       bt = 4095,
+       Ut = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       Gt = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L12-L16` → after: `L803-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L803-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L803-L857) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L12-L16)

```diff
-     function Me(ee) {
-       const Qe = new Map;
-       for (const le of ee) {
-         var je;
-         if (le) Qe.set(le.currency, (null !== (je = Qe.get(le.currency)) && void 0 !== je ? je : 0) + le.amount)
+     function kh(tt, pt, ht, Lt, Rt) {
+       var At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt;
+       switch (tt) {
+         case 32:
+           return 4 === Lt && (null === (At = Rt.tickEnd) || void 0 === At || At.call(Rt, qp.Pm(pt, ht)), !0);
+         case 33:
+           return 12 === Lt && (null === (bt = Rt.entitySpawned) || void 0 === bt || bt.call(Rt, op.serverId(pt, ht), op.index(pt, ht), op.kind(pt, ht)), !0);
+         case 34:
+           return 12 === Lt && (null === (Ut = Rt.entityDespawned) || void 0 === Ut || Ut.call(Rt, op.serverId(pt, ht), op.index(pt, ht), op.kind(pt, ht)), !0);
+         case 39:
+           return !(Lt < 20) && (null === (Gt = Rt.changeBlockFail) || void 0 === Gt || Gt.call(Rt, Ip.pos(pt, ht, 0), Ip.pos(pt, ht, 1), Ip.pos(pt, ht, 2), Ip.actual(pt, ht), Ip.dataLen(pt, ht), ht + 20, Lt - 20), !0);
+         case 46:
+           return 0 === Lt && (null === (et = Rt.changeBlockFailEnd) || void 0 === et || et.call(Rt), !0);
+         case 48:
+           return 20 === Lt && (null === (kt = Rt.inventoryEvent) || void 0 === kt || kt.call(Rt, Qp.what(pt, ht), Qp.value(pt, ht), Qp.pos(pt, ht, 0), Qp.pos(pt, ht, 1), Qp.pos(pt, ht, 2), Qp.block(pt, ht)), !0);
+         case 49:
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L28-L48` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L917) · [Before (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L28-L48)

```diff
-       let Qe = 0;
-       for (const je of ee.achClaims) Qe += je.achXp;
-       return {
-         keys: ee.achClaims.map((ee => {
-           let {
-             achKey: Qe
-           } = ee;
-           return Qe
-         })),
-         xp: Qe,
-         rewards: Me(ee.achClaims.map((ee => {
-           let {
-             achReward: Qe
-           } = ee;
-           return Qe && {
-             currency: Qe.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       return Th.buffer !== tt.buffer && (Th = new Uint8Array(tt.buffer)), Th
```

#### 6. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L51-L58` → after: `L920-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L920-L923) · [Before (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L51-L58)

```diff
-     function Re(ee, Qe) {
-       const je = [ee.newLevel, Qe.newLevel].filter((ee => null !== ee));
-       return {
-         keys: [...ee.keys, ...Qe.keys],
-         xp: ee.xp + Qe.xp,
-         rewards: Me([...ee.rewards, ...Qe.rewards]),
-         newLevel: 0 === je.length ? null : Math.max(...je)
-       }
+     function rh(tt, pt, ht) {
+       const Lt = tt.Mm(66, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint8(Lt + 0, ht), !0
```

#### 7. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L268-L351` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L926-L929) · [Before (L268-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L268-L351)

```diff
-     function we(ee) {
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ae.d;
-       const je = {
-           ...(0, Re.j)(),
-           unlocks: {
-             ...ee.unlocks
-           },
-           claims: {
-             ...ee.claims
-           },
-           counters: {
-             ...ee.counters
-           }
-         },
-         le = (0, ne.e)(Qe, ee.releasedScopes),
-         Me = new ie(je, Qe, void 0, le),
- ... (68 more removed lines; see GitHub link above)
+     function fh(tt, pt, ht) {
+       const Lt = tt.Mm(67, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
```

#### 8. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L353-L593` → after: `L931-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L931-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L931-L935) · [Before (L353-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L353-L593)

```diff
-     class Pe {
-       constructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ae.d;
-         this.sender = ee, this.SK = Qe, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Ne, this.backfills = new Ne, this.claimed = new Ne, this.announced = new Set, this.snapshot = this.buildSnapshot(me())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(ee) {
-         return this.listeners.add(ee), () => {
-           this.listeners.delete(ee)
-         }
-       }
-       onUnlock(ee) {
-         return this.unlocks.subscribe(ee)
-       }
- ... (225 more removed lines; see GitHub link above)
+ 
+     function Kh(tt, pt, ht) {
+       const Lt = tt.Mm(68, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint8(Lt + 0, ht), !0
```

#### 9. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L596-L647` → after: `L938-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L938-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L938-L943) · [Before (L596-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L596-L647)

```diff
-     function pe(ee) {
-       const Qe = (0, le.h)();
-       for (const je in ee) Qe[je] = ee[je];
-       return Qe
-     }
-     const ce = new Pe(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, fe.d.subscribe("connectedGameChanged", (() => {
-           (0, we.d)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
-       }
-       send(ee) {
-         if (null === (0, we.d)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, we.d)().websocketUrl), this.queued.push(ee);
-         try {
-           this.flush()
- ... (36 more removed lines; see GitHub link above)
+     function ih(tt, pt, ht, Lt) {
+       const Rt = tt.Mm(69, pt, 4 + Lt.length);
+       if (Rt < 0) return !1;
+       const At = tt.view;
+       return At.setUint8(Rt + 0, ht), Oh(At).set(Lt, At.byteOffset + Rt + 4), !0
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L649-L650` → after: `L945-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L945-L949) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L649-L650)

```diff
-     function ne(ee) {
-       return (0, Me.e)() || le.i.includes(ee)
+     function qh(tt, pt, ht, Lt, Rt) {
+       const At = tt.Mm(128, pt, 4 + Rt.length);
+       if (At < 0) return !1;
+       const bt = tt.view;
+       return bt.setUint8(At + 0, ht), bt.setUint16(At + 2, Lt, !0), Oh(bt).set(Rt, bt.byteOffset + At + 4), !0
```

#### 11. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L653-L655` → after: `L952-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L952-L955) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L653-L655)

```diff
-     function Ye(ee, Qe) {
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, Me.e)() || (0, le.h)(ee, Qe, je)
+     function oh(tt, pt, ht) {
+       const Lt = tt.Mm(131, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setInt32(Lt + 0, ht, !0), !0
```

#### 12. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L658-L659` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L958-L961) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L658-L659)

```diff
-     function re(ee, Qe) {
-       return Qe === Re.cb || (0, ae.i)(Qe) || ("all" === ee || ee.includes(Qe)) && ne(Qe)
+     function Ih(tt, pt, ht) {
+       const Lt = tt.Mm(132, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
```

#### 13. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L682-L683` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L964-L967) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L682-L683)

```diff
-     function Ye(ee) {
-       return (0, ne.bb)(ee, Number.POSITIVE_INFINITY)
+     function Qh(tt, pt, ht) {
+       const Lt = tt.Mm(133, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
```

#### 14. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L686-L687` → after: `L970-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L970-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L970-L987) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L686-L687)

```diff
-     function re(ee) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye(ee)).reduce(((Qe, je) => Qe + (0, ne._)(ee.achievements[je])), 0)
+     function Yh(tt, pt, ht) {
+       const Lt = tt.Mm(144, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint8(Lt + 0, ht), !0
+     }
+ 
+     function Bh(tt, pt, ht, Lt, Rt) {
+       const At = tt.Mm(145, pt, 12);
+       if (At < 0) return !1;
+       const bt = tt.view;
+       return bt.setInt32(At + 0, ht, !0), bt.setInt32(At + 4, Lt, !0), bt.setInt32(At + 8, Rt, !0), !0
+     }
+ 
+     function Dh(tt, pt, ht, Lt) {
+       const Rt = tt.Mm(256, pt, 4 + Lt.length);
+       if (Rt < 0) return !1;
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L691-L694` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L991-L993) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L691-L694)

```diff
-       return Ye(ee).filter((le => {
-         const Me = ee.achievements[le].progress;
-         return (null === Me || void 0 === Me ? void 0 : Me.counter) === Qe && Me.target > je
-       }))
+       const Lt = tt.Mm(258, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint8(Lt + 0, ht), !0
```

#### 16. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L697-L704` → after: `L996-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L996-L1003) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L697-L704)

```diff
-     function Ke(ee) {
-       const Qe = Qe => (0, Me.f)(ee.scope, Qe),
-         je = Qe => (0, Me.f)(ee.scope, Qe, "counter");
-       return Object.keys(ee.achievements).every(Qe) && Object.keys(ee.counters).every(je) ? ee : {
-         ...ee,
-         achievements: (0, le.l)(ee.achievements, Qe),
-         counters: (0, le.l)(ee.counters, je)
-       }
+     function Ch(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+       const et = tt.Mm(320, pt, 48 + Gt.length);
+       if (et < 0) return !1;
+       const kt = tt.view;
+       kt.setUint32(et + 0, ht, !0), kt.setUint16(et + 4, Lt, !0), kt.setUint16(et + 6, Rt, !0), kt.setUint32(et + 8, At, !0);
+       for (let mt = 0; mt < 3; mt++) kt.setFloat64(et + 12 + 8 * mt, bt[mt], !0);
+       for (let mt = 0; mt < 3; mt++) kt.setFloat32(et + 36 + 4 * mt, Ut[mt], !0);
+       return Oh(kt).set(Gt, kt.byteOffset + et + 48), !0
```

#### 17. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L758-L771` → after: `L1006-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1006-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L1006-L1039) · [Before (L758-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L758-L771)

```diff
-     function fe(ee, Qe) {
-       const je = "all" === Qe ? "*" : [...Qe].sort().join(",");
-       let le = Ae.get(ee);
-       le || (le = new Map, Ae.set(ee, le));
-       let Me = le.get(je);
-       return Me || (le.size >= we && le.clear(), Me = new ie(ee, Qe), le.set(je, Me)), Me
-     }
-   },
-   45364: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => ne
-     });
-     var le = je(4056),
-       Me = je(4058);
+     function jh(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+       const et = tt.Mm(321, pt, 48 + Gt.length);
+       if (et < 0) return !1;
+       const kt = tt.view;
+       kt.setUint32(et + 0, ht, !0), kt.setInt32(et + 4, Lt, !0), kt.setUint16(et + 8, Rt, !0), kt.setUint16(et + 10, At, !0);
+       for (let mt = 0; mt < 3; mt++) kt.setFloat64(et + 12 + 8 * mt, bt[mt], !0);
+       for (let mt = 0; mt < 3; mt++) kt.setFloat32(et + 36 + 4 * mt, Ut[mt], !0);
+       return Oh(kt).set(Gt, kt.byteOffset + et + 48), !0
+     }
+ 
+     function lh(tt, pt, ht, Lt, Rt, At, bt) {
+       const Ut = tt.Mm(322, pt, 44 + bt.length);
+       if (Ut < 0) return !1;
+       const Gt = tt.view;
+       Gt.setUint32(Ut + 0, ht, !0), Gt.setUint32(Ut + 4, Lt, !0);
+       for (let et = 0; et < 3; et++) Gt.setFloat64(Ut + 8 + 8 * et, Rt[et], !0);
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L774-L778` → after: `L1042-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1042-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L1042-L1080) · [Before (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L774-L778)

```diff
-       var je, ae;
-       const Re = (0, le.j)(Qe),
-         ne = Re && ee.getAchievementSet(Re.scope),
-         Ye = null === (je = ee.getDefinition(Qe)) || void 0 === je || null === (ae = je.progress) || void 0 === ae ? void 0 : ae.counter;
-       return ne && void 0 !== Ye ? (0, Me.X)(ne, Ye).map((ee => (0, le.g)(ne.scope, ee))) : []
+       return !(tt.Mm(325, pt, 0) < 0)
+     }
+ 
+     function Wh(tt, pt, ht, Lt, Rt, At) {
+       const bt = tt.Mm(384, pt, 16);
+       if (bt < 0) return !1;
+       const Ut = tt.view;
+       return Ut.setUint32(bt + 0, ht, !0), Ut.setUint32(bt + 4, Lt, !0), Ut.setFloat32(bt + 8, Rt, !0), Ut.setFloat32(bt + 12, At, !0), !0
+     }
+ 
+     function uh(tt, pt, ht, Lt, Rt, At, bt) {
+       const Ut = tt.Mm(385, pt, 36 + bt.length);
+       if (Ut < 0) return !1;
+       const Gt = tt.view;
+       Gt.setUint32(Ut + 0, ht, !0), Gt.setUint32(Ut + 4, Lt, !0);
+       for (let et = 0; et < 3; et++) Gt.setFloat64(Ut + 8 + 8 * et, Rt[et], !0);
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L782-L783` → after: `L1084-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1084-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L1084-L1107) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L782-L783)

```diff
-       const le = ee.indexOf(Qe);
-       return le >= 0 && le < ee.indexOf(je) ? je : Qe
+       const Lt = tt.Mm(388, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
+     }
+ 
+     function nh(tt, pt, ht, Lt) {
+       const Rt = tt.Mm(389, pt, 8);
+       if (Rt < 0) return !1;
+       const At = tt.view;
+       return At.setInt32(Rt + 0, ht, !0), At.setFloat32(Rt + 4, Lt, !0), !0
+     }
+ 
+     function vh(tt, pt, ht, Lt) {
+       const Rt = tt.Mm(390, pt, 8);
+       if (Rt < 0) return !1;
+       const At = tt.view;
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L787-L789` → after: `L1111-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1111-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/346.js#L1111-L1409) · [Before (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/346.js#L787-L789)

```diff
-       const le = ae(ee, Qe),
-         Me = je.map((ee => Re(le, ee, Qe)));
-       return [...new Set(Me)]
+       const Lt = tt.Mm(392, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
+     }
+ 
+     function Nh(tt, pt, ht, Lt, Rt) {
+       const At = tt.Mm(393, pt, 12);
+       if (At < 0) return !1;
+       const bt = tt.view;
+       return bt.setUint32(At + 0, ht, !0), bt.setUint16(At + 4, Lt, !0), bt.setFloat32(At + 8, Rt, !0), !0
+     }
+ 
+     function wh(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
+       const Tt = tt.Mm(394, pt, 56 + mt.length);
+       if (Tt < 0) return !1;
+       const Ot = tt.view;
+ ... (283 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L4)

```diff
-   45379: (ee, Qe, je) => {
+   45451: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L6)

```diff
-       b: () => SQ
+       e: () => Gt,
+       h: () => Ut,
+       j: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L8-L84` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L10-L16) · [Before (L8-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L8-L84)

```diff
-     var le = je(69),
-       Me = je(1315),
-       ae = je.n(Me),
-       Re = je(39906),
-       ne = je(1412),
-       Ye = je(1676),
-       re = je(6210),
-       oe = je(45383),
-       Ke = je(39885),
-       ie = je(39898),
-       Ae = je(1515);
- 
-     function we(ee) {
-       let {
-         badge: Qe,
-         rarities: je,
- ... (61 more removed lines; see GitHub link above)
+     var Lt = ht(45455),
+       Rt = ht(7139),
+       At = ht(45460);
+ 
+     function bt(tt) {
+       return tt.payloadKind === Rt.nc.Msgpack ? (0, Lt.c)(tt.payload) : void 0
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L87-L203` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L19) · [Before (L87-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L87-L203)

```diff
-       return null !== Qe && ee.achName.toLowerCase() === Qe.toLowerCase()
-     }
-     var he = je(4890),
-       Ge = je(4402),
-       Fe = je(1333),
-       ge = je(1987),
-       te = je(45405);
- 
-     function Be(ee) {
-       let {
-         friends: Qe,
-         achievementKey: je,
-         companion: Me
-       } = ee;
-       const {
-         t: Re,
- ... (101 more removed lines; see GitHub link above)
+       if (pt.payloadKind === Rt.nc.Bytes || pt.payloadKind === Rt.nc.MsgpackBin) return (0, At.e)(tt, pt.payload)
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L207-L217` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L23) · [Before (L207-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L207-L217)

```diff
-       return {
-         isError: !1,
-         name: ee.achName,
-         urlId: ee.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: pe.b,
-         location: {
-           status: "offline"
-         }
-       }
+       return null !== tt && "object" === typeof tt
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L219-L683` → after: `L25-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L25-L40) · [Before (L219-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L219-L683)

```diff
-     var Ue = je(45411),
-       qe = je(45416),
-       Je = je(45424),
-       We = je(45431);
- 
-     function Ce(ee) {
-       let {
-         badge: Qe,
-         snapshot: je,
-         context: Me,
-         shownKey: Re,
-         onShowTier: we,
-         onClose: Ne,
-         nowMs: pe
-       } = ee;
-       const {
- ... (449 more removed lines; see GitHub link above)
+   },
+   45463: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => mt,
+       f: () => Tt,
+       i: () => Ot,
+       m: () => kt,
+       q: () => Kt
+     });
+     var Lt = ht(7139),
+       Rt = ht(40049);
+     const At = new Map,
+       bt = new Set,
+       Ut = new Set;
+     let Gt = 0,
+       et = 0;
```

#### 7. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L686-L688` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L43-L45) · [Before (L686-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L686-L688)

```diff
-       return {
-         state: ee,
-         effect: Qe
+       let ht = At.get(tt);
+       return ht || (ht = new Set, At.set(tt, ht)), ht.add(pt), () => {
+         ht.delete(pt)
```

#### 8. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L693-L697` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L54-L56) · [Before (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L693-L697)

```diff
-       return nQ(aQ, "dragging" === ee.phase ? {
-         type: "cancel"
-       } : "pending" === ee.phase ? {
-         type: "release"
-       } : RQ)
+       return bt.add(tt), () => {
+         bt.delete(tt)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L700-L701` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L59-L62) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L700-L701)

```diff
-     function rQ(ee, Qe, je) {
-       return Math.hypot(Qe - ee.startX, je - ee.startY) > De
+     function Ot(tt) {
+       return Ut.add(tt), () => {
+         Ut.delete(tt)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L705` → after: `L67-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L67-L72) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L705)

```diff
-       return String(ee)
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt;
+       for (const Lt of pt) try {
+         Lt()
+       } catch (ht) {
+         tt ? (0, Rt.m)(ht, rt) : console.error(rt, ht)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L707-L709` → after: `L74-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L74-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L74-L99) · [Before (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L707-L709)

```diff
-     var KQ = je(11222);
-     const iQ = 600,
-       AQ = 150;
+     const Kt = {
+       fire: function(tt) {
+         if ("connection" === tt.type) {
+           const pt = tt.phase === Lt.D.Activated && tt.conn !== Gt && tt.conn > et,
+             ht = (tt.phase === Lt.D.Left || tt.phase === Lt.D.Closed) && tt.conn === Gt;
+           return void(pt || ht ? (Gt = pt ? tt.conn : 0, ft(!0)) : tt.phase === Lt.D.Resumed && 0 !== Gt && tt.conn > et && (Gt = tt.conn, ft(!0, Ut)))
+         }
+         const pt = At.get(tt.Jk);
+         if (pt && tt.conn === Gt && 0 !== Gt)
+           for (const Lt of pt) try {
+             Lt(tt)
+           } catch (ht) {
+             (0, Rt.m)(ht, rt)
+           }
+       },
+       close: function(tt) {
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L711-L824` → after: `L101-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L101-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L101-L211) · [Before (L711-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L711-L824)

```diff
-     function wQ(ee, Qe) {
-       var je, le, Me;
-       return "off" === (Me = null === (je = document.elementFromPoint(ee, Qe)) || void 0 === je || null === (le = je.closest(`[${MQ}]`)) || void 0 === le ? void 0 : le.getAttribute(MQ)) || "row" === Me ? Me : null !== Me && void 0 !== Me && /^\d+$/.test(Me) ? Number(Me) : null
-     }
- 
-     function fQ(ee) {
-       const Qe = new AbortController;
-       window.addEventListener("click", (je => {
-         je.target instanceof Node && ee.contains(je.target) && (je.preventDefault(), je.stopPropagation()), Qe.abort()
-       }), {
-         capture: !0,
-         signal: Qe.signal
-       }), setTimeout((() => {
-         Qe.abort()
-       }), iQ)
-     }
- ... (98 more removed lines; see GitHub link above)
+     function Rt(tt) {
+       const pt = new At(tt),
+         ht = pt.value();
+       if (pt.at !== tt.length) throw new Error(`msgpack: ${tt.length-pt.at} bytes after the value`);
+       return ht
+     }
+     class At {
+       constructor(tt) {
+         this.bytes = tt, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(tt.buffer, tt.byteOffset, tt.byteLength)
+       }
+       value() {
+         const tt = this.u8();
+         if (tt <= 127) return tt;
+         if (tt >= 224) return tt - 256;
+         if (tt >= 128 && tt <= 143) return this.map(15 & tt);
+         if (tt >= 144 && tt <= 159) return this.array(15 & tt);
+ ... (95 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L826-L895` → after: `L213-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L213-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L213-L256) · [Before (L826-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L826-L895)

```diff
-         },
-         Se = ee => {
-           const Qe = function(ee, Qe) {
-             switch (Qe.type) {
-               case "press": {
-                 if ("idle" !== ee.phase) return nQ(ee, RQ);
-                 const {
-                   pointerId: je,
-                   x: le,
-                   y: Me
-                 } = Qe;
-                 return nQ({
-                   phase: "pending",
-                   pointerId: je,
-                   startX: le,
-                   startY: Me,
- ... (54 more removed lines; see GitHub link above)
+           return Rt
+         }
+         return Lt.decode(ht.subarray(pt, pt + tt))
+       }
+       bin(tt) {
+         const pt = this.take(tt);
+         return this.bytes.subarray(pt, pt + tt)
+       }
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(tt) {
+         this.enter();
+         const pt = [];
+         for (let ht = 0; ht < tt; ht++) pt.push(this.value());
+         return this.depth--, pt
+ ... (28 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1005-L1025` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L259) · [Before (L1005-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1005-L1025)

```diff
-         }), [ee]);
-         const ne = (0, le.useCallback)((ee => {
-             var Qe;
-             null !== (Qe = Me.current) && void 0 !== Qe && Qe.dragging() && ee.cancelable && ee.preventDefault()
-           }), []),
-           Ye = (0, le.useCallback)((ee => {
-             null === ee || void 0 === ee || ee.addEventListener("touchmove", ne, {
-               passive: !1
-             })
-           }), [ne]);
-         return {
-           press: (Qe, le, ae) => {
-             if (!Qe.isPrimary || null !== Me.current) return;
-             if (Re.current.swiped && performance.now() - Re.current.lastScrollAt < AQ) return;
-             const Ye = NQ(Qe, le, ae, ee.current, ne, (() => je.current), (() => {
-               Me.current === Ye && (Me.current = null)
- ... (5 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${pt} of ${tt} bytes`)
```

#### 15. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1112-L1114` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L263-L266) · [Before (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1112-L1114)

```diff
-     const mQ = "(max-width: 600px)",
-       pQ = .6,
-       cQ = 120;
+     const bt = new TextEncoder,
+       Ut = -(2n ** 63n),
+       Gt = 2n ** 63n - 1n,
+       et = 2n ** 64n - 1n;
```

#### 16. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1116-L1163` → after: `L268-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L268-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L268-L387) · [Before (L1116-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1116-L1163)

```diff
-     function vQ(ee, Qe) {
-       return Qe.offsetHeight + (parseFloat(getComputedStyle(ee).rowGap) || 0)
-     }
- 
-     function SQ(ee) {
-       let {
-         snapshot: Qe,
-         context: je,
-         openOnKey: Me = null
-       } = ee;
-       const {
-         t: fe,
-         selectedLanguage: Ne
-       } = (0, ne.F)(), [Pe, me] = (0, le.useState)(null), pe = (0, le.useRef)(new Map), ce = (0, le.useRef)(null), ve = (0, le.useRef)(null), Se = (0, le.useRef)(null), he = (0, le.useRef)(null), Ge = (0, le.useRef)(null), Fe = (0, Ue.n)(Qe.shown.sets), ge = (0, le.useMemo)((() = … [truncated]
-         const [je, Me] = (0, le.useState)(null), ae = Qe && !1 !== je, {
-           cabinet: Re,
- ... (32 more removed lines; see GitHub link above)
+     function kt(tt) {
+       const pt = new mt;
+       return pt.value(tt, 0), pt.bytes()
+     }
+     class mt {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(tt, pt) {
+         if (pt > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof tt) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+ ... (104 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1165-L1188` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L389) · [Before (L1165-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1165-L1188)

```diff
-         }), [ne, Ye, re, ae, je]), ae
-       }({
-         cabinet: Ge,
-         column: Se,
-         showcase: he,
-         shelves: ve
-       }, Be && Qe.showcase.length > 0), Le = (0, le.useMemo)((() => (0, Ue.e)(Qe, Fe)), [Qe, Fe]), {
-         after: Te
-       } = (0, re.e)(ve, "y", `${te}|${ze}|${Le.length>0}`), {
-         saveShowcase: Je
-       } = je, We = (0, qe.c)(), ye = PQ(Qe.showcase, Je && !We ? ee => {
-         Je(ee).catch((ee => {
-           console.warn("Couldn't save the achievement showcase", ee)
-         }))
-       } : null, ve), Ie = (0, le.useMemo)((() => ge.map((ee => ({
-         set: ee,
- ... (8 more removed lines; see GitHub link above)
+           return tt
```

#### 18. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1190-L1207` → after: `L391-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L391-L409) · [Before (L1190-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1190-L1207)

```diff
-       })), [Ee, Ve] = (0, le.useState)(null !== se), [ue, Ze] = (0, le.useState)((() => ({
-         withRecord: Qe.hasRecord,
-         key: null !== se && void 0 !== se ? se : (0, oe.s)(Qe, Ie[0].badges)
-       })));
-       !ue.withRecord && Qe.hasRecord && Ze({
-         withRecord: !0,
-         key: null !== se && void 0 !== se ? se : (0, oe.s)(Qe, Ie[0].badges)
-       }), (0, le.useEffect)((() => {
-         if (null === se) return;
-         const ee = requestAnimationFrame((() => {
-           var ee;
-           const Qe = null === (ee = ve.current) || void 0 === ee ? void 0 : ee.querySelector(".AchievementCabinetBadge.Picked");
-           null === Qe || void 0 === Qe || Qe.scrollIntoView({
-             block: window.matchMedia(mQ).matches ? "start" : "nearest"
-           })
-         }));
- ... (2 more removed lines; see GitHub link above)
+         return Rt.decode(this.buf.subarray(pt, ht))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(tt) {
+         const pt = this.take(tt);
+         return this.buf.slice(pt, pt + tt)
+       }
+       index(tt) {
+         const pt = this.long();
+         if (!(pt >= 0 && pt < tt)) throw new RangeError(`avro: index ${pt} of ${tt}`);
+         return pt
+       }
+       rm(tt) {
+         const pt = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1209-L1278` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L411-L418) · [Before (L1209-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1209-L1278)

```diff
-       }), []);
-       const De = null !== Pe && void 0 !== Pe ? Pe : ue.key,
-         eQ = null === De ? null : (0, oe.i)(He, De),
-         QQ = (ee, Qe) => {
-           me(ee), xe(null), Ve(!0), null !== Qe && window.matchMedia(mQ).matches && requestAnimationFrame((() => {
-             Qe.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }))
-         },
-         jQ = Be && (0, Ae.jsxs)("div", {
-           ...ye.row(),
-           ref: he,
-           className: "AchievementCabinetShowcase",
-           children: [Array.from({
- ... (54 more removed lines; see GitHub link above)
+         return pt
+       }
+       map(tt) {
+         const pt = {};
+         for (let ht = this.long(); 0 !== ht; ht = this.long()) {
+           ht = this.block(ht);
+           for (let Lt = 0; Lt < ht; Lt++) {
+             pt[this.str()] = tt(this)
```

#### 20. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1280-L1369` → after: `L420-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L420-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L420-L454) · [Before (L1280-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1280-L1369)

```diff
-         }), (0, Ae.jsxs)("div", {
-           className: "AchievementCabinetPanes",
-           children: [(0, Ae.jsxs)("div", {
-             ...ye.off(),
-             ref: Se,
-             className: "AchievementCabinetShelvesColumn",
-             children: [ze && jQ, (0, Ae.jsxs)("div", {
-               ref: ve,
-               className: ae()("AchievementCabinetShelves", {
-                 MoreBelow: Te
-               }),
-               children: [!ze && jQ, Ie.map((ee => {
-                 let {
-                   set: le,
-                   badges: Me,
-                   mastered: ae,
- ... (74 more removed lines; see GitHub link above)
+         }
+         return pt
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(tt) {
+         let pt = tt;
+         if (pt < 0 && (pt = -pt, this.long()), pt > this.buf.length - this.at) throw new RangeError(`avro: block of ${pt} items in ${this.buf.length-this.at} bytes`);
+         return pt
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const tt = this.long();
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1372` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L457) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1372)

```diff
-   45395: (ee, Qe, je) => {
+   45445: (tt, pt, ht) => {
```

#### 22. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1374-L1376` → after: `L459-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L459-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L459-L484) · [Before (L1374-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1374-L1376)

```diff
-       b: () => Ke,
-       d: () => oe,
-       e: () => re
+       D: () => jt,
+       G: () => Rt,
+       H: () => Ut,
+       I: () => Ot,
+       K: () => Mt,
+       M: () => Dt,
+       N: () => Yt,
+       P: () => kt,
+       T: () => mt,
+       W: () => Ct,
+       _: () => rt,
+       ab: () => ot,
+       db: () => ft,
+       e: () => Qt,
+       g: () => Kt,
+       hb: () => Gt,
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1378-L1383` → after: `L486-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L486-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L486-L682) · [Before (L1378-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1378-L1383)

```diff
-     var le = je(69),
-       Me = je(1412),
-       ae = je(1768),
-       Re = je(45383),
-       ne = je(39898),
-       Ye = je(1515);
+     const Lt = 2,
+       Rt = 12,
+       At = 27,
+       bt = 40,
+       Ut = 52,
+       Gt = 59,
+       et = 63,
+       kt = 83,
+       mt = 84,
+       Tt = 89,
+       Ot = 91,
+       rt = 93,
+       ft = 94,
+       Kt = 95,
+       it = 97,
+       qt = 101,
+ ... (181 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1388-L1396` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L686) · [Before (L1388-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1388-L1396)

```diff
-         claiming: Qe === ee,
-         failed: Me === ee,
-         send: Qe => {
-           je(ee), ae(null), Qe().catch((Qe => {
-             console.warn("Couldn't claim achievements", Qe), ae(ee)
-           })).finally((() => {
-             je((Qe => Qe === ee ? null : Qe))
-           }))
-         }
+         entityName: tt.str()
```

#### 25. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1401-L1461` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L691-L692) · [Before (L1401-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1401-L1461)

```diff
-       let {
-         badge: Qe,
-         claims: je,
-         className: le,
-         failedClassName: oe
-       } = ee;
-       const {
-         t: Ke,
-         selectedLanguage: ie
-       } = (0, Me.F)(), Ae = re(Qe.key), we = (0, Re.k)(Qe);
-       return we ? we.here ? (0, Ye.jsxs)(Ye.Fragment, {
-         children: [(0, Ye.jsx)(ae.t, {
-           className: le,
-           disabled: Ae.claiming,
-           onClick: () => {
-             Ae.send((() => je.claim(we.keys)))
- ... (45 more removed lines; see GitHub link above)
+       const pt = tt.index(4);
+       return 0 === pt ? tt.str() : 1 === pt ? tt.long() : 2 === pt ? tt.bool() : Xt(tt)
```

#### 26. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1479-L1583` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L695-L698) · [Before (L1479-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1479-L1583)

```diff
-     function Ke() {
-       const {
-         t: ee
-       } = (0, ae.F)();
-       return (0, oe.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ee("achievements:unverifiedHint"),
-         children: ee("achievements:unverified")
-       })
-     }
- 
-     function ie(ee) {
-       let {
-         snapshot: Qe
-       } = ee;
-       const {
- ... (89 more removed lines; see GitHub link above)
+     function dt(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return tt.map(st)
+       }(tt)
```

#### 27. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1585-L1644` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L700-L705) · [Before (L1585-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1585-L1644)

```diff
-   },
-   45458: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => oe
-     });
-     var le = je(1315),
-       Me = je.n(le),
-       ae = je(39922),
-       Re = je(1412),
-       ne = je(1676),
-       Ye = je(39898),
-       re = je(1515);
- 
-     function oe(ee) {
-       let {
-         level: Qe,
- ... (44 more removed lines; see GitHub link above)
+ 
+     function Wt(tt) {
+       return {
+         translationKey: tt.str(),
+         params: dt(tt)
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1646-L1674` → after: `L707-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L707-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L707-L717) · [Before (L1646-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1646-L1674)

```diff
-   },
-   45466: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Ye
-     });
-     const le = 64;
-     var Me = je(1837),
-       ae = je(1336),
-       Re = je(4735),
-       ne = je(39909);
-     async function Ye(ee) {
-       const Qe = await ae.userContextManager.getCurrentUserContext(),
-         je = [];
-       try {
-         for (let ae = 0; ae < ee.length; ae += le) {
-           const ne = {
- ... (13 more removed lines; see GitHub link above)
+ 
+     function ut(tt) {
+       return 0 === tt.index(2) ? null : tt.str()
+     }
+ 
+     function Pt(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return {
+           color: ut(tt),
+           colour: ut(tt),
+           fontSize: ut(tt)
```

#### 29. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1676-L1677` → after: `L719-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L719-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L719-L736) · [Before (L1676-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1676-L1677)

```diff
-       } finally {
-         (0, ne.d)()
+       }(tt)
+     }
+ 
+     function gt(tt) {
+       return {
+         icon: tt.str(),
+         style: Pt(tt)
+       }
+     }
+ 
+     function Ft(tt) {
+       const pt = tt.index(3);
+       return 0 === pt ? {
+         string: tt.str()
+       } : 1 === pt ? {
+         styledEntityName: Xt(tt)
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1695-L1696` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L741-L742) · [Before (L1695-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1695-L1696)

```diff
-       ne = ee;
-       for (const Qe of Ye) Qe()
+       const pt = tt.index(3);
+       return 0 === pt ? null : 1 === pt ? tt.str() : tt.long()
```

#### 31. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1699-L1706` → after: `L745-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L745-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L745-L757) · [Before (L1699-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1699-L1706)

```diff
-     function oe() {
-       const [ee, Qe] = (0, le.useState)(ne > 0);
-       return (0, le.useEffect)((() => {
-         const ee = () => {
-           Qe(ne > 0)
-         };
-         return ee(), Ye.add(ee), () => {
-           Ye.delete(ee)
+     function vt(tt) {
+       return 0 === tt.index(2) ? null : tt.float()
+     }
+ 
+     function Zt(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return {
+           color: ut(tt),
+           colour: ut(tt),
+           fontWeight: nt(tt),
+           fontStyle: ut(tt),
+           fontSize: ut(tt),
+           opacity: vt(tt)
```

#### 32. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1708-L1721` → after: `L759-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L759-L766) · [Before (L1708-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1708-L1721)

```diff
-       }), []), ee
-     }
-     async function Ke(ee) {
-       re(ne + 1);
-       try {
-         const Qe = {
-             achKeys: [...ee]
-           },
-           je = await Me.b.makeSocialApiRequest("/social/set-achievement-showcase", await ae.userContextManager.getCurrentUserContext(), Qe, {
-             retries: 0
-           });
-         return (0, Re.d)(), je.achShowcase
-       } finally {
-         re(ne - 1)
+       }(tt)
+     }
+ 
+     function yt(tt) {
+       return {
+         str: Ft(tt),
+         style: Zt(tt),
+         clickableUrl: ut(tt)
```

#### 33. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1732-L1736` → after: `L770-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L770-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L770-L789) · [Before (L1732-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1732-L1736)

```diff
-     function Me(ee, Qe) {
-       let je = 0;
-       for (const ae in ee.unlocks) {
-         var Me;
-         (null === (Me = (0, le.j)(ae)) || void 0 === Me ? void 0 : Me.scope) === Qe && je++
+     function Nt(tt) {
+       return tt.str()
+     }
+ 
+     function wt(tt) {
+       return tt.rm(Nt)
+     }
+ 
+     function xt(tt) {
+       return 0 === tt.index(2) ? null : wt(tt)
+     }
+ 
+     function Ht(tt) {
+       return {
+         type: tt.str(),
+         progress: tt.float(),
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1742-L1783` → after: `L794-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L794-L798) · [Before (L1742-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1742-L1783)

```diff
-       const {
-         creatorSet: Qe
-       } = ee, je = [];
-       if (Qe) {
-         const {
-           scope: ae,
-           name: Re
-         } = Qe.game, ne = Qe.achievements.map((Qe => {
-           const je = (0, le.g)(ae, Qe.id),
-             Me = Object.hasOwn(ee.unlocks, je) ? ee.unlocks[je] : null,
-             Re = Object.hasOwn(ee.counters, je) ? ee.counters[je] : 0;
-           return {
-             key: je,
-             scope: ae,
-             id: Qe.id,
-             title: Qe.title,
- ... (26 more removed lines; see GitHub link above)
+       return {
+         type: tt.str(),
+         action: tt.str(),
+         style: Zt(tt)
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1786-L1793` → after: `L801-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L801-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L801-L817) · [Before (L1786-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1786-L1793)

```diff
-     function Re(ee, Qe) {
-       const je = (0, le.j)(Qe);
-       if (!je || !(0, le.i)(je.scope)) return null;
-       const [Me] = ae(ee), Re = null !== Me && void 0 !== Me && Me.current && Me.scope === je.scope ? Me.achievements.find((ee => ee.key === Qe)) : void 0;
-       return Re ? {
-         ...Re,
-         gameName: Me.name
-       } : null
+     function ct(tt) {
+       const pt = tt.index(7);
+       return 0 === pt ? {
+         string: tt.str()
+       } : 1 === pt ? {
+         entityName: Xt(tt)
+       } : 2 === pt ? {
+         translatedText: Wt(tt)
+       } : 3 === pt ? {
+         styledIcon: gt(tt)
+       } : 4 === pt ? {
+         St: yt(tt)
+       } : 5 === pt ? {
+         styledProgressBar: Ht(tt)
+       } : {
+         styledKeyBinding: Vt(tt)
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1807-L1835` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L820-L821) · [Before (L1807-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1807-L1835)

```diff
-     function Ye() {
-       const {
-         userContext: ee,
-         isUserContextUpdating: Qe
-       } = (0, ae.c)(), [je, Ye] = (0, le.useState)(null);
-       return (0, le.useEffect)((() => {
-         if (Qe) return;
-         let je = !0;
-         return Ye(null),
-           function(ee, Qe) {
-             var je;
-             if ((null === (je = ne) || void 0 === je ? void 0 : je.userContext) === ee && Qe - ne.requestedAtMs < Re) return ne.response;
-             const le = Me.b.makeSocialApiRequest("/social/get-friends-achievements", ee, {}),
-               ae = {
-                 userContext: ee,
-                 response: le,
- ... (13 more removed lines; see GitHub link above)
+     function zt(tt) {
+       return tt.rm(ct)
```

#### 37. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1837` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L823) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1837)

```diff
-     let re = null;
+     const Et = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
```

#### 38. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1839-L1844` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L825-L826) · [Before (L1839-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1839-L1844)

```diff
-     function oe(ee, Qe) {
-       if (re) return re(Qe);
-       const je = {
-         achKey: Qe
-       };
-       return Me.b.makeSocialApiRequest("/social/get-achievement-friends", ee, je).then((ee => ee.achFriends))
+     function St(tt) {
+       return Et[tt.index(5)]
```

#### 39. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1867-L1913` → after: `L829-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L829-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L829-L843) · [Before (L1867-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1867-L1913)

```diff
-     function Ke(ee, Qe) {
-       const [je, Re] = (0, le.useState)(null), ne = (0, le.useRef)(ee);
-       (0, le.useEffect)((() => {
-         ne.current = ee
-       }), [ee]);
-       const re = (0, le.useMemo)((() => {
-         var Qe;
-         if (null === ee || void 0 === ee || !ee.achView || !ee.achAll) return null;
-         const le = (null === je || void 0 === je ? void 0 : je.over) === ee ? je : null,
-           Re = null === (Qe = ee.achOwnClaimable) || void 0 === Qe ? void 0 : Qe.filter((ee => !(null !== le && void 0 !== le && le.claimed.includes(ee))));
-         let ne;
-         if (Re && ee.achOwnAll) ne = function(ee, Qe, je) {
-           var le;
-           const Me = {
-             ...Qe.achClaims
-           };
- ... (31 more removed lines; see GitHub link above)
+     function Jt(tt) {
+       return 0 === tt.index(2) ? null : tt.double()
+     }
+ 
+     function tp(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return {
+           lR: Jt(tt),
+           XR: tt.double(),
+           sR: tt.double(),
+           dR: tt.bool(),
+           description: zt(tt),
+           WR: tt.str(),
+           scale: Jt(tt),
+           rotation: Jt(tt)
```

#### 40. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1915-L1941` → after: `L845-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L845-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L845-L914) · [Before (L1915-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1915-L1941)

```diff
-         return null !== le && void 0 !== le && le.showcase ? {
-           ...ne,
-           showcase: le.showcase
-         } : ne
-       }), [ee, je]);
-       if (!Qe) return {
-         snapshot: re,
-         saveShowcase: null,
-         claims: null
-       };
-       const oe = ee => {
-           const Qe = ne.current;
-           Qe && Re((je => ee((null === je || void 0 === je ? void 0 : je.over) === Qe ? je : {
-             over: Qe,
-             showcase: null,
-             claimed: []
- ... (11 more removed lines; see GitHub link above)
+       }(tt)
+     }
+ 
+     function pp(tt) {
+       return 0 === tt.index(2) ? null : tt.bool()
+     }
+ 
+     function hp(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return {
+           PR: tt.double(),
+           icon: tt.str(),
+           label: zt(tt),
+           gR: tt.bool(),
+           scale: Jt(tt),
+           rotation: Jt(tt),
+ ... (54 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1943-L1956` → after: `L916-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L916-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/347.js#L916-L1011) · [Before (L1943-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/347.js#L1943-L1956)

```diff
-         snapshot: re,
-         saveShowcase: async ee => {
-           const je = await Qe.saveShowcase(ee);
-           oe((ee => ({
-             ...ee,
-             showcase: je
-           })))
-         },
-         claims: {
-           claim: Ke,
-           claimAll: () => {
-             var ee;
-             return Ke(null !== (ee = null === re || void 0 === re ? void 0 : re.claimable) && void 0 !== ee ? ee : [])
-           }
+         type: St(tt),
+         progressBar: tp(tt),
+         timedClick: hp(tt),
+         gravityBar: Lp(tt),
+         precisionBar: Rp(tt),
+         rhythmClick: bp(tt)
+       }
+     }
+     const Gp = ["playerGone", "rateLimited"];
+ 
+     function ep(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return Gp[tt.index(2)]
+       }(tt)
+     }
+ 
+ ... (80 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/348.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/348.js#L4-L6)

```diff
-   45475: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       BloxdInformation: () => Ae
+   45595: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       c: () => At
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L8-L16` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/348.js#L9) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/348.js#L8-L16)

```diff
-     var le = je(1412),
-       Me = je(69),
-       ae = je(117),
-       Re = je(1768),
-       ne = je(799),
-       Ye = je(1676),
-       re = je(1515);
-     const oe = (0, Me.lazy)((() => Promise.all([je.e(151), je.e(756)]).then((() => je(8552))))),
-       Ke = (0, Me.lazy)((() => je.e(154).then((() => je(8566)))));
+     let Lt = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L19-L80` → after: `L12-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L12-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/348.js#L12-L99) · [Before (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/348.js#L19-L80)

```diff
-       return (0, re.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, re.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, re.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, re.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, re.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, re.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (46 more removed lines; see GitHub link above)
+       Lt = performance.now()
+     }
+ 
+     function At(tt, pt) {
+       return pt - Lt <= tt
+     }
+   },
+   45560: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     const Lt = {
+       stop: () => Lt,
+       fade: () => Lt,
+       rate: () => Lt,
+       getVolume: () => 0,
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L84-L151` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/348.js#L103-L123) · [Before (L84-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/348.js#L84-L151)

```diff
-       const {
-         t: ee
-       } = (0, le.F)(), [Qe, je] = (0, Me.useState)("partnersAndCredits"), Ae = {
-         partnersAndCredits: {
-           title: ae.featureFlags.usePartnerLinks ? ee("homePage:partnersAndCredits") : ee("homePage:credits"),
-           content: (0, re.jsxs)(re.Fragment, {
-             children: [(0, re.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: ae.featureFlags.usePartnerLinks ? ee("homePage:partnersAndCredits") : ee("homePage:credits")
-             }), ae.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: ee("homePage:bloxdIngameRules"),
-           content: (0, re.jsxs)(re.Fragment, {
-             children: [(0, re.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       var tt;
+       null === (tt = Lt) || void 0 === tt || tt()
+     }
+   },
+   45568: (tt, pt, ht) => {
+     function Lt(tt, pt) {
+       if (!Object.prototype.hasOwnProperty.call(tt, pt)) throw new TypeError("attempted to use private field on non-instance");
+       return tt
+     }
+     ht.d(pt, {
+       d: () => Lt
+     })
+   },
+   45576: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/349.js#L4)

```diff
-   45487: (ee, Qe, je) => {
+   45718: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/349.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/349.js#L6-L7)

```diff
-       blankPhotoCode: () => Ye,
-       reportBlankPhoto: () => re
+       AchievementsMenuBody: () => Mt,
+       AchievementsTabLabel: () => ot,
+       AchievementsTabShown: () => Bt,
+       default: () => Qt
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L9-L19` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/349.js#L11-L29) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/349.js#L9-L19)

```diff
-     var le = je(2174),
-       Me = je(1532),
-       ae = je(117),
-       Re = je(931),
-       ne = je(5969);
- 
-     function Ye(ee, Qe, je, le, Me) {
-       return `${ee}-${Qe}-${null===je?"noloss":je>=le?"loss_photo":`loss_${(0,ne.i)(le-je)}`}-${Me}`
-     }
- 
-     function re(ee, Qe, je, ne) {
+     ht(40208);
+     var Lt = ht(64),
+       Rt = ht(424),
+       At = ht(22),
+       bt = ht(1418),
+       Ut = ht(1797),
+       Gt = ht(45720),
+       et = ht(45745),
+       kt = ht(45747),
+       mt = ht(45765),
+       Tt = ht(45820),
+       Ot = ht(45772),
+       rt = ht(45824),
+       ft = ht(40250),
+       Kt = ht(45833),
+       it = ht(1504);
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L21-L24` → after: `L31-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L31-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/349.js#L31-L196) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/349.js#L21-L24)

```diff
-       const Ke = (0, ae.getOperatingSystem)(),
-         ie = "ios" === Ke ? `ios_${(0,Re.e)()}` : Ke,
-         Ae = Ye(null !== (re = null === (oe = (0, Me.ab)().gameRender()) || void 0 === oe ? void 0 : oe.renderer) && void 0 !== re ? re : "unknown", ie, ne, je, Qe);
-       (0, le.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ee} times on ${(0,ae.getBrowserName)()}, then ${Qe}`), Ae)
+       const {
+         t: ht,
+         selectedLanguage: Lt
+       } = (0, bt.A)(), {
+         claimable: Rt
+       } = (0, et.h)(), Ut = (0, et.i)(), {
+         openEverythingMenuName: Gt
+       } = (0, At.l)(["openEverythingMenuName"]), kt = (0, ft.d)(Ut || null === Gt ? null : rt.f), mt = (0, rt.h)("loaded" === kt.status ? kt.response : null, null), Tt = Ut ? Rt.length : null !== (tt = null === (pt = mt.snapshot) || void 0 === pt ? void 0 : pt.claimable.length) & … [truncated]
+       return (0, it.jsxs)(it.Fragment, {
+         children: [ht("achievements:tab"), Tt > 0 && (0, it.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+           "aria-label": ht("achievements:toClaim", {
+             count: Tt.toLocaleString(Ot)
+           }),
+           children: Tt > qt ? `${qt.toLocaleString(Ot)}+` : Tt.toLocaleString(Ot)
+ ... (150 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   45513: (ee, Qe, je) => {
+   45726: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L13` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L7-L8) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L8-L13)

```diff
-       f: () => Ne,
-       j: () => Pe,
-       m: () => ie,
-       n: () => fe,
-       p: () => we,
-       s: () => Ae
+       g: () => bt,
+       i: () => Rt
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L15-L34` → after: `L10-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L10-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L10-L73) · [Before (L15-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L15-L34)

```diff
-     var le = je(40916),
-       Me = je(41046),
-       ae = je(40951),
-       Re = je(45518),
-       ne = je(44643),
-       Ye = je(44432),
-       re = je(44467),
-       oe = je(44441),
-       Ke = je(40959);
-     const ie = Object.freeze(new le.f(0, 0, 0, 0)),
-       Ae = Object.freeze(le.q.Zero()),
-       we = Object.freeze(le.o.Zero()),
-       fe = Object.freeze(Ye.c.Zero()),
-       Ne = Object.freeze(Me.d.Black()),
-       Pe = Object.freeze(new Me.h(0, 0, 0, 0)),
-       me = {
- ... (4 more removed lines; see GitHub link above)
+     var Lt = ht(40255);
+ 
+     function Rt(tt) {
+       const pt = new Map;
+       for (const Lt of tt) {
+         var ht;
+         if (Lt) pt.set(Lt.currency, (null !== (ht = pt.get(Lt.currency)) && void 0 !== ht ? ht : 0) + Lt.amount)
+       }
+       return [...pt].map((tt => {
+         let [pt, ht] = tt;
+         return {
+           currency: pt,
+           amount: ht
+         }
+       }))
+     }
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L36-L66` → after: `L75-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L75-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L75-L122) · [Before (L36-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L36-L66)

```diff
-       static _PrepareAnimation(ee, Qe, je, ae, Re, ne, re, oe) {
-         let Ke;
-         if (!isNaN(parseFloat(Re)) && isFinite(Re) ? Ke = pe.ANIMATIONTYPE_FLOAT : Re instanceof le.f ? Ke = pe.ANIMATIONTYPE_QUATERNION : Re instanceof le.q ? Ke = pe.ANIMATIONTYPE_VECTOR3 : Re instanceof le.o ? Ke = pe.ANIMATIONTYPE_VECTOR2 : Re instanceof Me.d ? Ke = pe.ANIMAT … [truncated]
-         const ie = new pe(ee, Qe, je, Ke, re),
-           Ae = [{
-             frame: 0,
-             value: Re
-           }, {
-             frame: ae,
-             value: ne
-           }];
-         return ie.setKeys(Ae), void 0 !== oe && ie.setEasingFunction(oe), ie
-       }
-       get runtimeAnimations() {
-         return this._runtimeAnimations
-       }
- ... (15 more removed lines; see GitHub link above)
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ut.c)(pt, "all");
+         this.record = tt, this.qm = pt, this.isScopeUnlockable = ht, this.releaseNow = Lt
+       }
+       get release() {
+         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
+       }
+       isUnlocked(tt) {
+         return Object.hasOwn(this.record.unlocks, tt)
+       }
+       isClaimed(tt) {
+         return Object.hasOwn(this.record.claims, tt)
+       }
+       isClaimable(tt) {
+         return this.isUnlocked(tt) && !this.isClaimed(tt) && null !== this.qm.getDefinition(tt) && this.release.isKeyShown(tt)
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L70-L71` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L126-L132) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L70-L71)

```diff
-       addEvent(ee) {
-         this._events.push(ee), this._events.sort(((ee, Qe) => ee.frame - Qe.frame))
+       getAchievementXp() {
+         let tt = 0;
+         for (const pt in this.record.claims) {
+           const ht = this.qm.getDefinition(pt);
+           ht && this.isUnlocked(pt) && (tt += (0, Rt.ab)(ht))
+         }
+         return tt
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L73-L74` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L134-L136) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L73-L74)

```diff
-       removeEvents(ee) {
-         for (let Qe = 0; Qe < this._events.length; Qe++) this._events[Qe].frame === ee && (this._events.splice(Qe, 1), Qe--)
+       getPlayXp() {
+         var tt;
+         return Math.floor(null !== (tt = this.record.counters[Lt.e]) && void 0 !== tt ? tt : 0) * Gt.d
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L76-L77` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L138-L139) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L76-L77)

```diff
-       getEvents() {
-         return this._events
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L79-L80` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L141-L142) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L79-L80)

```diff
-       createRange(ee, Qe, je) {
-         this._ranges[ee] || (this._ranges[ee] = new Re.e(ee, Qe, je))
+       getLevel() {
+         return (0, et.g)(this.getXp())
```

#### 9. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L82-L92` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L144-L146) · [Before (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L82-L92)

```diff
-       deleteRange(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const je = this._ranges[ee];
-         if (je) {
-           if (Qe) {
-             const ee = je.from,
-               Qe = je.to;
-             for (let je = this._keys.length - 1; je >= 0; je--) this._keys[je].frame >= ee && this._keys[je].frame <= Qe && this._keys.splice(je, 1)
-           }
-           this._ranges[ee] = null
-         }
+       isSetMastered(tt) {
+         const pt = (0, Rt.cb)(tt);
+         return (0, Rt.cb)(tt, Number.POSITIVE_INFINITY).length > 0 && pt.length > 0 && pt.every((pt => this.isUnlocked((0, Lt.i)(tt.scope, pt))))
```

#### 10. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L94-L95` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L148-L150) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L94-L95)

```diff
-       getRange(ee) {
-         return this._ranges[ee]
+       applyIncrement(tt, pt, ht, Lt) {
+         const Rt = this.addToSum(tt, pt, ht);
+         return Rt ? this.unlockReachedTargets(Rt, pt, Lt) : []
```

#### 11. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L97-L98` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L152-L154) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L97-L98)

```diff
-       getKeys() {
-         return this._keys
+       unlockCounterTargets(tt, pt, ht) {
+         const Lt = this.getStoredCounterSet(tt, pt, "sum");
+         return Lt ? this.unlockReachedTargets(Lt, pt, ht) : []
```

#### 12. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L100-L103` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L156-L157) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L100-L103)

```diff
-       getHighestFrame() {
-         let ee = 0;
-         for (let Qe = 0, je = this._keys.length; Qe < je; Qe++) ee < this._keys[Qe].frame && (ee = this._keys[Qe].frame);
-         return ee
+       applyMax(tt, pt, ht, Lt) {
+         return this.raiseCounter(this.getStoredCounterSet(tt, pt, "max"), tt, pt, ht, Lt)
```

#### 13. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L105-L106` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L159-L161) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L105-L106)

```diff
-       getEasingFunction() {
-         return this._easingFunction
+       seedCounter(tt, pt, ht, Lt) {
+         var Rt;
+         return this.raiseCounter(null !== (Rt = this.getStoredCounterSet(tt, pt, "sum")) && void 0 !== Rt ? Rt : this.getStoredCounterSet(tt, pt, "max"), tt, pt, ht, Lt)
```

#### 14. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L108-L109` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L163-L167) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L108-L109)

```diff
-       setEasingFunction(ee) {
-         this._easingFunction = ee
+       raiseCounter(tt, pt, ht, Rt, At) {
+         var bt;
+         if (!tt || !(Number.isSafeInteger(Rt) && Rt >= 0)) return console.warn(`Ignored achievement counter ${pt}/${ht} raised to ${Rt}`), [];
+         const Ut = (0, Lt.i)(pt, ht);
+         return Rt <= (null !== (bt = this.record.counters[Ut]) && void 0 !== bt ? bt : 0) ? [] : (this.record.counters[Ut] = Rt, this.unlockReachedTargets(tt, ht, At))
```

#### 15. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L111-L112` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L169-L170) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L111-L112)

```diff
-       floatInterpolateFunction(ee, Qe, je) {
-         return (0, ae.Lerp)(ee, Qe, je)
+       unlock(tt, pt, ht) {
+         return this.unlockWithoutMeta(tt, pt, ht) ? [(0, Lt.i)(tt, pt), ...this.evaluateDerivedUnlocks(ht)] : []
```

#### 16. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L114-L115` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L172-L175) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L114-L115)

```diff
-       floatInterpolateFunctionWithTangents(ee, Qe, je, le, Me) {
-         return (0, ae.Hermite)(ee, Qe, je, le, Me)
+       unlockWithoutMeta(tt, pt, ht) {
+         const At = (0, Lt.i)(tt, pt),
+           bt = this.qm.getDefinition(At);
+         return !bt || bt.progress || (0, Rt.gb)(bt, 1e3 * ht) ? (console.warn(`Ignored direct unlock of achievement ${At}`), !1) : !(this.isUnlocked(At) || !this.isScopeUnlockable(tt)) && (this.record.unlocks[At] = ht, !0)
```

#### 17. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L117-L118` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L177-L181) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L117-L118)

```diff
-       quaternionInterpolateFunction(ee, Qe, je) {
-         return le.f.Slerp(ee, Qe, je)
+       takeUnannouncedOutOfGame() {
+         const {
+           announcedOutOfGame: tt
+         } = this.record, pt = mt.h.filter((pt => this.isUnlocked(pt) && !tt.includes(pt)));
+         return this.record.announcedOutOfGame = (0, bt.j)([...tt, ...pt]), pt
```

#### 18. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L120-L121` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L183-L185) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L120-L121)

```diff
-       quaternionInterpolateFunctionWithTangents(ee, Qe, je, Me, ae) {
-         return le.f.Hermite(ee, Qe, je, Me, ae).normalize()
+       markModePlayed(tt, pt) {
+         const ht = this.qm.getModeKey(tt);
+         return !this.record.modesPlayed.includes(ht) && this.record.modesPlayed.length < bt.b && this.record.modesPlayed.push(ht), this.evaluateDerivedUnlocks(pt)
```

#### 19. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L123-L127` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L187-L196) · [Before (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L123-L127)

```diff
-       vector3InterpolateFunction(ee, Qe, je) {
-         return le.q.Lerp(ee, Qe, je)
-       }
-       vector3InterpolateFunctionWithTangents(ee, Qe, je, Me, ae) {
-         return le.q.Hermite(ee, Qe, je, Me, ae)
+       evaluateDerivedUnlocks(tt) {
+         const pt = this.release.shown.globalSet,
+           ht = [];
+         let Lt;
+         do {
+           Lt = ht.length;
+           const At = this.getDerivedCounters();
+           for (const Lt of Rt.z) Object.hasOwn(pt.counters, Lt) && ht.push(...this.unlockTargetsAt(pt, Lt, At[Lt], tt))
+         } while (ht.length > Lt);
+         return ht
```

#### 20. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L129-L130` → after: `L198-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L198-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L198-L263) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L129-L130)

```diff
-       vector2InterpolateFunction(ee, Qe, je) {
-         return le.o.Lerp(ee, Qe, je)
+       getUnlockSteps(tt) {
+         return tt.map((tt => {
+           const pt = this.qm.getDefinition(tt);
+           return {
+             key: tt,
+             unlockedAt: this.record.unlocks[tt],
+             xp: pt ? (0, Rt.ab)(pt) : 0
+           }
+         }))
+       }
+       claimWithoutMeta(tt, pt) {
+         const ht = (0, Lt.k)(tt);
+         return !!(ht && this.isClaimable(tt) && this.isScopeUnlockable(ht.scope)) && (this.record.claims[tt] = pt, !0)
+       }
+       getClaimSteps(tt) {
+         const pt = tt.map((tt => {
+ ... (50 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L132-L133` → after: `L265-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L265-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L265-L308) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L132-L133)

```diff
-       vector2InterpolateFunctionWithTangents(ee, Qe, je, Me, ae) {
-         return le.o.Hermite(ee, Qe, je, Me, ae)
+     }
+     const Ot = (0, Lt.i)(Rt.db, "modes_played");
+ 
+     function rt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.g;
+       const ht = {
+           ...(0, bt.f)(),
+           unlocks: {
+             ...tt.unlocks
+           },
+           claims: {
+             ...tt.claims
+           },
+           counters: {
+             ...tt.counters
+           }
+ ... (28 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L135-L136` → after: `L310-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L310-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L310-L341) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L135-L136)

```diff
-       sizeInterpolateFunction(ee, Qe, je) {
-         return Ye.c.Lerp(ee, Qe, je)
+     }
+   },
+   45720: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       AchievementClientState: () => it,
+       achievementClientState: () => It
+     });
+     var Lt = ht(131),
+       Rt = ht(26),
+       At = ht(40227),
+       bt = ht(40956),
+       Ut = ht(40247),
+       Gt = ht(4129),
+       et = ht(45743),
+       kt = ht(45738),
+       mt = ht(45726),
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L138-L139` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L343-L344) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L138-L139)

```diff
-       color3InterpolateFunction(ee, Qe, je) {
-         return Me.d.Lerp(ee, Qe, je)
+       emit(tt) {
+         0 === this.listeners.size ? this.held.push(tt) : this.tell(tt)
```

#### 24. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L141-L142` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L346-L347) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L141-L142)

```diff
-       color3InterpolateFunctionWithTangents(ee, Qe, je, le, ae) {
-         return Me.d.Hermite(ee, Qe, je, le, ae)
+       dropHeld() {
+         this.held = []
```

#### 25. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L144-L145` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L349-L350) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L144-L145)

```diff
-       color4InterpolateFunction(ee, Qe, je) {
-         return Me.h.Lerp(ee, Qe, je)
+       tell(tt) {
+         for (const pt of this.listeners) pt(tt)
```

#### 26. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L147-L148` → after: `L352-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L352-L356) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L147-L148)

```diff
-       color4InterpolateFunctionWithTangents(ee, Qe, je, le, ae) {
-         return Me.h.Hermite(ee, Qe, je, le, ae)
+     }
+     class it {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.g;
+         this.sender = tt, this.qm = pt, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Kt, this.backfills = new Kt, this.claimed = new Kt, this.announced = new Set, this.snapshot = this.buildSnapshot(qt())
```

#### 27. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L150-L151` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L358-L359) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L150-L151)

```diff
-       _getKeyValue(ee) {
-         return "function" === typeof ee ? ee() : ee
+       getSnapshot() {
+         return this.snapshot
```

#### 28. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L153-L154` → after: `L361-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L361-L364) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L153-L154)

```diff
-       evaluate(ee) {
-         return me.key = 0, this._interpolate(ee, me)
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
+         }
```

#### 29. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L156-L168` → after: `L366-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L366-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L366-L401) · [Before (L156-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L156-L168)

```diff
-       _interpolate(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (Qe.ge === pe.ANIMATIONLOOPMODE_CONSTANT && Qe.repeatCount > 0) return Qe.highLimitValue.clone ? Qe.highLimitValue.clone() : Qe.highLimitValue;
-         const le = this._keys;
-         let Me;
-         if (this._coreAnimation) Me = this._coreAnimation._key;
-         else {
-           const ae = le.length;
-           for (Me = Qe.key; Me >= 0 && ee < le[Me].frame;) --Me;
-           for (; Me + 1 <= ae - 1 && ee >= le[Me + 1].frame;) ++Me;
-           if (Qe.key = Me, Me < 0) return je ? void 0 : this._getKeyValue(le[0].value);
-           if (Me + 1 > ae - 1) return je ? void 0 : this._getKeyValue(le[ae - 1].value);
-           this._key = Me
+       onUnlock(tt) {
+         return this.unlocks.subscribe(tt)
+       }
+       onBackfill(tt) {
+         return this.backfills.subscribe(tt)
+       }
+       onClaimed(tt) {
+         return this.claimed.subscribe(tt)
+       }
+       setRequestSender(tt) {
+         const pt = this.sender;
+         return this.sender = tt, pt
+       }
+       applyServerMessage(tt) {
+         const pt = (0, bt.f)(tt);
+         pt && this.apply(pt)
+ ... (20 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L170-L268` → after: `L403-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L403-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L403-L427) · [Before (L170-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L170-L268)

```diff
-         const ae = le[Me],
-           Re = le[Me + 1];
-         if (je && (ee === ae.frame || ee === Re.frame)) return;
-         const ne = this._getKeyValue(ae.value),
-           Ye = this._getKeyValue(Re.value);
-         if (1 === ae.interpolation) return Re.frame > ee ? ne : Ye;
-         const re = void 0 !== ae.outTangent && void 0 !== Re.inTangent,
-           oe = Re.frame - ae.frame;
-         let Ke = (ee - ae.frame) / oe;
-         const me = ae.easingFunction || this.getEasingFunction();
-         switch (me && (Ke = me.ease(Ke)), this.dataType) {
-           case pe.ANIMATIONTYPE_FLOAT: {
-             const ee = re ? this.floatInterpolateFunctionWithTangents(ne, ae.outTangent * oe, Ye, Re.inTangent * oe, Ke) : this.floatInterpolateFunction(ne, Ye, Ke);
-             switch (Qe.ge) {
-               case pe.ANIMATIONLOOPMODE_CYCLE:
-               case pe.ANIMATIONLOOPMODE_CONSTANT:
- ... (83 more removed lines; see GitHub link above)
+         return ht
+       }
+       claimAll(tt) {
+         const pt = this.snapshot.claimable.filter((pt => {
+           var ht;
+           return null === tt || (null === (ht = (0, Gt.k)(pt)) || void 0 === ht ? void 0 : ht.scope) === tt
+         }));
+         return pt.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: tt
+         }, this.withClaimed(pt))
+       }
+       sendShown(tt, pt) {
+         const ht = this.snapshot;
+         return this.snapshot = pt, this.notify(), !!this.sender.send(tt) || (this.snapshot === pt && (this.snapshot = ht, this.notify()), !1)
+       }
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L270-L279` → after: `L429-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L429-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L429-L447) · [Before (L270-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L270-L279)

```diff
-           case pe.ANIMATIONTYPE_MATRIX:
-             switch (Qe.ge) {
-               case pe.ANIMATIONLOOPMODE_CYCLE:
-               case pe.ANIMATIONLOOPMODE_CONSTANT:
-               case pe.ANIMATIONLOOPMODE_YOYO:
-                 return pe.AllowMatricesInterpolation ? this.matrixInterpolateFunction(ne, Ye, Ke, Qe.workValue) : ne;
-               case pe.ANIMATIONLOOPMODE_RELATIVE:
-               case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
-                 return ne
-             }
+           case "progress":
+             return this.snapshot = this.buildSnapshot({
+               ...this.snapshot,
+               hasRecord: !0,
+               counters: {
+                 ...this.snapshot.counters,
+                 ...tt.achCounters
+               }
+             }), void this.notify();
+           case "seeded":
+             for (const pt of tt.achKeys) this.announced.add(pt);
+             return void this.backfills.emit({
+               scope: tt.achScope,
+               keys: tt.achKeys
+             });
+           case "levelUp":
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L281-L294` → after: `L449-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L449-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L449-L460) · [Before (L281-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L281-L294)

```diff
-         return 0
-       }
-       matrixInterpolateFunction(ee, Qe, je, Me) {
-         return pe.AllowMatrixDecomposeForInterpolation ? Me ? (le.b.DecomposeLerpToRef(ee, Qe, je, Me), Me) : le.b.DecomposeLerp(ee, Qe, je) : Me ? (le.b.LerpToRef(ee, Qe, je, Me), Me) : le.b.Lerp(ee, Qe, je)
-       }
-       clone() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Qe = new pe(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.ge);
-         if (Qe.enableBlending = this.enableBlending, Qe.blendingSpeed = this.blendingSpeed, this._keys && Qe.setKeys(this._keys, !1, ee), this._ranges) {
-           Qe._ranges = {};
-           for (const ee in this._ranges) {
-             const je = this._ranges[ee];
-             je && (Qe._ranges[ee] = je.clone())
-           }
+       }
+       applyShown(tt) {
+         const pt = !tt;
+         if (pt !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
+           if (this.announced.clear(), pt)
+             for (const tt of [this.unlocks, this.backfills, this.claimed]) tt.dropHeld();
+           this.snapshot = this.buildSnapshot({
+             ...qt(),
+             ...pt ? {
+               hidden: !0
+             } : {}
+           }), this.notify()
```

#### 33. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L298-L311` → after: `L463-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L463-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L463-L486) · [Before (L298-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L298-L311)

```diff
-       setKeys(ee) {
-         let Qe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ee;
-         else if (this._keys = ee.slice(0), Qe)
-           for (let je = 0; je < this._keys.length; je++) {
-             const ee = this._keys[je];
-             this._keys[je] = {
-               frame: ee.frame,
-               value: ee.value.clone ? ee.value.clone() : ee.value,
-               inTangent: ee.inTangent && ee.inTangent.clone ? ee.inTangent.clone() : ee.inTangent,
-               outTangent: ee.outTangent && ee.outTangent.clone ? ee.outTangent.clone() : ee.outTangent,
-               interpolation: ee.interpolation,
-               lockedTangent: ee.lockedTangent,
-               easingFunction: ee.easingFunction
+       applySnapshot(tt) {
+         var pt;
+         const ht = tt.achCreatorSet;
+         for (const Lt of this.announced) Object.hasOwn(tt.achUnlocks, Lt) || this.announced.delete(Lt);
+         this.snapshot = this.buildSnapshot({
+           hasRecord: !0,
+           releasedScopes: null !== (pt = tt.achReleasedScopes) && void 0 !== pt ? pt : [],
+           scopes: tt.achScopes,
+           rewardScopes: tt.achRewardScopes,
+           unlocks: ot(tt.achUnlocks),
+           claims: ot(tt.achClaims),
+           counters: ot(tt.achCounters),
+           companions: ot(tt.achCompanions),
+           showcase: tt.achShowcase,
+           creatorGames: tt.achCreatorGames.map((tt => {
+             let {
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L314-L318` → after: `L511-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L511-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L511-L518) · [Before (L314-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L314-L318)

```diff
-       }
-       createKeyForFrame(ee) {
-         me.key = 0;
-         const Qe = this._interpolate(ee, me, !0);
-         if (!Qe) return this._keys[me.key].frame === ee ? me.key : me.key + 1;
+         }), this.notify()
+       }
+       applyUnlock(tt) {
+         const {
+           achKey: pt
+         } = tt;
+         if (this.announced.has(pt)) return;
+         this.announced.add(pt);
```

#### 35. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L320-L354` → after: `L520-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L520-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L520-L576) · [Before (L320-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L320-L354)

```diff
-           frame: ee,
-           value: Qe.clone ? Qe.clone() : Qe
-         };
-         return this._keys.splice(me.key + 1, 0, je), me.key + 1
-       }
-       serialize() {
-         const ee = {};
-         ee.name = this.name, ee.property = this.targetProperty, ee.framePerSecond = this.framePerSecond, ee.dataType = this.dataType, ee.loopBehavior = this.ge, ee.enableBlending = this.enableBlending, ee.blendingSpeed = this.blendingSpeed;
-         const Qe = this.dataType;
-         ee.keys = [];
-         const je = this.getKeys();
-         for (let le = 0; le < je.length; le++) {
-           const Me = je[le],
-             ae = {};
-           switch (ae.frame = Me.frame, Qe) {
-             case pe.ANIMATIONTYPE_FLOAT:
- ... (19 more removed lines; see GitHub link above)
+             ...this.snapshot.unlocks,
+             [pt]: tt.achUnlockedAt
+           },
+           Lt = (0, et.e)(this.qm, pt, this.snapshot.showcase),
+           Rt = this.withCreatorGameFirst(pt, tt.achUnlockedAt),
+           At = tt.achWith,
+           bt = null === At ? this.snapshot.companions : {
+             ...this.snapshot.companions,
+             [pt]: At
+           };
+         this.snapshot = this.buildSnapshot({
+           ...this.snapshot,
+           hasRecord: !0,
+           unlocks: ht,
+           showcase: Lt,
+           creatorGames: Rt,
+ ... (41 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L356-L358` → after: `L578-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L578-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L578-L592) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L356-L358)

```diff
-       static _UniversalLerp(ee, Qe, je) {
-         const le = ee.constructor;
-         return le.Lerp ? le.Lerp(ee, Qe, je) : le.Slerp ? le.Slerp(ee, Qe, je) : ee.toFixed ? ee * (1 - je) + je * Qe : Qe
+     }
+ 
+     function qt() {
+       return {
+         hasRecord: !1,
+         releasedScopes: kt.e.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, Lt.g)(),
+         claims: (0, Lt.g)(),
+         counters: (0, Lt.g)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Lt.g)()
```

#### 37. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L362-L440` → after: `L596-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L596-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L596-L613) · [Before (L362-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L362-L440)

```diff
-     function ce(ee, Qe, je) {
-       let Me;
-       Me = "object" === typeof Qe ? Qe : {
-         referenceFrame: Qe ?? 0,
-         range: je,
-         cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
-       };
-       let ae = ee;
-       Me.cloneOriginalAnimation && (ae = ee.clone(), ae.name = Me.clonedAnimationName || ae.name);
-       const Re = ae.getKeys();
-       if (!Re.length) return ae;
-       const ne = Me.referenceFrame && Me.referenceFrame >= 0 ? Me.referenceFrame : 0;
-       let Ye = 0;
-       const re = Re[0];
-       let oe = Re.length - 1;
- ... (63 more removed lines; see GitHub link above)
+     function ot(tt) {
+       const pt = (0, Lt.g)();
+       for (const ht in tt) pt[ht] = tt[ht];
+       return pt
+     }
+     const It = new it(new class {
+       constructor() {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, ft.b.subscribe("connectedGameChanged", (() => {
+           (0, rt.d)().websocketUrl !== this.queuedFor && this.dropQueued()
+         }))
+       }
+       send(tt) {
+         if (null === (0, rt.d)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, rt.d)().websocketUrl), this.queued.push(tt);
+         try {
+           this.flush()
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L443-L444` → after: `L617-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L617-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L617-L647) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L443-L444)

```diff
-       return Pe && ae.setKeys(Pe, !0), ae
-     }
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       }
+       flush() {
+         const tt = Date.now();
+         for (; this.sentAtMs.length > 0 && tt - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
+           const pt = this.queued.shift();
+           Ot.gameBridge.send("achievementRequest", pt), this.sentAtMs.push(tt)
+         }
+         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
+           this.timer = null;
+           try {
+             this.flush()
+           } catch (tt) {
+             this.dropQueued(), console.warn("Dropped achievement requests", tt)
+ ... (15 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L446-L448` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L649-L650) · [Before (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L446-L448)

```diff
-     function ve(ee, Qe, je, le) {
-       const Me = new pe(ee + "Animation", ee, je, Qe, pe.ANIMATIONLOOPMODE_CONSTANT);
-       return Me.setEasingFunction(le), Me
+     function Ut(tt) {
+       return (0, Rt.g)() || Lt.i.includes(tt)
```

#### 40. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L451-L453` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L653-L655) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L451-L453)

```diff
-     function Se(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
-       const Ke = pe._PrepareAnimation(ee, je, le, Me, ae, Re, ne, Ye);
-       return Ke ? (Qe.yE && (oe = Qe.yE()), oe ? oe.beginDirectAnimation(Qe, [Ke], 0, Me, Ke.ge !== pe.ANIMATIONLOOPMODE_CONSTANT, 1, re) : null) : null
+     function Gt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, Rt.g)() || (0, Lt.f)(tt, pt, ht)
```

#### 41. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L456-L459` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L658-L659) · [Before (L456-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L456-L459)

```diff
-     function he(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
-       const Ke = pe._PrepareAnimation(ee, le, Me, ae, Re, ne, Ye, re);
-       if (!Ke) return null;
-       return Qe.yE().beginDirectHierarchyAnimation(Qe, je, [Ke], 0, ae, 1 === Ke.ge, 1, oe)
+     function et(tt, pt) {
+       return pt === bt.db || (0, At.j)(pt) || ("all" === tt || tt.includes(pt)) && Ut(pt)
```

#### 42. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L462-L464` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L682-L683) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L462-L464)

```diff
-     function Ge(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
-       const oe = pe._PrepareAnimation(ee, je, le, Me, ae, Re, ne, Ye);
-       return oe ? (Qe.animations.push(oe), Qe.yE().beginAnimation(Qe, 0, Me, 1 === oe.ge, 1, re)) : null
+     function Gt(tt) {
+       return (0, Ut.cb)(tt, Number.POSITIVE_INFINITY)
```

#### 43. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L467-L480` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L686-L687) · [Before (L467-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L467-L480)

```diff
-     function Fe(ee, Qe, je, le, Me, ae, Re) {
-       let ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-         Ye = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-         re = arguments.length > 9 ? arguments[9] : void 0;
-       if (Re <= 0) return je[ee] = Qe, ne && ne(), null;
-       const oe = Me * (Re / 1e3);
-       ae.setKeys(re ?? [{
-         frame: 0,
-         value: je[ee].clone ? je[ee].clone() : je[ee]
-       }, {
-         frame: oe,
-         value: Qe
-       }]), je.animations || (je.animations = []), je.animations.push(ae);
-       return le.beginAnimation(je, 0, oe, !1, 1, ne ?? void 0, void 0, Ye)
+     function et(tt) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gt(tt)).reduce(((pt, ht) => pt + (0, Ut.ab)(tt.achievements[ht])), 0)
```

#### 44. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L483-L484` → after: `L690-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L690-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L690-L694) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L483-L484)

```diff
-     function ge(ee, Qe) {
-       oe.c.AppendSerializedAnimations(ee, Qe)
+     function kt(tt, pt, ht) {
+       return Gt(tt).filter((Lt => {
+         const Rt = tt.achievements[Lt].progress;
+         return (null === Rt || void 0 === Rt ? void 0 : Rt.counter) === pt && Rt.target > ht
+       }))
```

#### 45. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L488-L524` → after: `L698-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L698-L703) · [Before (L488-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L488-L524)

```diff
-       const Qe = new pe(ee.name, ee.property, ee.framePerSecond, ee.dataType, ee.loopBehavior),
-         je = ee.dataType,
-         ae = [];
-       let Re, ne;
-       for (ee.enableBlending && (Qe.enableBlending = ee.enableBlending), ee.blendingSpeed && (Qe.blendingSpeed = ee.blendingSpeed), ne = 0; ne < ee.keys.length; ne++) {
-         const Qe = ee.keys[ne];
-         let Ye, re, oe;
-         switch (je) {
-           case pe.ANIMATIONTYPE_FLOAT:
-             Re = Qe.values[0], Qe.values.length >= 2 && (Ye = Qe.values[1]), Qe.values.length >= 3 && (re = Qe.values[2]), Qe.values.length >= 4 && (oe = Qe.values[3]);
-             break;
-           case pe.ANIMATIONTYPE_QUATERNION:
-             if (Re = le.f.FromArray(Qe.values), Qe.values.length >= 8) {
-               const ee = le.f.FromArray(Qe.values.slice(4, 8));
-               ee.equals(le.f.Zero()) || (Ye = ee)
-             }
- ... (21 more removed lines; see GitHub link above)
+       const pt = pt => (0, Rt.h)(tt.scope, pt),
+         ht = pt => (0, Rt.h)(tt.scope, pt, "counter");
+       return Object.keys(tt.achievements).every(pt) && Object.keys(tt.counters).every(ht) ? tt : {
+         ...tt,
+         achievements: (0, Lt.j)(tt.achievements, pt),
+         counters: (0, Lt.j)(tt.counters, ht)
```

#### 46. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L530-L571` → after: `L706-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L706-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L706-L753) · [Before (L530-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L530-L571)

```diff
-     async function Be(ee, Qe) {
-       return await new Promise(((je, le) => {
-         const Me = new re.b;
-         Me.addEventListener("readystatechange", (() => {
-           if (4 == Me.readyState)
-             if (200 == Me.status) {
-               let Qe = JSON.parse(Me.responseText);
-               if (Qe.animations && (Qe = Qe.animations), Qe.length) {
-                 const ee = [];
-                 for (const je of Qe) ee.push(te(je));
-                 je(ee)
-               } else {
-                 const le = te(Qe);
-                 ee && (le.name = ee), je(le)
-               }
-             } else le("Unable to load the animation")
- ... (26 more removed lines; see GitHub link above)
+     class Tt {
+       constructor(tt, pt) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = tt => (0, At.j)(tt) || null !== this.shown.getAchievementSet(tt), this.isKeyShown = tt => {
+           var pt;
+           const ht = null === (pt = (0, At.k)(tt)) || void 0 === pt ? void 0 : pt.scope;
+           return void 0 !== ht && ((0, At.j)(ht) || null !== this.shown.getDefinition(tt))
+         }, this.isCounterShown = tt => {
+           const pt = (0, At.k)(tt);
+           if (!pt) return !1;
+           if ((0, At.j)(pt.scope)) return !0;
+           const ht = this.shown.getAchievementSet(pt.scope);
+           return null !== ht && Object.hasOwn(ht.counters, pt.name)
+         };
+         const ht = tt.sets.filter((ht => ht !== tt.globalSet && (0, Rt.i)(pt, ht.scope))).map(mt),
+           Lt = function(tt, pt) {
+             const ht = pt.reduce(((tt, pt) => tt + Gt(pt).length), 0),
+ ... (32 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L573-L575` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L755-L756) · [Before (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L573-L575)

```diff
-     pe._UniqueIdGenerator = 0, pe.AllowMatricesInterpolation = !1, pe.AllowMatrixDecomposeForInterpolation = !0, pe.InheritOriginalValueFromActiveAnimations = !1, pe.SnippetUrl = "https://snippet.babylonjs.com", pe.ANIMATIONTYPE_FLOAT = 0, pe.ANIMATIONTYPE_VECTOR3 = 1, pe.ANIMATI … [truncated]
-     const Le = ze;
-     let Te = !1;
+     const Ot = new WeakMap,
+       rt = 16;
```

#### 48. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L577-L578` → after: `L758-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L758-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L758-L763) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L577-L578)

```diff
-     function Ue() {
-       Te || (Te = !0, pe.Parse = te, pe.ParseFromFileAsync = Be, pe.ParseFromSnippetAsync = ze, pe.CreateFromSnippetAsync = Le, pe.CreateAnimation = ve, pe.CreateAndStartAnimation = Se, pe.CreateAndStartHierarchyAnimation = he, pe.CreateMergeAndStartAnimation = Ge, pe.MakeAnimati … [truncated]
+     function ft(tt, pt) {
+       const ht = "all" === pt ? "*" : [...pt].sort().join(",");
+       let Lt = Ot.get(tt);
+       Lt || (Lt = new Map, Ot.set(tt, Lt));
+       let Rt = Lt.get(ht);
+       return Rt || (Lt.size >= rt && Lt.clear(), Rt = new Tt(tt, pt), Lt.set(ht, Rt)), Rt
```

#### 49. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L581` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L766) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L581)

```diff
-   45518: (ee, Qe, je) => {
+   45743: (tt, pt, ht) => {
```

#### 50. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L585-L591` → after: `L770-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L770-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/350.js#L770-L789) · [Before (L585-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/350.js#L585-L591)

```diff
-     class le {
-       constructor(ee, Qe, je) {
-         this.name = ee, this.from = Qe, this.to = je
-       }
-       clone() {
-         return new le(this.name, this.from, this.to)
-       }
+     var Lt = ht(4129),
+       Rt = ht(4137);
+ 
+     function At(tt, pt) {
+       var ht, At;
+       const bt = (0, Lt.k)(pt),
+         Ut = bt && tt.getAchievementSet(bt.scope),
+         Gt = null === (ht = tt.getDefinition(pt)) || void 0 === ht || null === (At = ht.progress) || void 0 === At ? void 0 : At.counter;
+       return Ut && void 0 !== Gt ? (0, Rt.X)(Ut, Gt).map((tt => (0, Lt.i)(Ut.scope, tt))) : []
+     }
+ 
+     function bt(tt, pt, ht) {
+       const Lt = tt.indexOf(pt);
+       return Lt >= 0 && Lt < tt.indexOf(ht) ? ht : pt
+     }
+ 
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/351.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/351.js#L4-L6)

```diff
-   54910: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       default: () => le
+   45747: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Bp
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L9-L63` → after: `L1860-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1860-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/351.js#L1860-L1958) · [Before (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/351.js#L9-L63)

```diff
-       welcome: je.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: je.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: je.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: je.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: je.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: je.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: je.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: je.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: je.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: je.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: je.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: je.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: je.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: je.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: je.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: je.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+         saveShowcase: Ut.b,
+         claim: bt.e
+       },
+       kt = {
+         achAll: !0
+       };
+ 
+     function mt(tt, pt) {
+       const [ht, bt] = (0, Lt.useState)(null), Ut = (0, Lt.useRef)(tt);
+       (0, Lt.useEffect)((() => {
+         Ut.current = tt
+       }), [tt]);
+       const et = (0, Lt.useMemo)((() => {
+         var pt;
+         if (null === tt || void 0 === tt || !tt.achView || !tt.achAll) return null;
+         const Lt = (null === ht || void 0 === ht ? void 0 : ht.over) === tt ? ht : null,
+ ... (83 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L5` → after: `L4-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/352.js#L4-L152) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/352.js#L4-L5)

```diff
-   55245: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   45842: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       BloxdInformation: () => Ot
+     });
+     var Lt = ht(1418),
+       Rt = ht(64),
+       At = ht(97),
+       bt = ht(1762),
+       Ut = ht(781),
+       Gt = ht(1679),
+       et = ht(1504);
+     const kt = (0, Rt.lazy)((() => Promise.all([ht.e(151), ht.e(760)]).then((() => ht(8911))))),
+       mt = (0, Rt.lazy)((() => ht.e(154).then((() => ht(8925)))));
+ 
+     function Tt() {
+       return (0, et.jsxs)("div", {
+ ... (133 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L5` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/353.js#L4-L25) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/353.js#L4-L5)

```diff
-   55250: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   45856: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       blankPhotoCode: () => Gt,
+       reportBlankPhoto: () => et
+     });
+     var Lt = ht(2215),
+       Rt = ht(1526),
+       At = ht(97),
+       bt = ht(932),
+       Ut = ht(6247);
+ 
+     function Gt(tt, pt, ht, Lt, Rt) {
+       return `${tt}-${pt}-${null===ht?"noloss":ht>=Lt?"loss_photo":`loss_${(0,Ut.g)(Lt-ht)}`}-${Rt}`
+     }
+ 
+     function et(tt, pt, ht, Ut) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L5` → after: `L4-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/354.js#L4-L628) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/354.js#L4-L5)

```diff
-   55254: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   45890: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => ot,
+       e: () => Wt,
+       i: () => Kt,
+       k: () => it,
+       m: () => Tt,
+       o: () => ft,
+       r: () => rt,
+       t: () => Ot
+     });
+     var Lt = ht(41225),
+       Rt = ht(41329),
+       At = ht(41267),
+       bt = ht(45897),
+       Ut = ht(45047),
+ ... (609 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L5` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/355.js#L4-L64) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/355.js#L4-L5)

```diff
-   55257: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   55356: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => Lt
+     });
+     const Lt = {
+       welcome: ht.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: ht.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: ht.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: ht.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: ht.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: ht.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: ht.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: ht.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: ht.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: ht.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: ht.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/356.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/356.js#L4-L5)

```diff
-   55263: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   55672: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/357.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/357.js#L4-L5)

```diff
-   55270: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   55675: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/358.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/358.js#L4-L5)

```diff
-   55272: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   55683: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/359.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/359.js#L4-L5)

```diff
-   55281: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   55686: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/360.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/360.js#L4-L5)

```diff
-   55285: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   55692: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/361.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/361.js#L4-L5)

```diff
-   55287: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   55699: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/362.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/362.js#L4-L5)

```diff
-   55295: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   55704: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/363.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/363.js#L4-L5)

```diff
-   55300: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   55706: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/364.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/364.js#L4-L5)

```diff
-   55304: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   55715: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/365.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/365.js#L4-L5)

```diff
-   55306: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   55719: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/366.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/366.js#L4-L5)

```diff
-   55313: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   55728: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/367.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/367.js#L4-L5)

```diff
-   55318: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   55734: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/368.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/368.js#L4-L5)

```diff
-   55325: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   55738: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/369.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/369.js#L4-L5)

```diff
-   55328: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   55746: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/370.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/370.js#L4-L5)

```diff
-   55333: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   55748: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/371.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/371.js#L4-L5)

```diff
-   55339: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   55750: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/372.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/372.js#L4-L5)

```diff
-   55342: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   55755: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/373.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/373.js#L4-L5)

```diff
-   55351: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   55763: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/374.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/374.js#L4-L5)

```diff
-   55354: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   55766: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/375.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/375.js#L4-L5)

```diff
-   55361: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   55770: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/376.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/376.js#L4-L5)

```diff
-   55365: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   55779: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/377.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/377.js#L4-L5)

```diff
-   55370: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
+   55784: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/378.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/378.js#L4-L5)

```diff
-   55377: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
+   55789: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/379.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/379.js#L4-L5)

```diff
-   55379: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
+   55798: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/380.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/380.js#L4-L5)

```diff
-   55382: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
+   55806: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/381.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/381.js#L4-L5)

```diff
-   55385: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
+   55808: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/382.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/382.js#L4-L5)

```diff
-   55393: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
+   55816: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/383.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/383.js#L4-L5)

```diff
-   55402: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
+   55821: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/384.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/384.js#L4-L5)

```diff
-   55410: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   55825: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/385.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/385.js#L4-L5)

```diff
-   55419: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   55829: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/386.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/386.js#L4-L5)

```diff
-   55427: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
+   55832: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/387.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/387.js#L4-L5)

```diff
-   55432: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
+   55836: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/388.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/388.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a)

#### 1. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/388.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/388.js#L4-L5)

```diff
-   55439: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
+   55842: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/389.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/389.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4)

#### 1. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/389.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/389.js#L4-L5)

```diff
-   55447: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
+   55851: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 1. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/390.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/390.js#L4-L5)

```diff
-   55456: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
+   55854: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/391.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/391.js#L4-L5)

```diff
-   55465: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
+   55856: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/392.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/392.js#L4-L5)

```diff
-   55469: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
+   55859: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/393.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/393.js#L4-L5)

```diff
-   55471: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
+   55864: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/394.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/394.js#L4-L5)

```diff
-   55479: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
+   55873: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/395.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/395.js#L4-L5)

```diff
-   55485: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
+   55878: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/396.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/396.js#L4-L5)

```diff
-   55494: ee => {
-     ee.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   55885: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
```
