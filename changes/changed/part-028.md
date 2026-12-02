# Changed — Bundle Modifications Report (Part 028 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `28 / 79` (**278** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/96.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/96.js` (518 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926)

#### 25. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L459-L467` → after: `L823-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L823-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L823-L851) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L459-L467)

```diff
-     async function BL() {
-       try {
-         var rr;
-         const {
-           offering: Lr
-         } = await (0, rL.getBillingClient)().getOfferings((0, Xr.l)(Ir.f.id).placementId);
-         return null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.packages.find(NL.isPricedPackage)) && void 0 !== rr ? rr : null
-       } catch (Lr) {
-         return console.warn("Billing: loading the rank plan's price failed:", Lr), null
+ 
+     function ZU(UU, oU, yU) {
+       UU.RV = yU;
+       const qU = oU.RP ?? UU.Lh.RP;
+       UU.body.I9 = null !== yU ? yU - qU[1] : null
+     }
+ 
+     function nU(UU, oU) {
+       var yU = UU.body.Qh.base,
+         qU = oU.width / 2,
+         RU = oU.FRU;
+       RU[0] = yU[0] + qU, RU[1] = yU[1], RU[2] = yU[2] + qU
+     }
+ 
+     function TU(UU, oU, yU, qU) {
+       var DU = UU.body.HC;
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L522-L541` → after: `L857-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L857-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L857-L862) · [Before (L522-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L522-L541)

```diff
-         subscription: ar,
-         loadFailed: Cr && Kr && Sr,
-         busy: Nr,
-         errorKey: qr,
-         change: async function(rr) {
-           if (null === ar || Nr) return;
-           yr(!0), Br(null);
-           const tr = (0, rL.getBillingClient)();
-           try {
-             const pr = await ("cancel" === rr ? tr.cancelSubscription(ar.key) : tr.resumeSubscription(ar.key));
-             kr({
-               for: Lr,
-               answer: pr,
-               pkg: ar.pkg
-             }), (0, SL.d)()
-           } catch (pr) {
- ... (4 more removed lines; see GitHub link above)
+         name: "position",
+         order: 41,
+         state: new RU,
+         JG: function(oU, yU) {
+           var RU = [0, 0, 0];
+           yU.position && qU.copy(RU, yU.position), yU.position = RU, yU.FRU = qU.create(), yU.poU = qU.create(), yU.WDU = new Float32Array(6), UU.xRU(yU.position, null, yU.FRU), qU.copy(yU.poU, yU.FRU), VU(yU)
```

#### 27. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L543-L553` → after: `L864-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L864-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L864-L871) · [Before (L543-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L543-L553)

```diff
-         openManagePage: async function() {
-           if (null === ar || Nr) return;
-           const rr = window.open("", "_blank");
-           yr(!0), Br(null);
-           try {
-             const Lr = await (0, rL.getBillingClient)().subscriptionManagementUrl(ar.key, kL.d.get().getCurrentLanguageCode());
-             null === rr ? window.open(Lr, "_blank", "noopener") : (rr.opener = null, rr.location.href = Lr)
-           } catch (Lr) {
-             null === rr || void 0 === rr || rr.close(), Br(qL(Lr))
-           } finally {
-             yr(!1)
+         pB: null,
+         system: function(oU, yU) {
+           for (var qU = 0; qU < yU.length; qU++) {
+             var RU = yU[qU],
+               DU = RU.RP ?? UU.RP,
+               kU = RU.position,
+               MU = RU.FRU;
+             kU[0] = MU[0] + DU[0], kU[1] = MU[1] + DU[1], kU[2] = MU[2] + DU[2], VU(RU)
```

#### 28. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L561-L566` → after: `L877-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L877-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L877-L881) · [Before (L561-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L561-L566)

```diff
-     function vL(rr, Lr) {
-       return new Date(rr).toLocaleDateString(Lr, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       })
+     function VU(UU) {
+       var oU = UU.width / 2,
+         yU = UU.FRU,
+         qU = UU.WDU;
+       qU[0] = yU[0] - oU, qU[1] = yU[1], qU[2] = yU[2] - oU, qU[3] = yU[0] + oU, qU[4] = yU[1] + UU.height, qU[5] = yU[2] + oU
```

#### 29. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L568` → after: `L883-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L883-L884) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L568)

```diff
- 
+   },
+   41191: (UU, oU, yU) => {
```

#### 30. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L570-L708` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L886) · [Before (L570-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L570-L708)

```diff
-       var Lr;
-       let {
-         showing: tr,
-         className: pr
-       } = rr;
-       const {
-         t: sr,
-         selectedLanguage: Kr
-       } = (0, kr.z)(), {
-         subscription: Sr,
-         loadFailed: Nr,
-         busy: qr,
-         errorKey: Br,
-         change: ar,
-         openManagePage: er
-       } = aL(tr);
- ... (123 more removed lines; see GitHub link above)
+       var oU = "dnU";
```

#### 31. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L710-L713` → after: `L888-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L888-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L888-L900) · [Before (L710-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L710-L713)

```diff
-         text: Lr(yr, {
-           date: qr
-         }),
-         manageUrl: ar
+         name: oU,
+         order: 99,
+         state: {
+           time: 100.1
+         },
+         JG: null,
+         pB: null,
+         system: function(yU, qU) {
+           for (var RU = 0; RU < qU.length; RU++) {
+             var DU = qU[RU];
+             DU.time -= yU, DU.time < 0 && UU.YG.U_(DU.I5, oU)
+           }
+         }
```

#### 32. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L716-L765` → after: `L903-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L903-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L903-L932) · [Before (L716-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L716-L765)

```diff
-     var cL = tr(1595),
-       lL = tr(1348),
-       fL = tr(35823),
-       uL = tr(1703),
-       HL = tr(5253),
-       EL = tr(3586);
- 
-     function YL(rr) {
-       let {
-         showing: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, kr.z)(), {
-         data: pr,
-         failed: sr
- ... (34 more removed lines; see GitHub link above)
+     yU.r(oU), yU.d(oU, {
+       default: () => qU
+     })
+   },
+   41162: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => wU,
+       g: () => lU,
+       i: () => pU
+     });
+     var qU = yU(41171),
+       RU = yU.n(qU),
+       DU = yU(422),
+       VU = yU.n(DU),
+       kU = yU(41179),
+       MU = yU(41186);
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L767-L783` → after: `L934-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L934-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L934-L939) · [Before (L767-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L767-L783)

```diff
- 
-     function nL(rr) {
-       let {
-         status: Lr
-       } = rr;
-       switch (Lr) {
-         case "restored":
-           return (0, SL.d)(), {
-             key: "payments:purchasesRestored",
-             failed: !1
-           };
-         case "nothingToRestore":
-           return {
-             key: "payments:nothingToRestore", failed: !1
-           };
-         case "dismissed":
- ... (1 more removed lines; see GitHub link above)
+     class nU {
+       constructor(UU) {
+         this.sampleRate = UU, this.ticks = new ZU, this.renders = new ZU
+       }
+       reset() {
+         this.ticks.reset(), this.renders.reset()
```

#### 34. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L786-L808` → after: `L942-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L942-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L942-L986) · [Before (L786-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L786-L808)

```diff
- 
-     function DL() {
-       const rr = (0, rL.usePageBillingClient)(),
-         {
-           userContext: Lr
-         } = (0, vr.b)(),
-         [tr, sr] = (0, pr.useState)(!1),
-         [Kr, Cr] = (0, pr.useState)(null);
-       return {
-         restoring: tr,
-         notice: Kr,
-         restore: () => {
-           Lr.isLoggedIn() ? (sr(!0), Cr(null), rr.restorePurchases().then(nL, (rr => rr instanceof KL.e && "loginRequired" === rr.code ? (iL(), null) : function(rr) {
-             return rr instanceof KL.e && "storeBusy" === rr.code ? {
-               key: "payments:storeBusy",
-               failed: !0
- ... (7 more removed lines; see GitHub link above)
+     class TU {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
+           let UU = 2654435769;
+           return () => (UU ^= UU << 13, UU ^= UU >>> 17, UU ^= UU << 5, (UU >>> 0) / 4294967296)
+         }();
+         this.ecs = UU, this.random = oU, this.windows = [], this.sampleRate = 0, this.runNames = [], this.runMs = [], this.runStates = [], this.now = () => performance.now();
+         const yU = UU.NT,
+           qU = UU.render;
+         UU.NT = oU => this.sampleRate > 0 && this.random() < this.sampleRate && UU._systems.length > 0 ? (this.runTimed(UU._systems, "system", oU), UU) : yU(oU), UU.render = oU => this.sampleRate > 0 && this.random() < this.sampleRate && UU._renderSystems.length > 0 ? (this.runTi … [truncated]
+       }
+       openWindow(UU) {
+         const oU = new nU(UU);
+         return this.windows.push(oU), this.updateSampleRate(), oU
+       }
+       closeWindow(UU) {
+ ... (29 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L814-L841` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L994) · [Before (L814-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L814-L841)

```diff
-       let {
-         restoring: Lr,
-         notice: tr,
-         restore: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, kr.z)(), br = (0, Qr.usePurchasesAllowed)(), Sr = (0, Qr.getBillingStore)(), Nr = (0, pr.useRef)(null);
-       return (0, pr.useEffect)((() => {
-         var rr;
-         null === (rr = Nr.current) || void 0 === rr || rr.scrollIntoView({
-           block: "nearest"
-         })
-       }), [tr]), br && (0, zr.b)(Sr) ? (0, yr.jsxs)("div", {
-         className: "AccountSettingsRestorePurchases",
-         children: [(0, yr.jsx)(Rr.e, {
- ... (12 more removed lines; see GitHub link above)
+       PU = UU
```

#### 36. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L843-L848` → after: `L996-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L996-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L996-L998) · [Before (L843-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L843-L848)

```diff
-     var JL = tr(2200),
-       WL = tr(1387),
-       PL = tr(1330),
-       oL = tr(1504),
-       OL = tr(375),
-       AL = tr(3776);
+     var mU = {
+       XnU: 10
+     };
```

#### 37. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L850-L852` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1000-L1002) · [Before (L850-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L850-L852)

```diff
-       appStore: {
-         name: LL.appStore,
-         ...OL.Qb.appStore
+       physics: {
+         mT: yU(41186),
+         server: !0
```

#### 38. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L854-L856` → after: `L1004-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1004-L1006) · [Before (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L854-L856)

```diff
-       googlePlay: {
-         name: LL.googlePlay,
-         ...OL.Qb.googlePlay
+       position: {
+         mT: yU(41179),
+         server: !0
```

#### 39. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L858-L861` → after: `L1008-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1008-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1008-L1026) · [Before (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L858-L861)

```diff
-       discord: {
-         name: LL.discord,
-         ...OL.Qb.discord
-       }
+       vT: {},
+       dnU: {
+         mT: yU(41191),
+         server: !0
+       },
+       collideEntities: {
+         mT: yU(41194),
+         server: !0
+       },
+       collideTerrain: {
+         mT: yU(41258),
+         server: !0
+       },
+       jqU: {},
+       rG: {
+         mT: yU(41266),
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L864-L897` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1172-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1172-L1175) · [Before (L864-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L864-L897)

```diff
-     function IL(rr) {
-       let {
-         warning: Lr,
-         subscriptions: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)();
-       return null !== tr && 0 === tr.length ? (0, yr.jsx)(yr.Fragment, {
-         children: pr(Lr)
-       }) : (0, yr.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [pr(Lr), null === tr && (0, yr.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: pr("auth:deleteAccountSubscriptionsLoadFailed")
-         }), null !== tr && (0, yr.jsxs)(yr.Fragment, {
- ... (18 more removed lines; see GitHub link above)
+     function KU(UU, oU, yU, qU, RU) {
+       var DU = UU[oU] + yU,
+         VU = UU[oU] + qU;
+       Math.abs(DU - Math.round(DU)) < .002 && (UU[oU] += .002), Math.abs(VU - Math.round(VU)) < .001 && (UU[oU] -= .001)
```

#### 41. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L899` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1177) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L899)

```diff
-     var XL = tr(5865);
+     const FU = [0, 0, 0, 0, 0, 0];
```

#### 42. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L901-L904` → after: `L1179-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1179-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1179-L1209) · [Before (L901-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L901-L904)

```diff
-     function ML(rr) {
-       let {
-         showing: Lr
-       } = rr;
+     function eU(UU, oU) {
+       return !(UU[0] > oU[3]) && (!(UU[1] > oU[4]) && (!(UU[2] > oU[5]) && (!(UU[3] < oU[0]) && (!(UU[4] < oU[1]) && !(UU[5] < oU[2])))))
+     }
+     let lU = !1
+   },
+   40281: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => Co,
+       h: () => ao,
+       i: () => ho,
+       l: () => po,
+       n: () => ko,
+       q: () => Mo,
+       r: () => no,
+       t: () => Vo,
+       x: () => Zo,
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L906-L974` → after: `L1211-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1211-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1211-L1277) · [Before (L906-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L906-L974)

```diff
-         userContext: tr,
-         isUserContextUpdating: sr
-       } = (0, vr.b)(), {
-         t: Kr
-       } = (0, kr.z)(), [Cr, br] = (0, pr.useState)(!1), [Sr, Nr] = (0, pr.useState)(null), qr = (0, pr.useRef)(Lr);
-       (0, pr.useEffect)((() => (qr.current = Lr, () => {
-         qr.current = !1
-       })), [Lr]);
-       const Br = sr || Cr;
-       return (0, yr.jsxs)("div", {
-         className: "AccountSettingsDeleteAccountButtonContainer",
-         children: [(0, yr.jsxs)(Rr.F, {
-           onClick: async function() {
-             if (!Cr) {
-               br(!0);
-               try {
- ... (53 more removed lines; see GitHub link above)
+         gT: qU,
+         KT: RU
+       } = MU, DU = qU.bUU(UU, oU, yU);
+       if (RU.xUU(DU)) return !1;
+       const VU = RU.PyU(DU) ? 1 : 0,
+         nU = 0 === ZU && 1 === VU;
+       return ZU = VU, nU
+     }
+     const TU = [0, 0, 0],
+       hU = [0, 0, 0];
+     let PU = [];
+     const pU = [0, 0, 0];
+ 
+     function mU(UU) {
+       return UU.FoU(UU.camera.moU(pU), pU),
+         function(UU, oU, yU, qU, RU) {
+ ... (51 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L978` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1281-L1282) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L978)

```diff
-       return (0, ir.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : rr ? "auth:deleteAccountLossWarning" : Lr ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
+       const yU = Math.fround(oU);
+       return UU === yU && (0 !== yU || 1 / UU === 1 / yU)
```

#### 45. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L980-L990` → after: `L1284-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1284-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1284-L1293) · [Before (L980-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L980-L990)

```diff
-     async function mL(rr) {
-       try {
-         const {
-           accountCreatedAt: Lr
-         } = await (0, Ur.h)(Ar.c.getPlayerProfile(rr, {
-           lowerCaseName: rr.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== Lr && Date.now() - Lr >= 7 * dr.l
-       } catch (Lr) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Lr), !0
-       }
+ 
+     function JU(UU, oU, yU, qU) {
+       const RU = UU.getBuffer();
+       if (!RU || !UU.isUpdatable()) return;
+       const DU = UU._engine;
+       DU.Om >= 2 ? (GU(DU, RU, oU, yU, qU), YU(DU)) : UU.updateDirectly(oU.subarray(yU, qU), yU)
+     }
+ 
+     function GU(UU, oU, yU, qU, RU) {
+       UU.bindArrayBuffer(oU), UU._gl.bufferSubData(UU._gl.ARRAY_BUFFER, qU * Float32Array.BYTES_PER_ELEMENT, yU, qU, RU - qU)
```

#### 46. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L997-L1045` → after: `L1297-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1297-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1297-L1314) · [Before (L997-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L997-L1045)

```diff
-       let {
-         showing: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, kr.z)(), {
-         data: pr,
-         failed: sr
-       } = (0, jL.h)(GL.d, Lr), Kr = null === pr ? null : (0, GL.h)(pr);
-       return (0, yr.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, yr.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: tr("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === Kr && !sr && (0, yr.jsx)(ur.e, {}), null === Kr && sr && (0, yr.jsxs)("div", {
-           className: "BlockedAndIgnoredPlayersError",
- ... (33 more removed lines; see GitHub link above)
+       UU._cachedVertexBuffers = null
+     }
+     class QU {
+       constructor(UU) {
+         this.engine = UU, this.pages = []
+       }
+       static forEngine(UU) {
+         const oU = UU;
+         if (!(oU.Om >= 2) || !AU.test(oU.getGlInfo().renderer)) return null;
+         let yU = HU.get(UU);
+         if (!yU) {
+           const qU = new QU(oU);
+           yU = qU, HU.set(UU, qU);
+           const RU = UU.Xp.add((() => {
+             for (const UU of qU.pages) UU.restore()
+           }));
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1047-L1048` → after: `L1316-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1316-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1316-L1352) · [Before (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1047-L1048)

```diff
-         })]
-       })
+         }
+         return yU
+       }
+       allocate(UU) {
+         const oU = Math.max(16, 16 * Math.ceil(UU / 16));
+         for (const qU of this.pages) {
+           const UU = qU.take(oU);
+           if (UU >= 0) return {
+             page: qU,
+             start: UU,
+             size: oU
+           }
+         }
+         const yU = new xU(this.engine, Math.max(65536, oU));
+         return this.pages.push(yU), {
+           page: yU,
+ ... (21 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1050-L1121` → after: `L1354-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1354-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1354-L1355) · [Before (L1050-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1050-L1121)

```diff
-     const UL = (0, pr.memo)((function(rr) {
-       var Lr, tr;
-       let {
-         showing: sr,
-         inGame: Kr
-       } = rr;
-       const {
-         t: Sr,
-         selectedLanguage: Nr
-       } = (0, kr.z)(), {
-         hideSocialLocationFrom: qr
-       } = (0, Er.q)(["hideSocialLocationFrom"]), Br = (0, Qr.usePurchasesAllowed)(), ar = DL();
-       (0, Gr.i)();
-       const er = (0, Zr.c)(),
-         {
-           userContext: wr,
- ... (56 more removed lines; see GitHub link above)
+     const AU = /Direct3D11|D3D11/,
+       HU = new WeakMap;
```

#### 49. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1123-L1124` → after: `L1357-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1357-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1357-L1360) · [Before (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1123-L1124)

```diff
-       function oL(rr) {
-         rr !== gr && ((0, Pr.l)(rr) ? (rr = (0, Pr.m)(rr), Yr(Sr("homePage:nameCharacters"))) : Yr(null), aL.current && (aL.current.value = rr), cr(rr))
+     function bU(UU, oU, yU, qU, RU) {
+       if (!(RU <= qU)) {
+         if (oU < 0 || oU + (RU - qU) > UU.size) throw new Error(`ThinInstanceArena: write of ${RU-qU} floats at ${oU} overruns a ${UU.size}-float slot`);
+         UU.page.write(UU.start + oU, yU, qU, RU)
```

#### 50. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1392-L1408` → after: `L1363-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1363-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1363-L1416) · [Before (L1392-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1392-L1408)

```diff
-     var Lt = tr(35831),
-       tt = tr(4672),
-       pt = tr(1660),
-       st = tr(2282),
-       Kt = tr(10305),
-       Ct = tr(35834);
- 
-     function bt() {
-       const {
-         t: rr
-       } = (0, kr.z)();
-       return (0, st.i)("localPlayerAlive") ? (0, yr.jsx)(Kt.c, {
-         icon: "camera-alt",
-         title: rr("screenshotMode:title"),
-         sub: rr("screenshotMode:entrySub"),
-         onClick: Ct.i
- ... (1 more removed lines; see GitHub link above)
+     class xU {
+       constructor(UU, oU) {
+         this.engine = UU, this.data = void 0, this.buffer = void 0, this.free = void 0, this.runs = [], this.sorted = [], this.data = new Float32Array(oU), this.free = [0, oU], this.buffer = new((0, sU.c)().ArenaBuffer)(UU, this.data, !1, 0, !1, !0)
+       }
+       take(UU) {
+         const oU = this.free;
+         for (let yU = 0; yU < oU.length; yU += 2)
+           if (oU[yU + 1] >= UU) {
+             const qU = oU[yU];
+             return oU[yU + 1] === UU ? oU.splice(yU, 2) : (oU[yU] += UU, oU[yU + 1] -= UU), qU
+           } return -1
+       }
+       give(UU, oU) {
+         const yU = this.free;
+         let qU = 0;
+         for (; qU < yU.length && yU[qU] < UU;) qU += 2;
+ ... (38 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1410-L1413` → after: `L1418-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1418-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1418-L1478) · [Before (L1410-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1410-L1413)

```diff
-     var kt = tr(35848);
-     const St = (0, pr.memo)((function(rr) {
-         let {
-           inGame: Lr
+     const NU = "matrix";
+     class zU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         let VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
+         this.callbacks = oU, this.initialCapacity = yU, this.capacityIsConst = qU, this.strides = RU, this.flushQueue = DU, this.nextId = 0, this.pickable = void 0, this.arena = void 0, this.idToMetadata = {}, this.meshVariations = {}, this.bounds = void 0, this.tempBuffers = {}, … [truncated]
+         const kU = UU.n_(),
+           MU = zU.tempVector.set(Math.abs(kU.minimum.x), Math.abs(kU.minimum.y), Math.abs(kU.minimum.z));
+         if (MU.maximizeInPlaceFromFloats(Math.abs(kU.maximum.x), Math.abs(kU.maximum.y), Math.abs(kU.maximum.z)), this.bounds = {
+             sphere: {
+               radius: MU.length()
+             }
+           }, UU.Wp = !0, UU.ZC = !1, UU.cRU = !0, UU.Um = !0, UU.KJ(!1), this.setPickable(!1), yU < 1 || !Number.isInteger(yU)) throw new Error(`Capacity must be a positive integer, not ${yU}`);
+         for (const ZU in this.strides) {
+           const UU = this.strides[ZU];
+           if (UU < 1 || UU > 16 || !Number.isInteger(UU)) throw new Error(`Invalid stride for ${ZU}, expected a positive integer <= 16, not ${UU}`);
+           this.tempBuffers[ZU] = new Float32Array(UU)
+ ... (45 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1416-L1544` → after: `L1510-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1510-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1510-L1602) · [Before (L1416-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1416-L1544)

```diff
-           t: tr,
-           selectedLanguage: pr
-         } = (0, kr.z)(), {
-           clientEscMenuOptions: sr,
-           showDebugOverlay: Kr,
-           isTouchScreen: Cr
-         } = (0, Er.q)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), br = (0, wr.g)("hideCoordinates");
-         let Sr = "settingsMenu:showCoordinates",
-           Rr = "settingsMenu:showChunkCoordinates";
- 
-         function Nr(rr) {
-           const Lr = new Intl.DisplayNames([rr], {
-             type: "language"
-           }).of(rr);
-           return Lr.charAt(0).toUpperCase() + Lr.slice(1)
-         }
- ... (113 more removed lines; see GitHub link above)
+           meshVariation: yU
+         } = oU;
+         return yU.getEnabled(UU)
+       }
+       countEnabled() {
+         let UU = 0;
+         for (const oU in this.meshVariations) {
+           UU += this.meshVariations[oU].numEnabled
+         }
+         return UU
+       }
+       set(UU, oU, yU, qU, RU, DU) {
+         const VU = this.idToMetadata[UU];
+         if (void 0 === VU) throw new Error(`ThinInstanceMesh.set: ${UU} not found`);
+         const kU = this.strides[oU];
+         tU(oU, kU, "number" !== typeof yU ? yU.length : arguments.length - 2);
+ ... (77 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1546-L1650` → after: `L1604-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1604-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1604-L1697) · [Before (L1546-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1546-L1650)

```diff
-           }), (0, yr.jsx)(Hr.c, {
-             label: tr("settingsMenu:showTeamSymbols"),
-             checked: sr.showTeamSymbols,
-             onClick: rr => {
-               Er.d.setClientEscMenuOptions({
-                 showTeamSymbols: rr
-               })
-             },
-             circleInfoText: tr("settingsMenu:showTeamSymbolsInfo")
-           })]
-         })
-       })),
-       Rt = (0, pr.memo)((function() {
-         const {
-           t: rr
-         } = (0, kr.z)(), {
- ... (89 more removed lines; see GitHub link above)
+             of this.batch.kinds) {
+             const RU = this.interleavedBuffer.createVertexBuffer(UU, oU, qU, yU, !0);
+             RU.hashCode += RU.byteOffset * 2 ** 24, this.babylon.setVerticesBuffer(RU)
+           }
+         }
+       }
+       get babylon() {
+         if ((0, FU.d)(this.mesh)) throw new Error(`${this.mesh.name}: a handle has no Babylon buffers`);
+         return this.mesh
+       }
+       arrayOf(UU) {
+         return UU === NU ? this.batch.matrices : this.batch.attributes
+       }
+       elementStart(UU, oU) {
+         return UU * (oU === NU ? this.strides[NU] : this.batch.rowStride) + this.baseOffsets[oU]
+       }
+ ... (78 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1652-L1690` → after: `L1699-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1699-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1699-L1796) · [Before (L1652-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1652-L1690)

```diff
-             return (0, yr.jsx)("li", {
-               children: rr(Zt[Lr], {
-                 count: null !== (tr = null === sr || void 0 === sr ? void 0 : sr[Lr]) && void 0 !== tr ? tr : 0
-               })
-             }, Lr)
-           }))
-         }), null !== Sr && (0, yr.jsx)(Rr.d, {
-           className: "PushNotificationSettingsButton",
-           loading: qr,
-           onClick: () => {
-             Br(!0), Sr().catch((rr => {
-               console.error("Failed to turn on push notifications:", rr)
-             })).finally((() => {
-               Lr.current && (Br(!1), er())
-             }))
-           },
- ... (23 more removed lines; see GitHub link above)
+             this.babylon.kqU(NU), null === (MU = this.interleavedBuffer) || void 0 === MU || MU.updateDirectly(kU, 0)
+           }
+           UU.stale.slots.fill(0), qU.min = oU
+         } else {
+           const yU = this.strides[NU];
+           if (this.matrixSlot) bU(this.matrixSlot, DU * yU, UU.matrices, DU * yU, VU * yU);
+           else if (this.OyU) this.OyU.matrixRows(DU, VU);
+           else {
+             const oU = this.mesh._thinInstanceDataStorage.matrixBuffer;
+             oU && JU(oU, UU.matrices, DU * yU, VU * yU)
+           }
+           if (kU) {
+             const oU = UU.stale;
+             oU.narrow(DU, VU);
+             const {
+               from: yU,
+ ... (82 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1692` → after: `L1798-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1798-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1798-L1801) · [Before (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1692)

```diff
-       }(rr).catch((rr => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", rr), null)))
+       }
+       assertKindExists(UU) {
+         if (!(UU in this.baseOffsets)) throw new Error(`Buffer kind ${UU} not found in list: [${Object.keys(this.baseOffsets).join(", ")}]`)
+       }
```

#### 56. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1695-L1706` → after: `L1804-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1804-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1804-L1805) · [Before (L1695-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1695-L1706)

```diff
-     function ft() {
-       return (0, qt.c)().then((rr => rr.app + rr.browser + rr.msnPlay > 0), (rr => (console.error("Couldn't tell where push notifications reach this account:", rr), !0)))
-     }
-     async function ut(rr) {
-       const Lr = (0, wt.s)({
-           remindersOn: !0
-         }),
-         tr = null === rr ? Promise.resolve() : rr(),
-         [pr, sr] = await Promise.allSettled([Lr, tr]);
-       "rejected" === pr.status && console.error("Failed to turn on Lucky Skin Block reminders:", pr.reason), "rejected" === sr.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sr.reason), "rejected" !== pr.status && "rejected" !== sr … [truncated]
-         translationKey: "dailyDrop:remindFailed"
-       })
+     function tU(UU, oU, yU) {
+       if (yU !== oU) throw new Error(`Value length ${yU} does not match stride ${oU} for kind ${UU}`)
```

#### 57. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1708-L1719` → after: `L1807-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1807-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1807-L1839) · [Before (L1708-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1708-L1719)

```diff
-     const Ht = {
-         toastAndTray: {
-           label: "notificationSettings:friendRequestsAll",
-           info: "notificationSettings:friendRequestsAllInfo"
-         },
-         trayOnly: {
-           label: "notificationSettings:friendRequestsQuiet",
-           info: "notificationSettings:friendRequestsQuietInfo"
-         },
-         off: {
-           label: "notificationSettings:friendRequestsOff",
-           info: "notificationSettings:friendRequestsOffInfo"
+     var gU = yU(40392);
+     class LU {
+       constructor() {
+         this.count = 0, this.spheres = new Float64Array(256), this.ids = new Int32Array(64), this.flags = new Uint8Array(64), this.planes = new Float64Array(24), this.changed = []
+       }
+       add(UU) {
+         this.count === this.ids.length && this.grow();
+         const oU = this.count++;
+         return this.ids[oU] = UU, this.flags[oU] = 0, this.spheres.fill(0, 4 * oU, 4 * oU + 4), oU
+       }
+       remove(UU) {
+         const oU = --this.count;
+         return UU === oU ? -1 : (this.ids[UU] = this.ids[oU], this.flags[UU] = this.flags[oU], this.spheres.copyWithin(4 * UU, 4 * oU, 4 * oU + 4), this.ids[UU])
+       }
+       clear() {
+         this.count = 0
+ ... (17 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1721-L1729` → after: `L1841-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1841-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1841-L1850) · [Before (L1721-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1721-L1729)

```diff
-       },
-       Et = {
-         remindersOn: {
-           label: "dailyDrop:settingReminders",
-           reportAs: "reminders"
-         },
-         hidden: {
-           label: "dailyDrop:settingHide",
-           reportAs: "hidden"
+         const {
+           spheres: yU,
+           flags: qU,
+           ids: RU,
+           changed: DU
+         } = this;
+         DU.length = 0;
+         for (let VU = 0; VU < this.count; VU++) {
+           const UU = qU[VU];
+           0 !== (1 & UU) && this.inPlanes(yU, 4 * VU) === (0 !== (2 & UU)) && DU.push(RU[VU])
```

#### 59. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1731-L1771` → after: `L1852-L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1852-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1852-L1875) · [Before (L1731-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1731-L1771)

```diff
-       };
- 
-     function Yt(rr) {
-       let {
-         setting: Lr,
-         value: tr
-       } = rr;
-       const {
-         t: sr
-       } = (0, kr.z)(), Kr = (0, et.d)(), [br, Sr] = (0, pr.useState)(null), [Rr, Nr] = (0, pr.useState)(!1), [qr, Br] = (0, pr.useState)(null);
-       return (0, pr.useEffect)((() => {
-         "remindersOn" === Lr && (0, Bt.i)().then((rr => {
-           Kr.current && Br((() => rr))
-         }), (rr => {
-           console.error("Couldn't tell whether this device can take push notifications:", rr)
-         }))
- ... (25 more removed lines; see GitHub link above)
+         return DU
+       }
+       inFrustum(UU) {
+         return this.inPlanes(this.spheres, 4 * UU)
+       }
+       inPlanes(UU, oU) {
+         const yU = UU[oU],
+           qU = UU[oU + 1],
+           RU = UU[oU + 2],
+           DU = -UU[oU + 3],
+           VU = this.planes;
+         for (let kU = 0; kU < 24; kU += 4)
+           if (VU[kU] * yU + VU[kU + 1] * qU + VU[kU + 2] * RU + VU[kU + 3] < DU) return !1;
+         return !0
+       }
+       grow() {
+ ... (8 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1773-L1859` → after: `L1877-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1877-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1877-L1886) · [Before (L1773-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L1773-L1859)

```diff
-     const Ft = (0, pr.memo)((function() {
-       const {
-         t: rr
-       } = (0, kr.z)(), {
-         clientEscMenuOptions: Lr
-       } = (0, Er.q)(["clientEscMenuOptions"]), {
-         userContext: tr
-       } = (0, vr.b)(), pr = tr.dailyDrop;
-       return (0, yr.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [jr.featureFlags.useSocialFeatures && (0, yr.jsx)(Hr.e, {
-           label: rr("notificationSettings:friendRequests"),
-           options: Nt.d.map((Lr => ({
-             value: Lr,
-             label: rr(Ht[Lr].label)
-           }))),
- ... (71 more removed lines; see GitHub link above)
+     var IU = yU(40077),
+       BU = yU(39975);
+     let jU = 0,
+       SU = new Uint32Array(64),
+       dU = new Uint32Array(64),
+       uU = new Float64Array(64);
+     class XU {
+       constructor(UU, oU) {
+         this.kC = UU, this.callbacks = oU, this.nextObjectId = 0, this.nextThinMeshIndex = 0, this.types = {}, this.groups = {}, this.namedNodes = {}, this.nodeNames = {}, this.thinMeshes = [], this.flushQueue = new rU, this.arena = void 0, this.arenaEnabledSeen = !0, this.object … [truncated]
+           this.updateDirtyNodes(), this.cullObjects(), this.flushBuffersToGpu(), this.recordSceneStats()
```

#### 61. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2340-L2348` → after: `L1889-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1889-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1889-L1938) · [Before (L2340-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2340-L2348)

```diff
-     }
- 
-     function Ep(rr) {
-       return {
-         ...(() => {
-           switch (rr) {
-             case "sky":
-               return {
-                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
+       newObjectType(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
+           capacity: 32,
+           capacityIsConst: !1,
+           strides: {
+             matrix: 16
+           },
+           armourStrides: void 0
+         };
+         const qU = [],
+           RU = {},
+           DU = yU.armourStrides ? [] : null,
+           VU = yU.armourStrides ? [] : null,
+           kU = yU.armourStrides ? [] : null,
+           MU = yU.armourStrides ? [] : null,
+           ZU = yU.armourStrides ? [] : null,
+ ... (34 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2350-L2364` → after: `L1940-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1940-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1940-L1943) · [Before (L2350-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2350-L2364)

```diff
-             case "grass":
-               return Hp(xp);
-             case "stone":
-               return Hp(jp);
-             case "sand":
-               return Hp(gp);
-             case "snow":
-               return Hp(cp);
-             case "night":
-               return {
-                 backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
-               }
-           }
-         })(),
-         backgroundPosition: "center"
+             qU.push(HU);
+             for (let yU = 0; yU < CU; yU++) qU[hU].children[yU] = qU.length, nU(mU[yU], hU, rU)
+           };
+         nU(oU, null, null), this.defineType(UU, qU, RU, DU, VU, kU, MU, ZU)
```

#### 63. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2366-L2577` → after: `L1945-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1945-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L1945-L2006) · [Before (L2366-L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2366-L2577)

```diff
-     }
- 
-     function Yp(rr) {
-       return Object.freeze({
-         ...Np.c,
-         style: "shapes",
-         outline: 1,
-         lines: !1,
-         ...rr
-       })
-     }
-     const Fp = [{
-         id: "default",
-         settings: Np.c
-       }, {
-         id: "cross",
- ... (196 more removed lines; see GitHub link above)
+       hasType(UU) {
+         return !!this.types[UU]
+       }
+       instantiate(UU) {
+         const oU = this.nextObjectId++,
+           yU = this.getTypeNodes(UU);
+         return this.objectData[oU] = {
+           type: UU,
+           dU: null,
+           pickable: !0,
+           visible: !0,
+           cull: !1,
+           cullSlot: -1,
+           attachmentsVersion: 0,
+           nodes: yU.map((UU => {
+             var yU;
+ ... (46 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2579-L2592` → after: `L2008-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2008-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2008-L2019) · [Before (L2579-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2579-L2592)

```diff
-       }), [Cr]);
-       const Sr = tr || Cr;
-       return {
-         view: {
-           pressed: Sr,
-           spread: Sr && rr.forGuns && !rr.growOnClick ? 6 : 0
-         },
-         handlers: {
-           onPointerDown: rr => {
-             !rr.target.closest(Lr) && (0, Wp.e)(rr.currentTarget, rr.pointerId) && sr(!0)
-           },
-           onPointerUp: Kr,
-           onPointerCancel: Kr,
-           onLostPointerCapture: Kr
+         if (null !== UU) throw UU
+       }
+       clear() {
+         this.nextObjectId = 0, this.nextThinMeshIndex = 0;
+         for (const UU in this.groups) delete this.groups[UU];
+         for (const UU of this.thinMeshes) UU.clear();
+         this.thinMeshes.length = 0, this.flushQueue.clear();
+         for (const UU in this.objectData) {
+           const oU = this.objectData[UU],
+             yU = this.types[oU.type].typeNodes;
+           for (let UU = 0; UU < yU.length; UU++) this.disposeAllTransformNodesInternal(oU.nodes[UU]);
+           delete this.objectData[UU]
```

#### 65. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2595-L2660` → after: `L2024-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2024-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2024-L2035) · [Before (L2595-L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2595-L2660)

```diff
-     }
- 
-     function op(rr) {
-       let {
-         settings: Lr,
-         touch: tr,
-         backdrop: pr,
-         className: sr,
-         children: Kr,
-         label: br
-       } = rr;
-       const kr = Pp(Lr, ".CrosshairStageControls");
-       return (0, yr.jsxs)("div", {
-         className: Cr()("CrosshairStage", sr),
-         style: Ep(pr),
-         ...kr.handlers,
- ... (50 more removed lines; see GitHub link above)
+       KJ(UU, oU) {
+         this.setNodeEnabled(UU, 0, oU)
+       }
+       setNodeEnabled(UU, oU, yU) {
+         if ("boolean" !== typeof yU) throw new Error(`Object ${UU} node ${oU} given enabled ${yU}, not a boolean`);
+         const qU = this.getObjectData(UU),
+           RU = this.getObjectNode(qU, oU);
+         if (RU.enabled = yU, RU.UVU === yU) return;
+         const DU = this.types[qU.type].typeNodes[oU];
+         if (null !== DU.parent) {
+           const UU = yU && this.getObjectNode(qU, DU.parent).UVU;
+           if (RU.UVU === UU) return
```

#### 66. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2662-L2663` → after: `L2037-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2037-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2037-L2089) · [Before (L2662-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2662-L2663)

```diff
-         return window.addEventListener("keydown", rr, !0), () => {
-           window.removeEventListener("keydown", rr, !0)
+         if (RU.UVU = yU, 0 === oU && this.updateCullActive(qU), yU && RU.worldStale && this.setDirtyInternal(UU, qU, oU), qU.visible && !qU.cull && (null !== RU.thinInstanceId && this.thinMeshes[DU.thinMeshIndex].KJ(RU.thinInstanceId, yU), this.updateAttachmentsEnabled(RU, yU)),  … [truncated]
+           for (let VU of DU.children) this.updateChildEnabled(UU, VU, qU, yU)
+       }
+       setGroupEnabled(UU, oU, yU) {
+         const qU = this.getObjectData(UU),
+           RU = this.getGroupIndices(qU, oU);
+         for (const DU of RU) this.setNodeEnabled(UU, DU, yU)
+       }
+       PVU(UU, oU) {
+         const yU = this.getObjectData(UU);
+         return this.getObjectNode(yU, oU)
+       }
+       getCulledForEntity(UU, oU) {
+         const yU = this.getObjectData(UU);
+         return yU.cull && yU.dU === oU
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2665-L2675` → after: `L2091-L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2091-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2091-L2235) · [Before (L2665-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2665-L2675)

```diff
-       }), []);
-       const vr = Pp(Lr, ".CrosshairFullScreenPanel"),
-         [wr, xr] = (0, pr.useState)(!0),
-         jr = wr && Nr;
-       (0, pr.useEffect)((() => {
-         if (jr) return Er.d.set({
-           crosshairGameView: !0
-         }), () => {
-           Er.d.set({
-             crosshairGameView: !1
-           })
+       }
+       setNodeDisableColorWrite(UU, oU, yU, qU) {
+         const RU = this.getObjectData(UU),
+           DU = this.getObjectNode(RU, oU);
+         if (null === DU.thinInstanceId) return;
+         const VU = this.types[RU.type].typeNodes[oU],
+           kU = this.thinMeshes[VU.thinMeshIndex],
+           MU = yU ? "depthOnly" : zU.DEFAULT_MESH_VARIATION_NAME;
+         yU && !kU.hasMeshVariationBeenConfigured(MU) && kU.configureMeshVariation(MU, (UU => {
+           UU.material = qU(UU)
+         })), kU.setMeshVariation(DU.thinInstanceId, MU)
+       }
+       SF(UU) {
+         return this.getNodePosition(UU, 0)
+       }
+       getNodePosition(UU, oU) {
+ ... (129 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2677-L2773` → after: `L2237-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2237-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2237-L2342) · [Before (L2677-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2677-L2773)

```diff
-       }), [jr]);
-       const [gr, cr] = (0, pr.useState)(!0);
-       return (0, sr.createPortal)((0, yr.jsxs)("div", {
-         ref: er,
-         className: "CrosshairFullScreen",
-         style: jr ? void 0 : Ep(Kr),
-         ...vr.handlers,
-         children: [(0, yr.jsx)(np.b, {
-           settings: Lr,
-           touch: tr,
-           inEditor: !0,
-           ...vr.view
-         }), (0, yr.jsxs)("div", {
-           className: Cr()("CrosshairFullScreenPanel", {
-             Collapsed: !gr
-           }),
- ... (81 more removed lines; see GitHub link above)
+         if (qU !== UU.nodeScaleGrowth) {
+           UU.nodeScaleGrowth = qU, this.updateCullSphere(UU);
+           const oU = null === UU.parentThinObjectId ? void 0 : this.objectData[UU.parentThinObjectId];
+           void 0 !== oU && this.updateAttachmentReach(oU)
+         }
+       }
+       getNodeWorldMatrix(UU, oU) {
+         const yU = this.getObjectData(UU),
+           qU = this.getObjectNode(yU, oU);
+         return this.catchUp(UU, yU), this.refreshStaleWorld(yU, oU), qU.worldMatrix
+       }
+       getObjectBounds(UU, oU, yU) {
+         this.updateDirtyNodes(), oU.jyU(1 / 0), yU.jyU(-1 / 0);
+         const qU = this.getObjectData(UU);
+         if (this.isDeferrable(qU)) return !1;
+         const RU = this.types[qU.type].typeNodes;
+ ... (90 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2866-L2897` → after: `L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2345) · [Before (L2866-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2866-L2897)

```diff
-         })]
-       })
-     }
-     var Gp = tr(10278),
-       Qp = tr(1630),
-       Vp = tr(6253),
-       zp = tr(35913),
-       Up = tr(5270),
-       rs = tr(2299),
-       Ls = tr(829);
-     const ts = (0, pr.memo)((function() {
-       const {
-         clientEscMenuOptions: rr
-       } = (0, Er.q)(["clientEscMenuOptions"]), {
-         recording: Lr,
-         clipping: tr,
- ... (16 more removed lines; see GitHub link above)
+         this.setForAttachedTransformNodes(qU, oU, yU)
```

#### 70. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L2899-L3086` → after: `L2347-L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2347-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2347-L2354) · [Before (L2899-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L2899-L3086)

```diff
-       return (0, yr.jsxs)("div", {
-         className: "SettingsMenuRightInner ReplayViewerCategory",
-         children: [(0, yr.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, yr.jsx)("div", {
-             className: "ReplayViewerCategoryRecordingRow",
-             children: Lr ? (0, yr.jsxs)(yr.Fragment, {
-               children: [(0, yr.jsxs)(Rr.F, {
-                 className: "ReplayViewerCategoryButton",
-                 onClick: er,
-                 disabled: !qr,
-                 children: [(0, yr.jsx)("span", {
-                   children: "Stop Recording"
-                 }), (0, yr.jsx)(rs.d, {
-                   noaAction: "recordGame"
-                 })]
- ... (172 more removed lines; see GitHub link above)
+       setForAttachedTransformNodes(UU, oU, yU, qU, RU, DU) {
+         for (const VU of UU.nodes)
+           for (const UU of VU.attachedTransformNodes)
+             for (const VU of UU.getChildMeshes(!1)) {
+               const UU = VU.M_,
+                 kU = null === UU || void 0 === UU ? void 0 : UU[oU];
+               void 0 !== kU && ("number" === typeof kU ? UU[oU] = "number" === typeof yU ? yU : yU[0] : "number" !== typeof yU ? kU.KqU(yU[0], yU[1], yU[2], yU[3]) : kU.KqU(yU, null !== qU && void 0 !== qU ? qU : 0, null !== RU && void 0 !== RU ? RU : 0, null !== DU && void 0 !== … [truncated]
+             }
```

#### 71. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3088-L3143` → after: `L2356-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2356-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2356-L2374) · [Before (L3088-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3088-L3143)

```diff
-     };
- 
-     function Ks() {
-       return Promise.all([tr.e(95), tr.e(158), tr.e(155), tr.e(151)]).then((() => tr(43665))).then((rr => ({
-         default: rr.ShaderPackCategory
-       })), (rr => (console.error("Failed to load the shader pack settings", rr), {
-         default: Cs
-       })))
-     }
- 
-     function Cs() {
-       const {
-         t: rr
-       } = (0, kr.z)();
-       return (0, yr.jsx)("div", {
-         className: "SettingsMenuRightInner",
- ... (40 more removed lines; see GitHub link above)
+       setDirty(UU, oU) {
+         const yU = this.getObjectData(UU);
+         this.getObjectNode(yU, oU);
+         this.setDirtyInternal(UU, yU, oU)
+       }
+       getRestRotation(UU, oU) {
+         return this.types[this.getType(UU)].typeNodes[oU].rotationQuat
+       }
+       getNodeParent(UU, oU) {
+         return this.types[this.getType(UU)].typeNodes[oU].parent
+       }
+       hasNamedNode(UU, oU) {
+         return null !== this.getNamedNodeOrNull(UU, oU)
+       }
+       getNamedNode(UU, oU) {
+         const yU = this.getNamedNodeOrNull(UU, oU);
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3145-L3146` → after: `L2376-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2376-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2376-L2378) · [Before (L3145-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3145-L3146)

```diff
-       });
-       for (let Kr = Lr.nextNode(); null !== Kr; Kr = Lr.nextNode()) {
+         return yU
+       }
+       getNamedNodeOrNull(UU, oU) {
```

#### 73. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3148-L3151` → after: `L2380-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2380-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2380-L2413) · [Before (L3148-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3148-L3151)

```diff
-         const rr = (null !== (tr = Kr.textContent) && void 0 !== tr ? tr : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== rr) {
-           var pr, sr;
-           return (null !== (pr = null === (sr = rr.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === sr ? void 0 : sr[0]) && void 0 !== pr ? pr : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
+         const qU = this.getType(UU),
+           RU = this.namedNodes[qU];
+         if (!RU) throw new Error(`Type ${qU} has no named nodes, cannot get named node ${oU}`);
+         return null !== (yU = RU[oU]) && void 0 !== yU ? yU : null
+       }
+       getNodeNames(UU) {
+         const oU = this.getType(UU),
+           yU = this.nodeNames[oU];
+         if (!yU) throw new Error(`Type ${oU} has no named nodes`);
+         return yU
+       }
+       getEntityId(UU) {
+         const oU = this.getObjectData(UU);
+         if (!oU.dU) throw new Error(`Object ${UU} of type ${oU.type} has no entity ID`);
+         return oU.dU
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3154-L3237` → after: `L2416-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2416-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2416-L2424) · [Before (L3154-L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3154-L3237)

```diff
-       return ""
-     }
- 
-     function vs(rr, Lr) {
-       const tr = as(Lr).slice(0, 40) || "blank";
-       return `${(as(rr.toLowerCase())||"none").slice(0,Math.max(23,ks.V-1-tr.length))}:${tr}`.slice(0, ks.V)
-     }
- 
-     function ws(rr, Lr) {
-       const tr = 10 ** Lr;
-       return Math.round(rr * tr) / tr
-     }
- 
-     function xs(rr, Lr) {
-       return `${ws(rr,1)}x${ws(Lr,1)}`
-     }
- ... (68 more removed lines; see GitHub link above)
+       attachThinObject(UU, oU, yU) {
+         const qU = this.getObjectData(oU),
+           RU = this.getObjectNode(qU, yU),
+           DU = this.getObjectData(UU);
+         null !== DU.parentThinObjectId && this.detachThinObjectInternal(UU, DU), RU.attachedThinObjectIds.push(UU), qU.indicesWithThinObjects.add(yU), qU.attachmentsVersion++;
+         try {
+           this.refreshStaleWorld(qU, yU), this.KJ(UU, this.nodeDrawn(qU, RU))
+         } finally {
+           DU.parentThinObjectId = oU, DU.parentNodeIndex = yU, this.deferredObjectIds.delete(UU), DU.nodes[0].worldMatrix = DU.tempMatrix, this.setDirtyInternal(UU, DU, 0)
```

#### 75. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3240-L3259` → after: `L2428-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2428-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2428-L2434) · [Before (L3240-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3240-L3259)

```diff
-       return tr
-     }
-     var Is = tr(677),
-       Xs = tr(1362),
-       Ms = tr(1705),
-       hs = tr(1928),
-       ms = tr(4418),
-       Gs = tr(1516),
-       Qs = tr(722);
-     async function Vs(rr, Lr) {
-       let tr;
-       const pr = new Promise((rr => {
-         tr = setTimeout((() => {
-           rr(!1)
-         }), Lr)
-       }));
- ... (4 more removed lines; see GitHub link above)
+       detachThinObject(UU) {
+         const oU = this.getObjectData(UU);
+         if (null === oU.parentThinObjectId) throw new Error(`Object ${UU} is not attached`);
+         this.detachThinObjectInternal(UU, oU)
+       }* iterateAttachedThinObjects(UU, oU) {
+         const yU = this.PVU(UU, oU);
+         for (let qU = yU.attachedThinObjectIds.length - 1; qU >= 0; qU--) yield yU.attachedThinObjectIds[qU]
```

#### 76. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3261-L3353` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2436-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2436-L2446) · [Before (L3261-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3261-L3353)

```diff
-     }
-     var zs = tr(713),
-       Us = tr(1518),
-       rK = tr(2071);
-     async function LK(rr) {
-       const Lr = ns,
-         pr = (0, Qs.f)(),
-         sr = {
-           build: "" === pr ? String(Is.c) : `${Is.c}+${pr}`,
-           client: Xt.v.client,
-           site: ir.siteUsed,
-           userAgent: navigator.userAgent.slice(0, Lr.userAgentLength),
-           language: kL.d.get().getCurrentLanguageCode()
-         },
-         Kr = (0, zs.peekVisitSessionId)();
-       null !== Kr && (sr.visitSessionId = Kr);
- ... (77 more removed lines; see GitHub link above)
+       detachAllThinObjects(UU, oU) {
+         const yU = this.getObjectData(UU),
+           qU = this.PVU(UU, oU);
+         try {
+           for (const UU of qU.attachedThinObjectIds) {
+             const oU = this.getAttachedObjectDataOrNull(UU);
+             null !== oU && this.removeThinObjectParent(UU, oU)
+           }
+         } finally {
+           yU.indicesWithThinObjects.delete(oU), qU.attachedThinObjectIds.length = 0, this.updateAttachmentReach(yU)
+         }
```

#### 77. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3355-L3375` → after: `L2448-L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2448-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2448-L2454) · [Before (L3355-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3355-L3375)

```diff
-     }
- 
-     function NK() {
-       return null !== CK || null !== sK || performance.now() < bK || (CK = (0, pK.g)(tK.p).catch((rr => (console.warn("The player reports flag couldn't be read", rr), null))).then((rr => {
-         if (CK = null, null === rr) return void(bK = performance.now() + 6e4);
-         const Lr = SK();
-         sK = rr, SK() !== Lr && RK()
-       }))), SK()
-     }
- 
-     function yK(rr) {
-       const {
-         maxAttachments: Lr,
-         contentTypes: tr
-       } = function(rr) {
-         return rr ? {
- ... (5 more removed lines; see GitHub link above)
+       disposeAllThinObjects(UU, oU) {
+         const yU = this.getObjectData(UU),
+           qU = this.PVU(UU, oU);
+         try {
+           this.disposeAllThinObjectsInternal(qU)
+         } finally {
+           yU.indicesWithThinObjects.delete(oU), qU.attachedThinObjectIds.length = 0, this.updateAttachmentReach(yU)
```

#### 78. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3385-L3440` → after: `L2457-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2457-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2457-L2467) · [Before (L3385-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3385-L3440)

```diff
-     }
- 
-     function qK() {
-       return yK(function() {
-         var rr;
-         const Lr = null === (rr = nr.userContextManager.peekCurrentUserContext()) || void 0 === rr ? void 0 : rr.signedInAccountId();
-         return void 0 === Lr || null === Lr
-       }())
-     }
-     async function BK(rr, Lr) {
-       const tr = new Set,
-         pr = new Set;
-       return await Promise.all(rr.map((async rr => {
-         const sr = Lr[rr.index];
-         void 0 === sr || pr.has(rr.index) || (pr.add(rr.index), await async function(rr, Lr) {
-           try {
- ... (40 more removed lines; see GitHub link above)
+       attachTransformNode(UU, oU, yU) {
+         const qU = this.getObjectData(oU),
+           RU = this.getObjectNode(qU, yU);
+         if (RU.attachedTransformNodes.push(UU), qU.attachmentsVersion++, this.refreshStaleWorld(qU, yU), UU.KJ(this.nodeDrawn(qU, RU)), RU.tempTransformNode) {
+           if ((0, FU.d)(UU) !== (0, FU.d)(RU.tempTransformNode)) throw new Error(`${UU.name} and ${RU.tempTransformNode.name} are not both handles`)
+         } else if ((0, FU.d)(UU)) RU.tempTransformNode = UU.carrier(`${UU.name}TransformNode`, RU.worldMatrix.m);
+         else {
+           const {
+             kC: oU
+           } = this, yU = !("rootNodes" in oU);
+           RU.tempTransformNode = new((0, sU.c)().TransformNode)(`${UU.name}TransformNode`, yU ? UU.iW() : oU, !yU), yU || (RU.tempTransformNode.parent = oU.rootNodes[0]), RU.tempTransformNode.Z2(), RU.tempTransformNode._worldMatrix = RU.worldMatrix, yU && (RU.tempTransformNode.po … [truncated]
```

#### 79. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3443-L3452` → after: `L2471-L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2471-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2471-L2472) · [Before (L3443-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3443-L3452)

```diff
-       return 429 === rr.httpCode ? {
-         ok: !1,
-         reason: "rateLimited"
-       } : 413 === rr.httpCode || 400 === rr.httpCode ? {
-         ok: !1,
-         reason: "refused",
-         refusal: "invalid"
-       } : {
-         ok: !1,
-         reason: "failed"
+       detachTransformNode(UU, oU, yU) {
+         if (!this.tryDetachTransformNodeInternal(UU, oU, yU)) throw new Error(`Transform node ${UU.name} not found in thin object ${oU} node ${yU}`)
```

#### 80. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3454-L3465` → after: `L2474-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2474-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2474-L2508) · [Before (L3454-L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3454-L3465)

```diff
-     }
- 
-     function eK(rr) {
-       return (0, nr.postJsonWithMetricsCookiesAndJsonResponse)(`${PL.clientSideServerUrls.indexUrl}/index/player-report/submit`, rr, {
-         retries: 0
-       })
-     }
-     async function ZK(rr) {
-       try {
-         if (!1 === sK || KK) return {
-           ok: !1,
-           reason: "disabled"
+       detachTransformNodeIfFound(UU, oU, yU) {
+         this.tryDetachTransformNodeInternal(UU, oU, yU)
+       }
+       gnU(UU) {
+         return this.getObjectData(UU).attachmentsVersion
+       }
+       LnU(UU) {
+         for (const oU of this.getObjectData(UU).nodes)
+           if (oU.attachedTransformNodes.length > 0) return !0;
+         return !1
+       }
+       getAttachedTransformNodes(UU, oU) {
+         return this.PVU(UU, oU).attachedTransformNodes
+       }
+       detachAllTransformNodes(UU, oU) {
+         const yU = this.PVU(UU, oU);
+ ... (19 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3467-L3470` → after: `L2510-L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2510-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2510-L2534) · [Before (L3467-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3467-L3470)

```diff
-         const tr = {
-             ...rr,
-             text: rr.text.trim(),
-             files: [...rr.files]
+         for (const VU in this.objectData) {
+           const RU = Number(VU),
+             DU = this.getObjectData(RU);
+           if (!DU.pickable) continue;
+           if (DU.cull && null === DU.parentThinObjectId) {
+             if (!this.inReach(DU, UU, oU, yU)) continue;
+             if (!this.catchUp(RU, DU)) continue
+           }
+           const kU = this.types[DU.type].typeNodes;
+           for (let yU = 0; yU < kU.length; yU++) {
+             const VU = DU.nodes[yU];
+             if (VU.UVU && null !== VU.thinInstanceId) {
+               const DU = kU[yU];
+               this.pickInstance(RU, DU.thinMeshIndex, VU.thinInstanceId, VU, UU, oU, qU)
+             }
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3472-L3478` → after: `L2536-L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2536-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2536-L2585) · [Before (L3472-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3472-L3478)

```diff
-           pr = function(rr, Lr) {
-             let {
-               kind: tr,
-               category: pr,
-               severity: sr,
-               text: Kr,
-               files: Cr
+           eId: DU
+         }
+       }
+       defineType(UU, oU, yU, qU, RU, DU, VU, kU) {
+         if (!UU) throw new Error(`Falsy type name: ${UU}`);
+         if (this.hasType(UU)) throw new Error(`Type ${UU} already defined`);
+         this.validateTypeMeshes(UU, oU);
+         let MU = 0;
+         for (const ZU of oU) {
+           const UU = ZU.thinMeshIndex;
+           if (null === UU) continue;
+           const oU = this.thinMeshes[UU],
+             yU = XU.TEMP_SPHERE_SCALE,
+             qU = XU.TEMP_SPHERE_OFFSET;
+           ZU.worldMatrix.decompose(yU, void 0, qU);
+           const RU = Math.max(Math.abs(yU.x), Math.abs(yU.y), Math.abs(yU.z)),
+ ... (34 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3480-L3489` → after: `L2587-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2587-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2587-L2600) · [Before (L3480-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3480-L3489)

```diff
-             if (!(tr in Es)) return "invalid";
-             if (!Es[tr].includes(pr)) return "badCategory";
-             if ("bug" === tr && (void 0 === sr || !Ys.includes(sr))) return "badSeverity";
-             if (Kr.length < Lr.minTextLength) return "textTooShort";
-             if (Kr.length > Lr.maxTextLength) return "textTooLong";
-             if (Cr.length > Lr.maxFiles) return "tooManyAttachments";
-             for (const br of Cr) {
-               if (!Lr.contentTypes.includes(br.type)) return "attachmentTypeNotAllowed";
-               if (br.size < 1) return "invalid";
-               if (br.size > Lr.maxFileBytes) return "attachmentTooLarge"
+           if (null !== VU) {
+             if (null !== DU.thinMeshIndex && !this.thinMeshes[DU.thinMeshIndex]) throw new Error(`Node ${RU} of type ${UU} has invalid mesh index ${DU.thinMeshIndex}`);
+             if (RU === VU) throw new Error(`Node ${RU} of type ${UU} cannot be its own parent`);
+             if (RU < VU) throw new Error(`Node ${RU} of type ${UU} is defined before parent ${VU}`);
+             if (VU < 0 || !Number.isInteger(VU)) throw new Error(`Node ${RU} of type ${UU} has invalid parent index ${VU}`);
+             if (null === (qU = oU[VU].children) || void 0 === qU || !qU.includes(RU)) throw new Error(`Node ${RU} of type ${UU} is not listed as a child of parent ${VU}`);
+             if (null !== DU.children) {
+               if (0 === DU.children.length) throw new Error(`Node ${RU} of type ${UU} has a zero-length array at index ${RU} - use null instead`);
+               for (let yU = 0; yU < DU.children.length; yU++) {
+                 const qU = DU.children[yU];
+                 if (qU < 0 || !Number.isInteger(qU) || qU >= oU.length) throw new Error(`Node ${RU} of type ${UU} has invalid child ${qU}`);
+                 const VU = DU.children[yU - 1];
+                 if (yU > 0 && qU <= VU) throw new Error(`Node ${RU} of type ${UU} has children out of order:\n${yU-1}: ${VU}\n${yU}: ${qU}`)
+               }
```

#### 84. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3491-L3511` → after: `L2602-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2602-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2602-L2809) · [Before (L3491-L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3491-L3511)

```diff
-             return null
-           }(tr, qK());
-         if (null !== pr) return {
-           ok: !1,
-           reason: "refused",
-           refusal: pr
-         };
-         const sr = tr.files.map((rr => ({
-             contentType: rr.type,
-             byteLength: rr.size
-           }))),
-           Kr = await LK(tr.game).catch((rr => (console.warn("A player report's context couldn't be read", rr), {}))),
-           Cr = {
-             kind: tr.kind,
-             category: tr.category,
-             text: tr.text,
- ... (5 more removed lines; see GitHub link above)
+           } else yU++
+         }
+         if (1 !== yU) throw new Error(`Type ${UU} has ${yU} root nodes, expected 1`)
+       }
+       updateChildEnabled(UU, oU, yU, qU) {
+         const RU = this.getObjectNode(yU, oU),
+           DU = RU.enabled && qU;
+         if (RU.UVU === DU) return;
+         RU.UVU = DU, 0 === oU && this.updateCullActive(yU), DU && RU.worldStale && this.setDirtyInternal(UU, yU, oU);
+         const VU = this.types[yU.type].typeNodes[oU];
+         if (yU.visible && !yU.cull && (null !== RU.thinInstanceId && this.thinMeshes[VU.thinMeshIndex].KJ(RU.thinInstanceId, DU), this.updateAttachmentsEnabled(RU, DU)), VU.children)
+           for (let kU of VU.children) this.updateChildEnabled(UU, kU, yU, DU)
+       }
+       cullObjects() {
+         if (0 !== this.dirtyCount) throw new Error("cullObjects called with dirty matrices - updateDirtyNodes must run first");
+         const UU = this.kC.frustumPlanes;
+ ... (192 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3513-L3514` → after: `L2811-L2960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2811-L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2811-L2960) · [Before (L3513-L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3513-L3514)

```diff
-           br = await async function(rr) {
-             const Lr = ds(rr);
+           this.flushQueue.flush()
+         } finally {
+           var UU;
+           null === (UU = this.arena) || void 0 === UU || UU.upload()
+         }
+       }
+       recordSceneStats() {
+         const UU = window.y;
+         UU && "object" === typeof UU && (UU.mat = this.kC.materials.length, UU.mesh = this.kC.meshes.length, UU.node = this.kC.transformNodes.length, UU.tex = this.kC.textures.length, UU.thin = this.thinMeshes.reduce(((UU, oU) => UU + oU.count()), 0), UU.thinEnabled = this.thinMe … [truncated]
+       }
+       pickInstance(UU, oU, yU, qU, RU, DU, VU) {
+         const kU = this.thinMeshes[oU];
+         if (!kU.getPickable()) return;
+         const MU = XU.TEMP_CANDIDATE_POS,
+           ZU = XU.TEMP_SPHERE_SCALE;
+         qU.worldMatrix.decompose(ZU, void 0, MU);
+ ... (134 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3516` → after: `L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2962) · [Before (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3516)

```diff
-               return await eK(Lr)
+               this.deleteObject(qU, UU)
```

#### 87. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3518-L3520` → after: `L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2964) · [Before (L3518-L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3518-L3520)

```diff
-               const pr = ds(rr, 0);
-               if (!(tr instanceof Ws.d) || 413 !== tr.httpCode || JSON.stringify(pr) === JSON.stringify(Lr)) throw tr;
-               return await eK(pr)
+               oU ??= yU
```

#### 88. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3522-L3524` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2966) · [Before (L3522-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3522-L3524)

```diff
-           }(Cr)
-         } catch (Lr) {
-           return aK(Lr)
+           }
```

#### 89. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3526-L3532` → after: `L2968-L2979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2968-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2968-L2979) · [Before (L3526-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3526-L3532)

```diff
-         const kr = !0 === br.attachmentsRefused,
-           Sr = kr ? [] : await BK(Array.isArray(br.uploads) ? br.uploads : [], tr.files);
-         return {
-           ok: !0,
-           reportId: String(br.reportId),
-           attachmentsFailed: Sr.length,
-           attachmentsRefused: kr
+         if (null !== oU) throw oU
+       }
+       detachAllTransformNodesInternal(UU) {
+         var oU;
+         UU.attachedTransformNodes.length = 0, null === (oU = UU.tempTransformNode) || void 0 === oU || oU.dispose(), UU.tempTransformNode = null
+       }
+       disposeAllTransformNodesInternal(UU) {
+         let oU = null;
+         for (const qU of UU.attachedTransformNodes) try {
+           qU.dispose()
+         } catch (yU) {
+           oU ??= yU
```

#### 90. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3534-L3537` → after: `L2981-L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2981-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L2981-L3000) · [Before (L3534-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3534-L3537)

```diff
-       } catch (tr) {
-         return console.warn("A player report couldn't be sent", tr instanceof Error ? tr.name : ""), {
-           ok: !1,
-           reason: "failed"
+         if (null !== oU) throw oU
+       }
+       setDirtyInternal(UU, oU, yU) {
+         this.queueDirtyObject(UU, oU);
+         const qU = oU.nodes[yU];
+         qU.dirtyQueued || (qU.dirtyQueued = !0, oU.dirtyNodeList[oU.dirtyNodeCount++] = yU), 0 === yU && (null === oU.parentThinObjectId ? this.updateCullSphere(oU) : this.reachQueue.add(this.objectData[oU.parentThinObjectId]))
+       }
+       updateCullSphere(UU) {
+         const oU = UU.nodes[0],
+           yU = this.boundingRadius(UU, this.types[UU.type]);
+         if (null === UU.parentThinObjectId) {
+           const {
+             x: qU,
+             y: RU,
+             z: DU
+           } = oU.position;
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3540-L3555` → after: `L3003-L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3003-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3003-L3054) · [Before (L3540-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3540-L3555)

```diff
-     }
-     var vK = tr(1589),
-       wK = tr(4556);
-     const xK = {
-       kind: "bug",
-       categories: {
-         bug: null,
-         feedback: null
-       },
-       severity: "minor",
-       text: "",
-       game: ""
-     };
-     let jK = xK,
-       gK = null,
-       cK = 0;
+       updateAttachmentReach(UU) {
+         const oU = XU.TEMP_REACH_TO_ROOT;
+         if (!gU.c.matInverseToRef(UU.nodes[0].worldMatrix, oU) || !Number.isFinite(oU.m[12] + oU.m[13] + oU.m[14])) return;
+         const yU = XU.TEMP_REACH_NODE,
+           qU = XU.TEMP_REACH_LOCAL,
+           RU = XU.TEMP_REACH_WORLD,
+           DU = XU.TEMP_REACH_STRETCH;
+         let VU = 0;
+         for (const MU of UU.nodes) {
+           if (0 === MU.transformReach && 0 === MU.attachedThinObjectIds.length) continue;
+           gU.c.matMulToRef(oU, MU.worldMatrix, yU);
+           const UU = yU.m;
+           if (MU.transformReach > 0) {
+             WU(UU, DU);
+             const oU = Math.max(Math.abs(DU.x), Math.abs(DU.y), Math.abs(DU.z));
+             VU = Math.max(VU, Math.hypot(UU[12], UU[13], UU[14]) + MU.transformReach * oU)
+ ... (36 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3557-L3560` → after: `L3056-L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3056-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3056-L3060) · [Before (L3557-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3557-L3560)

```diff
-     function lK() {
-       var rr;
-       const Lr = nr.userContextManager.peekCurrentUserContextOwner();
-       return null === Lr ? null : null !== (rr = Lr.signedInAccountId()) && void 0 !== rr ? rr : "guest"
+     function EU(UU, oU, yU, qU) {
+       const RU = 0 !== qU.x ? UU / qU.x : 1,
+         DU = 0 !== qU.y ? oU / qU.y : 1,
+         VU = 0 !== qU.z ? yU / qU.z : 1;
+       return Math.max(Math.abs(RU), Math.abs(DU), Math.abs(VU)) + Math.max(Math.abs(1 - RU), Math.abs(1 - DU), Math.abs(1 - VU))
```

#### 93. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3564-L3565` → after: `L3064-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3064-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3064-L3107) · [Before (L3564-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3564-L3565)

```diff
-       return rr.kind === Lr.kind && rr.categories.bug === Lr.categories.bug && rr.categories.feedback === Lr.categories.feedback && rr.severity === Lr.severity && rr.text === Lr.text && rr.game === Lr.game
-     }
+       let yU = Math.hypot(UU[0], UU[1], UU[2]),
+         qU = Math.hypot(UU[4], UU[5], UU[6]),
+         RU = Math.hypot(UU[8], UU[9], UU[10]);
+       const DU = UU[0] * UU[4] + UU[1] * UU[5] + UU[2] * UU[6],
+         VU = UU[0] * UU[8] + UU[1] * UU[9] + UU[2] * UU[10],
+         kU = UU[4] * UU[8] + UU[5] * UU[9] + UU[6] * UU[10],
+         MU = 1e-6 * (yU * yU + qU * qU + RU * RU);
+       (Math.abs(DU) > MU || Math.abs(VU) > MU || Math.abs(kU) > MU) && (yU = qU = RU = Math.sqrt(yU * yU + qU * qU + RU * RU)), oU.set(yU, qU, RU)
+     }
+     XU.TEMP_RESULT_POS = new BU.q, XU.TEMP_MODEL_POINT = new BU.q, XU.TEMP_CANDIDATE_POS = new BU.q, XU.TEMP_SPHERE_SCALE = new BU.q, XU.TEMP_SPHERE_OFFSET = new BU.q, XU.TEMP_LOCAL_RAY = new IU.g(new BU.q, new BU.q, 1), XU.TEMP_REACH_LOCAL = new BU.e, XU.TEMP_REACH_WORLD = new B … [truncated]
+     var cU = yU(40400),
+       iU = yU(40134),
+       fU = yU(40157);
+     var Uo = yU(40246),
+       oo = yU(40405),
+       yo = yU(40410),
+ ... (28 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3568-L3573` → after: `L3110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3110) · [Before (L3568-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3568-L3573)

```diff
-       const rr = lK();
-       return null !== rr && null !== gK && rr !== gK && EK(), {
-         opened: jK,
-         owner: null !== rr && void 0 !== rr ? rr : gK,
-         confirmedSends: cK
-       }
+       this.nTU = !1, this.eId = null, this.yE = null, this[ao] = !1, this[Vo] = void 0, this[ko] = void 0, this[Mo] = void 0, this[Zo] = void 0, this[wU.l] = void 0, this[no] = void 0, this[To] = void 0, this[ho] = void 0, this[Po] = void 0, this[po] = void 0
```

#### 95. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3576-L3585` → after: `L3240-L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3240-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3240-L3282) · [Before (L3576-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3576-L3585)

```diff
-     function HK(rr, Lr) {
-       jK = function(rr) {
-         let {
-           categories: Lr,
-           text: tr,
-           game: pr
-         } = rr;
-         return null === Lr.bug && null === Lr.feedback && "" === tr && "" === pr
-       }(rr) ? xK : rr, gK = null !== Lr && void 0 !== Lr ? Lr : lK()
-     }
+     function so(UU) {
+       var oU = UU.pTU;
+       UU.wm && oU && oU.metadata.ZnU(oU.isEnabled() && mU(UU.Lh))
+     }
+     Co.prototype.o5 = function(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       if (UU.metadata || (UU.metadata = new this.Lh.bT.nC), UU.metadata[ao]) this.fyU(UU, !0);
+       else {
+         UU.metadata[ao] = !0;
+         var yU = oU || UU.w6 || UU.VnU ? null : this.wm?.SyU;
+         yU ? (UU.metadata[po] = !0, yU.add(UU)) : (Uo.e.R7(UU) || this.SZU.vVU(UU, !1, UU.position.LVU()), Uo.e.vVU(this, UU)), UU.metadata[ro] = UU.fW.add((() => {
+           ! function(UU, oU) {
+             oU.metadata[po] ? (UU.wm?.SyU?.remove(oU), oU.metadata[po] = !1) : Uo.e.R7(oU) || UU.SZU.B3(oU);
+             oU.metadata[ao] = !1
+           }(this, UU), UU.metadata[ro] = null
+         }))
+ ... (27 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3587-L3588` → after: `L3284-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3284-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3284-L3285) · [Before (L3587-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3587-L3588)

```diff
-     function EK() {
-       jK = xK, gK = null
+     function Oo(UU) {
+       return !!(UU.parent || UU.cRU || UU.infiniteDistance || "__root__" === UU.name)
```

#### 97. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3627` → after: `L3289-L3296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3289-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3289-L3296) · [Before (L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3627)

```diff
-       return rr.contentTypes.some((rr => rr.startsWith("video/")))
+       (0, yo.m)(UU), UU.iZU.uZU(UU);
+       var oU = UU.Lh.camera.moU(),
+         yU = UU.Lh.RP,
+         qU = Math.floor(oU[0] + yU[0]),
+         RU = Math.floor(oU[1] + yU[1]),
+         DU = Math.floor(oU[2] + yU[2]),
+         VU = UU.Lh.JF(qU, RU, DU);
+       Go(UU, VU)
```

#### 98. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3630-L3634` → after: `L3299-L3387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3299-L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3299-L3387) · [Before (L3630-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3630-L3634)

```diff
-     function WK(rr) {
-       return {
-         min: String(rr.minTextLength),
-         max: String(rr.maxFiles),
-         size: String(Math.floor(rr.maxFileBytes / TK))
+     function Go(UU, oU) {
+       var yU = UU.Lh.MJ.cameraTint;
+       yU && Array.isArray(yU) && yU.length >= 4 ? UU.aTU = !0 : UU.aTU && (UU.aTU = !1, UU.yVU = -1);
+       const qU = oU !== UU.yVU;
+       if (!UU.aTU && qU && 0 !== oU) {
+         const qU = UU.Lh.KT.CyU(oU, 0);
+         if (qU) {
+           const oU = UU.Lh.KT.Am(qU),
+             RU = oU.color,
+             DU = oU.alpha;
+           RU && DU && DU < 1 && (yU = [RU[0], RU[1], RU[2], DU])
+         }
+       }
+       UU.yVU = oU, (qU || UU.aTU) && (yU ? (! function(UU, oU) {
+         const {
+           emissiveColor: yU,
+ ... (73 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3649` → after: `L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3409) · [Before (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3649)

```diff
-       return "attachmentTypeNotAllowed" !== rr || JK(Lr) ? PK[rr] : "feedback:fileTypeImages"
+       return [Math.cos(oU) * Math.sin(UU), -Math.sin(oU), Math.cos(oU) * Math.cos(UU)]
```

#### 100. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3662-L3668` → after: `L3413-L3523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3413-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3413-L3523) · [Before (L3662-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3662-L3668)

```diff
-       var Lr;
-       const tr = null === (Lr = /\.([a-z0-9]+)$/i.exec(rr.name)) || void 0 === Lr ? void 0 : Lr[1].toLowerCase(),
-         pr = "" === rr.type && void 0 !== tr ? AK[tr] : void 0;
-       return void 0 === pr ? rr : new File([rr], rr.name, {
-         type: pr,
-         lastModified: rr.lastModified
-       })
+       const oU = UU[0],
+         yU = UU[1],
+         qU = UU[2],
+         RU = Math.atan2(oU, qU),
+         DU = Math.sqrt(oU * oU + qU * qU);
+       return {
+         PT: RU,
+         rDU: Math.atan2(-yU, DU)
+       }
+     }
+     yU.d(oU, {
+       c: () => qU,
+       e: () => RU
+     })
+   },
+   41339: (UU, oU, yU) => {
+ ... (95 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3671-L3672` → after: `L3526-L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3526-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3526-L3527) · [Before (L3671-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3671-L3672)

```diff
-     function IK(rr, Lr) {
-       return rr.contentTypes.some((rr => rr === Lr))
+     function PU(UU, oU, yU, qU) {
+       return UU.find((UU => UU.i === oU && UU.j === yU && UU.k === qU))
```

#### 102. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3675-L3758` → after: `L3530-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3530-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3530-L3531) · [Before (L3675-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3675-L3758)

```diff
-     function XK(rr) {
-       let {
-         files: Lr,
-         onChange: tr,
-         limits: sr,
-         disabled: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, kr.z)(), Sr = (0, pr.useRef)(null), [Nr, qr] = (0, pr.useState)(null), Br = WK(sr);
-       return (0, yr.jsxs)("div", {
-         className: "PlayerFeedbackAttachments",
-         children: [(0, yr.jsxs)("div", {
-           className: "PlayerFeedbackAttachRow",
-           children: [(0, yr.jsxs)("div", {
-             className: "PlayerFeedbackHint",
- ... (68 more removed lines; see GitHub link above)
+     function pU(UU, oU, yU) {
+       for (var qU = 0; qU < UU.length; qU++) yU(oU.i + UU[qU][0], oU.j + UU[qU][1], oU.k + UU[qU][2])
```

#### 103. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3761-L3762` → after: `L3534-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3534-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3534-L3539) · [Before (L3761-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3761-L3762)

```diff
-     function MK(rr, Lr) {
-       return rr.attachmentsRefused && Lr > 0 ? "feedback:sentWithoutAttachments" : rr.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
+     function mU(UU, oU, yU, qU, RU) {
+       for (var DU = 0; DU < 3; DU++) {
+         var VU = 1 === DU ? 1 : 0,
+           kU = yU[VU] - qU[VU] * RU;
+         UU.min[DU] = Math.ceil((oU[DU] - kU) / RU), UU.max[DU] = Math.floor((oU[DU] + kU) / RU)
+       }
```

#### 104. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3765-L3813` → after: `L3542-L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3542-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3542-L3638) · [Before (L3765-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3765-L3813)

```diff
-     function hK(rr) {
-       let {
-         close: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, kr.z)(), {
-         gameState: sr
-       } = (0, Er.q)(["gameState"]), Kr = qK(), [Cr] = (0, pr.useState)(uK), {
-         opened: br
-       } = Cr, [Sr, Rr] = (0, pr.useState)(br.kind), [Nr, qr] = (0, pr.useState)(br.categories), [Br, ar] = (0, pr.useState)(br.severity), [er, Zr] = (0, pr.useState)(br.text), [vr, wr] = (0, pr.useState)(br.game), [xr, gr] = (0, pr.useState)([]), [cr, lr] = (0, pr.useState)(!1),  … [truncated]
-       ir.current = {
-         kind: Sr,
-         categories: Nr,
-         severity: Br,
-         text: er,
- ... (33 more removed lines; see GitHub link above)
+     function CU(UU, oU, yU, qU) {
+       return oU >= UU.min[0] && oU <= UU.max[0] && yU >= UU.min[1] && yU <= UU.max[1] && qU >= UU.min[2] && qU <= UU.max[2]
+     }
+ 
+     function wU(UU, oU, yU) {
+       UU.empty();
+       for (var qU = 0; qU <= oU[0]; qU++)
+         for (var RU = 0; RU <= qU; RU++)
+           for (var DU = 0; DU <= oU[1]; DU++) yU(qU, DU, RU) && UU.add(qU, DU, RU)
+     }
+     var KU = {
+       rT: 32,
+       RJ: [2, 2],
+       mI: [3, 3],
+       aRU: !1,
+       ADU: !1,
+ ... (81 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3815` → after: `L3640-L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3640-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3640-L3647) · [Before (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3815)

```diff
-             sr = await ZK(tr)
+             hU.pm(yU, RU, DU)
+           } finally {
+             PU !== yU && TU.release(hU.MP === yU ? PU : yU)
+           }
+         } else {
+           var pU = UU.aT;
+           try {
+             hU = new VU.d(UU.Lh, oU, kU, MU, ZU, pU, yU, qU, RU, DU)
```

#### 106. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3817-L3832` → after: `L3649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3649) · [Before (L3817-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3817-L3832)

```diff
-             console.warn("The feedback form's report threw", kr), sr = {
-               ok: !1,
-               reason: "failed"
-             }
-           }
-           if (!0 === sr.ok) return cK++, fK(jK, pr) && EK(), jt.g.showMessage({
-             translationKey: MK(sr, xr.length)
-           }), void Lr();
-           if (!Yr.current) {
-             const rr = "disabled" === sr.reason ? "feedback:disabled" : function(rr) {
-               const Lr = lK();
-               return fK(jK, rr) && (null === Lr || null === gK || Lr === gK)
-             }(pr) ? "feedback:failedKept" : "feedback:failed";
-             return void jt.g.showMessage({
-               translationKey: rr
-             })
+             throw TU.release(yU), mU
```

#### 107. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3834-L3843` → after: `L3651-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3651-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3651-L3661) · [Before (L3834-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3834-L3843)

```diff
-           const br = function(rr, Lr) {
-             switch (rr.reason) {
-               case "rateLimited":
-                 return "feedback:rateLimited";
-               case "disabled":
-                 return "feedback:disabled";
-               case "refused":
-                 return oK(rr.refusal, Lr);
-               default:
-                 return "feedback:failed"
+           UU.zm.zN(kU, MU, ZU, hU), TU.lH(kU, MU, ZU, yU), UU.Lh.bT.QTU(hU), UU.emit("chunkAdded", hU)
+         }(function(UU, oU, yU, qU) {
+           var RU = oU + "|" + qU,
+             DU = UU.YhU.get(RU);
+           (void 0 === DU || yU > DU) && UU.YhU.set(RU, yU)
+         })(UU, kU, MU, ZU), hU.Hp && function(UU, oU) {
+           for (var [yU, qU, RU] of gU) {
+             var DU = UU.zm.gm(oU.i + yU, oU.j + qU, oU.k + RU);
+             if (DU && !DU.Hp) {
+               var VU = yU + qU + RU < 0 ? oU : DU;
+               VU.xm = !0, VU.Im = !0
```

#### 108. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3845-L3970` → after: `L3663-L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3663-L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3663-L3694) · [Before (L3845-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3845-L3970)

```diff
-           }(sr, Kr);
-           Fr.current = !1, lr(!1), Hr(br)
-         }, dr = nr ? us.map((rr => ({
-           value: rr,
-           label: tr(FK[rr])
-         }))) : Hs.map((rr => ({
-           value: rr,
-           label: tr(iK[rr])
-         })));
-       return (0, yr.jsxs)(vK.e, {
-         className: "PlayerFeedbackForm",
-         title: "feedback:title",
-         confirm: {
-           text: "feedback:send",
-           onClick: () => {
-             Ar()
- ... (110 more removed lines; see GitHub link above)
+           }
+         }(UU, hU);
+         vU(UU, hU), WU(UU, kU, MU, ZU, hU), UU.lhU.size > 0 && UU.lhU.delete(kU + "|" + MU + "|" + ZU) && hU.YH(hU.Hp);
+         return Uo("HT"), !0
+       }(this, UU, oU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VU.g, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null)
+     }, FU.prototype.pC = function(UU, oU, yU) {
+       var [qU, RU, DU, VU] = eU(UU);
+       if (VU !== this.Lh.vqU) return !1;
+       var kU = this.zm.gm(qU, RU, DU);
+       return !!kU && (this.Lh.iG.PC(kU, oU, yU), !0)
+     }, FU.prototype.JI = function() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2,
+         oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       var yU = Array.isArray(UU) ? UU : [UU, UU],
+         qU = Array.isArray(oU) ? oU : [oU, oU];
+       qU[0] < yU[0] + 1 && (qU[0] = yU[0] + 1), qU[1] < yU[1] + 1 && (qU[1] = yU[1] + 1), this.uL = yU, this.aZU = qU, this.nhU = cU(yU[0], yU[1]), this.ThU = cU(qU[0], qU[1]), wU(this.dTU, yU, this.nhU), XU(this, this.dTU, 0, 0, 0, !0), this.shU.qhU(yU, 1, cU), XU(this, this.shU … [truncated]
+ ... (16 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3973-L3983` → after: `L3726-L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3726-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3726-L3728) · [Before (L3973-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3973-L3983)

```diff
-     function mK() {
-       const [rr, Lr] = (0, pr.useState)(NK);
-       return (0, pr.useEffect)((() => {
-         const rr = () => {
-           Lr(NK())
-         };
-         return rr(), tr = rr, kK.add(tr), () => {
-           kK.delete(tr)
-         };
-         var tr
-       }), []), rr
+     function sU(UU, oU, yU, qU) {
+       let [RU, DU, VU, kU, MU, ZU] = qU;
+       return UU >= RU && oU >= DU && yU >= VU && UU <= kU && oU <= MU && yU <= ZU
```

#### 110. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L3986-L4002` → after: `L3731-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3731-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3731-L3738) · [Before (L3986-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L3986-L4002)

```diff
-     function GK() {
-       ! function() {
-         try {
-           ls = cs()
-         } catch (rr) {
-           ls = null, console.warn("The player report's viewport wasn't read", rr)
-         }
-       }(), eL.NotificationProvider.showCustomPopup({
-         body: rr => (0, yr.jsx)(hK, {
-           close: rr
-         }),
-         middleScreenPopupClassName: "PlayerFeedbackPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         aboveTouchKeyboard: !0,
-         unlockPointerKey: "playerFeedbackForm"
- ... (1 more removed lines; see GitHub link above)
+     function rU(UU, oU, yU, qU, RU, DU, VU, kU) {
+       if (!RU && 0 === kU.length) return !1;
+       if (DU.has(qU)) return !1;
+       for (const MU of VU)
+         if (sU(UU, oU, yU, MU)) return !1;
+       for (const MU of kU)
+         if (sU(UU, oU, yU, MU)) return !0;
+       return RU || !1
```

#### 111. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4009-L4010` → after: `L3741-L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3741-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3741-L3749) · [Before (L4009-L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4009-L4010)

```diff
-     function zK(rr) {
-       return rr ? "general" : "account"
+     function aU(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU) {
+       const TU = `${UU}|${oU}|${yU}`;
+       if (RU.has(TU)) return nU;
+       if (DU.has(TU)) return !nU;
+       for (const hU of MU)
+         if (sU(UU, oU, yU, hU)) return nU;
+       for (const hU of ZU)
+         if (sU(UU, oU, yU, hU)) return !nU;
+       return VU.has(qU) ? nU : (kU.has(qU), !nU)
```

#### 112. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4012-L4054` → after: `L3751-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3751-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3751-L3789) · [Before (L4012-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4012-L4054)

```diff
-     const UK = new Map,
-       rC = (0, pr.memo)((function(rr) {
-         let {
-           show: Lr,
-           setBeforeResumeCallback: tr
-         } = rr;
-         (0, xr.d)();
-         const {
-           gameState: sr,
-           openSettingsCategory: Kr
-         } = (0, Er.q)(["gameState", "openSettingsCategory"]), {
-           userContext: Cr
-         } = (0, vr.b)(), {
-           t: Sr
-         } = (0, kr.z)(), Nr = (0, Zr.c)(), qr = function() {
-           if (mK()) return {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function OU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.Lh.entities.SF(UU.Lh.zW);
+       var [yU, qU, RU] = oU;
+       return UU.FVU(Math.floor(yU), Math.floor(qU), Math.floor(RU))
+     }
+     FU.prototype.RRU = function(UU, oU, yU) {
+       return this.Lh.MJ.canChange ? aU(UU, oU, yU, this.bUU(UU, oU, yU), this.gDU, this.zDU, this.LDU, this.vDU, this.IDU, this.tDU, !1) : aU(UU, oU, yU, this.bUU(UU, oU, yU), this.zDU, this.gDU, this.vDU, this.LDU, this.tDU, this.IDU, !0)
+     }, FU.prototype.NT = function() {
+       var UU = performance.now(),
+         oU = this.Lh.entities.SF(this.Lh.zW),
+         [yU, qU, RU] = OU(this, oU),
+         DU = this.PhU;
+       if ((yU !== DU[0] || qU !== DU[1] || RU !== DU[2]) && (this.emit("playerEnteredChunk", yU, qU, RU), this.PhU = [yU, qU, RU], this.phU = 0, this.vhU()), this.ehU.size > 0 && function(UU, oU) {
+           var yU = !1;
+           UU.ehU.forEach(((qU, RU) => {
+ ... (23 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4056-L4108` → after: `L3791-L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3791-L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3791-L3865) · [Before (L4056-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4056-L4108)

```diff
-         }));
-         (0, yt.d)("toggleFullCoordinateOverlay", (() => {
-           const rr = Gt("showCoordinates") && Gt("showChunkCoordinates") && Gt("showFPS");
-           Qt("showCoordinates", !rr), Qt("showChunkCoordinates", !rr), Qt("showFPS", !rr), Nr()
-         })), (0, yt.d)("updatedChunkLoadDist", (() => {
-           Nr()
-         })), (0, pr.useEffect)((() => {
-           if (Yr(null), null === Er.d.get("openSettingsCategory")) {
-             const rr = (0, bs.j)() ? UK.get(ar) : void 0;
-             ur(rr && or.includes(rr) ? rr : zK(ar))
-           }
-         }), [Lr]), (0, pr.useEffect)((() => {
-           if (Lr && Wr.current) return function(rr) {
-             if (Rs) return () => {};
-             let Lr = null,
-               tr = null;
- ... (37 more removed lines; see GitHub link above)
+           UU.ChU = UU.ChU % MU.length, nU && XU(UU, DU, oU, yU, qU)
+         }(this, yU, qU, RU), fU("remQueue"), function(UU, oU, yU, qU) {
+           var RU = UU.UDU;
+           if (RU.count() >= JU) return;
+           for (var DU = UU.shU, VU = DU.eC, kU = 0; kU < VU.length && RU.count() < JU; kU++) {
+             var MU = VU[kU];
+             MU.eZU = GU(UU, DU.jTU.pT, MU.eZU, MU.i, MU.j, MU.k, DU.uTU)
+           }
+           RU.count() < JU && (UU.phU = GU(UU, UU.dTU.pT, UU.phU, oU, yU, qU, null));
+           DU.VhU(RU, EU, oU, yU, qU)
+         }(this, yU, qU, RU), fU("addQueue")), this.Lh.iG.Sm(), this.khU > 0) this.khU--;
+       else {
+         var VU = performance.now();
+         ! function(UU) {
+           var oU = 10,
+             yU = UU.yDU.count() + UU.qDU.count() + UU.RDU.count();
+ ... (59 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4110-L4217` → after: `L3867-L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3867-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3867-L3874) · [Before (L4110-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4110-L4217)

```diff
-         function Ar() {
-           Er.d.set({
-             openEverythingMenuName: null
-           })
-         }
-         return (0, pr.useEffect)((() => {
-           tr((() => Or))
-         }), [Or, tr]), (0, yr.jsxs)("div", {
-           className: "SettingsMenu Menu",
-           style: Lr ? {} : {
-             display: "none"
-           },
-           children: [(0, yr.jsx)(er, {
-             columnRef: Wr,
-             shown: Lr,
-             items: or.map((rr => {
- ... (92 more removed lines; see GitHub link above)
+     function AU(UU, oU, yU, qU) {
+       var RU = UU.wC.iN(oU, yU, qU);
+       if (RU) {
+         var [DU, VU, kU] = RU;
+         DU === oU && VU === yU && kU === qU || (UU.UDU.remove(DU, VU, kU), UU.oDU.remove(DU, VU, kU), UU.um.remove(DU, VU, kU), LU(UU, DU, VU, kU))
+       }
+     }
+     var HU = 50;
```

#### 115. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4220-L4263` → after: `L3877-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3877-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3877-L3895) · [Before (L4220-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4220-L4263)

```diff
-       var Lr, tr, sr;
-       let {
-         show: Kr
-       } = rr;
-       const {
-         userContext: Cr
-       } = (0, vr.b)(), br = (0, Qr.usePurchasesAllowed)(), kr = (0, pr.useRef)(null);
-       var Sr, Rr;
-       Cr !== nr.NULL_USER_CONTEXT && (null === (Lr = kr.current) || void 0 === Lr ? void 0 : Lr.whamm) !== Cr.whamm && (kr.current = {
-         whamm: Cr.whamm,
-         mountKey: (null !== (Sr = null === (Rr = kr.current) || void 0 === Rr ? void 0 : Rr.mountKey) && void 0 !== Sr ? Sr : -1) + 1
-       });
-       const [Nr, qr] = (0, pr.useState)("characters");
-       if ((0, yt.d)(CC, qr), !Kr) return null;
-       const Br = null !== (0, tC.f)(Date.now()),
-         ar = Cr.getOwnedCosmeticPacks(),
- ... (28 more removed lines; see GitHub link above)
+       var oU = UU.UDU;
+       if (oU.JT()) return !0;
+       var yU = UU.oDU.count(),
+         qU = UU.yDU.count();
+       if (yU >= UU.vRU) return !0;
+       if (qU >= UU.tRU) return !0;
+       var [RU, DU, VU] = oU.pop();
+       return function(UU, oU, yU, qU) {
+         var RU = UU.aT,
+           DU = UU.Cm.LhU(),
+           VU = UU.Lh.vqU,
+           kU = [oU, yU, qU, VU].join("|"),
+           MU = oU * RU,
+           ZU = yU * RU,
+           nU = qU * RU,
+           TU = UU.oDU.iN(oU, yU, qU);
+ ... (3 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4266-L4273` → after: `L3898-L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3898-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3898-L3902) · [Before (L4266-L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4266-L4273)

```diff
-     function kC() {
-       const {
-         t: rr
-       } = (0, kr.z)();
-       return (0, yr.jsx)("div", {
-         className: "CharacterCustomisationNoWebGl SmallTextBold",
-         children: rr((0, sC.e)((0, sC.b)()))
-       })
+     function xU(UU) {
+       var oU = UU.um;
+       if (oU.JT() && (oU = UU.dm), oU.JT()) return !0;
+       var [yU, qU, RU] = oU.pop();
+       return LU(UU, yU, qU, RU), oU.JT()
```

#### 117. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4288-L4339` → after: `L3905-L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3905-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3905-L3918) · [Before (L4288-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4288-L4339)

```diff
-     function jC(rr) {
-       let {
-         item: Lr,
-         size: tr
-       } = rr;
-       const {
-         image: pr,
-         schematicId: sr,
-         imageColour: Kr
-       } = Lr;
-       if (sr) return (0, yr.jsx)("div", {
-         className: "ShopSchematic",
-         style: tr && {
-           width: `${tr.width}rem`,
-           height: `${tr.height}rem`
-         },
- ... (36 more removed lines; see GitHub link above)
+     function NU(UU, oU) {
+       var yU = UU.RDU.pT,
+         qU = yU.length > 0 ? yU[yU.length - 1] : null,
+         RU = qU ? UU.zm.gm(qU[0], qU[1], qU[2]) : null;
+       if (UU.Lh.iG.Qm(!(RU && RU.Pm))) return !0;
+       var DU = UU.RDU;
+       if (DU.JT() && (DU = UU.qDU), DU.JT() && !oU && (DU = UU.yDU), DU.JT()) return !0;
+       var [VU, kU, MU] = DU.pop();
+       if (!UU.dm.includes(VU, kU, MU)) {
+         var ZU = UU.zm.gm(VU, kU, MU);
+         ZU && function(UU, oU) {
+           zU(UU, oU.i, oU.j, oU.k), oU.Ix(), Uo("mesh")
+         }(UU, ZU)
+       }
```

#### 118. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4342-L4362` → after: `L3921-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3921-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3921-L3922) · [Before (L4342-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4342-L4362)

```diff
-     function gC(rr) {
-       let {
-         image: Lr,
-         width: tr
-       } = rr;
-       const {
-         gameNameWithVariation: pr
-       } = (0, st.i)("connectedGame"), sr = Lr.endsWith(".jpg");
-       return (0, yr.jsx)("img", {
-         className: Cr()({
-           ShopPixelImage: !sr
-         }),
-         style: void 0 === tr ? void 0 : {
-           width: `${sr?1.6*tr:tr}rem`,
-           height: "auto",
-           fontSize: "1.25rem"
- ... (5 more removed lines; see GitHub link above)
+     function zU(UU, oU, yU, qU) {
+       UU.yDU.remove(oU, yU, qU), UU.qDU.remove(oU, yU, qU), UU.RDU.remove(oU, yU, qU)
```

#### 119. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4385-L4394` → after: `L3925-L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3925-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3925-L3936) · [Before (L4385-L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4385-L4394)

```diff
-     function iC(rr) {
-       for (const {
-           threshold: Lr,
-           suffix: tr
-         }
-         of FC)
-         if (rr >= Lr) {
-           const pr = rr / Lr;
-           return pr >= 100 ? `${Math.floor(pr)}${tr}` : pr >= 10 ? `${pr.toFixed(1).replace(/\.0$/,"")}${tr}` : `${pr.toFixed(2).replace(/\.?0+$/,"")}${tr}`
-         } return String(rr)
+     function vU(UU, oU, yU) {
+       if (!oU.xm && !oU.UH) return !1;
+       if (UU.RDU.includes(oU.i, oU.j, oU.k)) return !1;
+       if (yU) return UU.yDU.remove(oU.i, oU.j, oU.k), UU.qDU.remove(oU.i, oU.j, oU.k), UU.RDU.add(oU.i, oU.j, oU.k), !0;
+       if (UU.yDU.includes(oU.i, oU.j, oU.k)) return !1;
+       if (UU.qDU.includes(oU.i, oU.j, oU.k)) return !1;
+       var qU = 26 === oU.DH ? UU.qDU : UU.yDU;
+       if (qU.add(oU.i, oU.j, oU.k), UU.mhU++, UU.mhU > 20) {
+         var [RU, DU, VU] = OU(UU);
+         UU.shU.VhU(qU, EU, RU, DU, VU), UU.mhU = 0
+       }
+       return !0
```

#### 120. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4418-L4433` → after: `L3939-L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3939-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3939-L3940) · [Before (L4418-L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4418-L4433)

```diff
-     function TC(rr) {
-       let {
-         amount: Lr,
-         exact: tr = !1,
-         className: pr
-       } = rr;
-       return (0, yr.jsxs)("span", {
-         className: Cr()("SmpGold", pr),
-         children: [(0, yr.jsx)("span", {
-           className: "SmpCoin",
-           children: (0, yr.jsx)(wC.b, {
-             itemName: "Gold Coin",
-             amount: 0
-           })
-         }), tr ? Lr.toLocaleString("en-US") : iC(Lr)]
-       })
+     function tU(UU, oU) {
+       return UU.Cm.release(oU), !1
```

#### 121. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4436-L4457` → after: `L3955-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3955-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3955-L3971) · [Before (L4436-L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4436-L4457)

```diff
-     function JC(rr) {
-       let {
-         count: Lr = 5,
-         grid: tr = !1
-       } = rr;
-       return (0, yr.jsx)("div", {
-         className: tr ? "SmpCardGrid" : "SmpList",
-         "aria-hidden": "true",
-         children: Array.from({
-           length: Lr
-         }, ((rr, Lr) => (0, yr.jsxs)("div", {
-           className: Cr()(tr ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
-           children: [(0, yr.jsx)("div", {
-             className: Cr()("SmpSlot", tr ? "SmpSlot-big" : "SmpSlot-normal")
-           }), (0, yr.jsxs)("div", {
-             className: "SmpRowText",
- ... (6 more removed lines; see GitHub link above)
+     function LU(UU, oU, yU, qU) {
+       var RU = UU.zm.gm(oU, yU, qU);
+       if (RU) {
+         var DU = RU.MP;
+         UU.emit("chunkBeingRemoved", RU.ip, RU.MP, RU.fY), UU.Lh.bT.ATU(RU), RU.dispose(), UU.Cm.release(DU), Uo("dispose"), WU(UU, oU, yU, qU, null)
+       }
+       UU.zm.vN(oU, yU, qU), UU.wC.remove(oU, yU, qU), UU.lhU.size > 0 && UU.lhU.delete(oU + "|" + yU + "|" + qU), UU.dm.remove(oU, yU, qU), zU(UU, oU, yU, qU),
+         function(UU, oU, yU, qU) {
+           var RU = oU + "|" + qU,
+             DU = UU.YhU.get(RU);
+           if (void 0 === DU) return;
+           if (yU < DU) return;
+           var VU = null;
+           UU.wC.pT.forEach((function(UU) {
+             UU[0] === oU && UU[2] === qU && UU[1] !== yU && (null === VU || UU[1] > VU) && (VU = UU[1])
+           })), null !== VU ? UU.YhU.set(RU, VU) : UU.YhU.delete(RU)
+ ... (1 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4460-L4472` → after: `L3974-L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3974-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3974-L3975) · [Before (L4460-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4460-L4472)

```diff
-     function WC(rr) {
-       let {
-         title: Lr,
-         children: tr
-       } = rr;
-       return (0, yr.jsxs)("div", {
-         className: "SmpEmpty",
-         children: [(0, yr.jsx)("b", {
-           children: Lr
-         }), tr && (0, yr.jsx)("small", {
-           children: tr
-         })]
-       })
+     function IU(UU, oU, yU) {
+       return [this.ahU(UU), this.ahU(oU), this.ahU(yU)]
```

#### 123. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4475-L4486` → after: `L3978-L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3978-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3978-L3979) · [Before (L4475-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4475-L4486)

```diff
-     function PC(rr) {
-       let {
-         entry: Lr
-       } = rr;
-       return (0, yr.jsx)(WC, {
-         title: (0, yr.jsx)(cC.c, {
-           text: Lr.item.customTitle
-         }),
-         children: (0, yr.jsx)(cC.c, {
-           text: Lr.item.description
-         })
-       })
+     function BU(UU, oU, yU) {
+       return [this.OhU(UU), this.OhU(oU), this.OhU(yU)]
```

#### 124. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4490-L4494` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3983) · [Before (L4490-L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4490-L4494)

```diff
-       return (0, yr.jsx)(wK.b, {
-         ...rr,
-         className: Cr()("SmpChoice", rr.className),
-         reselectable: !0
-       })
+       return 0 | Math.floor(UU / this.aT)
```

#### 125. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4497-L4501` → after: `L3986-L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3986-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3986-L3989) · [Before (L4497-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4497-L4501)

```diff
-     function OC() {
-       return (0, yr.jsx)("span", {
-         className: "SmpLoader",
-         children: (0, yr.jsx)(ur.e, {})
-       })
+     function SU(UU) {
+       var oU = this.aT,
+         yU = UU % oU | 0;
+       return yU < 0 && (yU += oU), yU
```

#### 126. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4505-L4581` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3993) · [Before (L4505-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4505-L4581)

```diff
-       let {
-         value: Lr,
-         onChange: tr,
-         min: sr = 1,
-         max: Kr,
-         step: Cr = 1,
-         label: br
-       } = rr;
-       const kr = (0, pr.useRef)(null),
-         Sr = (0, pr.useRef)(Lr);
-       Sr.current = Lr;
-       const [Rr, Nr] = (0, pr.useState)(null), qr = rr => Math.max(sr, Math.min(Kr, Math.floor(rr))), Br = rr => {
-         const Lr = Sr.current,
-           pr = "function" === typeof Cr ? Cr(Lr, rr) : Cr,
-           sr = qr(Lr + pr * rr);
-         Sr.current = sr, tr(sr)
- ... (61 more removed lines; see GitHub link above)
+       return UU >> this.JhU
```

#### 127. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4585` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L3997) · [Before (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4585)

```diff
-       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, rr))) - 1))
+       return UU & this.GhU
```

#### 128. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4594-L4596` → after: `L4000-L4017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4000-L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4000-L4017) · [Before (L4594-L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4594-L4596)

```diff
-     function mC(rr, Lr) {
-       var tr;
-       return Lr && (null === (tr = rr[Lr]) || void 0 === tr ? void 0 : tr.smp) || null
+     function XU(UU, oU, yU, qU, RU) {
+       let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       void 0 === yU && ([yU, qU, RU] = OU(UU)), oU.lL(((UU, oU, DU) => EU(yU - UU, qU - oU, RU - DU)), DU)
+     }
+     var EU = (UU, oU, yU) => UU * UU + oU * oU + yU * yU;
+ 
+     function WU(UU, oU, yU, qU, RU) {
+       for (var DU = !RU || RU && !RU.Hp, VU = -1; VU <= 1; VU++)
+         for (var kU = -1; kU <= 1; kU++)
+           for (var MU = -1; MU <= 1; MU++)
+             if (0 !== (VU | kU | MU)) {
+               var ZU = UU.zm.gm(oU + VU, yU + kU, qU + MU);
+               if (ZU) {
+                 DU && (ZU.xm = !0, ZU.Im = !0, UU.Lh.iG.Tm(ZU)), RU && !RU.zp.get(VU, kU, MU) && (RU.DH++, RU.zp.set(VU, kU, MU, ZU));
+                 var nU = ZU.zp.get(-VU, -kU, -MU);
+                 RU && !nU && (ZU.DH++, ZU.zp.set(-VU, -kU, -MU, RU), 26 === ZU.DH && vU(UU, ZU)), !RU && nU && (ZU.DH--, ZU.zp.set(-VU, -kU, -MU, null))
+ ... (2 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4600-L4608` → after: `L4021-L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4021-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4021-L4025) · [Before (L4600-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4600-L4608)

```diff
-       const tr = [];
-       for (const sr of (0, YC.o)(rr)) {
-         var pr;
-         const Kr = rr[sr];
-         (null === (pr = Kr.smp) || void 0 === pr ? void 0 : pr.kind) === Lr && tr.push({
-           key: sr,
-           item: Kr,
-           meta: Kr.smp
-         })
+       var yU = UU * UU,
+         qU = oU * oU;
+       return UU === oU ? (UU, oU, qU) => UU * UU + oU * oU + qU * qU <= yU : UU > oU ? (UU, qU, RU) => !(Math.abs(qU) > oU) && UU * UU + qU * qU + RU * RU <= yU : (UU, oU, RU) => {
+         var DU = UU * UU + RU * RU;
+         return !(DU > yU) && DU + oU * oU <= qU
```

#### 130. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4613` → after: `L4029-L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4029-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4029-L4076) · [Before (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4613)

```diff
-     function QC(rr, Lr) {
+     function iU(UU, oU, yU, qU) {
+       var RU = 0,
+         DU = 0,
+         VU = 0,
+         kU = 0,
+         MU = [];
+       yU.forEach((oU => {
+         var yU = UU.zm.gm(oU[0], oU[1], oU[2]);
+         yU && (VU++, MU.push(yU.mC), yU.Gp && RU++, yU.Hp && DU++, 26 === yU.DH && kU++)
+       }));
+       var ZU = yU.length.toString().padEnd(8);
+       if (ZU += ("exist: " + VU).padEnd(12), ZU += ("full: " + RU).padEnd(12), ZU += ("empty: " + DU).padEnd(12), ZU += ("surr: " + kU).padEnd(12), qU) {
+         var nU = MU.reduce(((UU, oU) => UU + oU), 0),
+           TU = MU.reduce(((UU, oU) => Math.max(UU, oU)), 0),
+           hU = MU.reduce(((UU, oU) => Math.min(UU, oU)), 0);
+         ZU += "times meshed: avg " + (nU / VU).toFixed(2), ZU += "  max " + TU, ZU += "  min " + hU
+ ... (32 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4615` → after: `L4078-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4078-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4078-L4115) · [Before (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4615)

```diff
-       return null !== (tr = GC(rr, Lr)[0]) && void 0 !== tr ? tr : null
+       const {
+         isTouchScreen: oU,
+         clientEscMenuOptions: yU,
+         scriptedCameraFacing: DU,
+         crosshairShownOverride: mU,
+         crosshairGameView: wU
+       } = (0, kU.q)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), KU = (0, MU.g)("gunshotOrigin"), FU = (0, qU.useRef)(null), eU = (0, qU.useRef)(!1), [lU, rU] = (0, qU.useState)(CU);
+       (0, RU.i)("cameraZoomSet", rU), (0, qU.useEffect)((() => {
+         rU(CU())
+       }), []);
+       const aU = (0, VU.i)("heldItemAim"),
+         JU = aU.gun,
+         GU = (0, PU.d)(),
+         YU = (0, qU.useRef)(GU);
+       YU.current = GU;
+       const [QU, AU] = (0, qU.useState)(!1);
+ ... (22 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4617-L4620` → after: `L4117-L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4117-L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4117-L4118) · [Before (L4617-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4617-L4620)

```diff
-     const VC = "50% 0% 50% 0%",
-       zC = [{
-         divisor: 864e5,
-         suffix: "d"
+     const wU = [{
+         current: null
```

#### 133. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4622-L4623` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4120) · [Before (L4622-L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4622-L4623)

```diff
-         divisor: 36e5,
-         suffix: "h"
+         current: null
```

#### 134. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4625-L4626` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4122) · [Before (L4625-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4625-L4626)

```diff
-         divisor: 6e4,
-         suffix: "m"
+         current: null
```

#### 135. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4628-L4630` → after: `L4124-L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4124-L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4124-L4133) · [Before (L4628-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4628-L4630)

```diff
-         divisor: 1e3,
-         suffix: "s"
-       }];
+         current: null
+       }],
+       KU = {
+         current: null
+       },
+       FU = {
+         current: null
+       };
+     let eU = 0,
+       lU = 0;
```

#### 136. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4633-L4640` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4136) · [Before (L4633-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4633-L4640)

```diff
-       const Lr = rr - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
-       for (const {
-           divisor: tr,
-           suffix: pr
-         }
-         of zC)
-         if (Lr >= tr) return `${Math.floor(Lr/tr)}${pr}`;
-       return "<1s"
+       lU = UU, wU[0].current || KU.current || FU.current ? aU(UU) : eU = UU
```

#### 137. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4644-L4688` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4140) · [Before (L4644-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4644-L4688)

```diff
-       const Lr = rr.map(eC.e),
-         tr = [];
-       return Lr.forEach(((rr, pr) => {
-         const sr = function(rr) {
-             const Lr = rr.match(/\d+/);
-             return Lr ? Number(Lr[0]) : 0
-           }(rr),
-           Kr = pr === Lr.length - 1;
-         (Kr || 1 === sr || 10 === sr || 100 === sr) && tr.push({
-           label: rr,
-           quantity: sr,
-           isAll: Kr
-         })
-       })), tr
-     }
-     let Lb = null;
- ... (29 more removed lines; see GitHub link above)
+       return ((0, ZU.h)(UU) - (0, ZU.h)(0)) * window.innerHeight / 100
```

#### 138. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4691` → after: `L4143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4143) · [Before (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4691)

```diff
-     function pb(rr, Lr) {
+     function aU(UU) {
```

#### 139. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4693-L4703` → after: `L4145-L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4145-L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4145-L4149) · [Before (L4693-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4693-L4703)

```diff
-       return null !== (tr = null === rr || void 0 === rr ? void 0 : rr[Lr]) && void 0 !== tr ? tr : Lr
-     }
- 
-     function sb(rr, Lr) {
-       const tr = rr.userInput;
-       return void 0 !== Lr && "dropdown" === (null === tr || void 0 === tr ? void 0 : tr.type) && tr.dropdownOptions.map(eC.e).includes(Lr) ? Lr : function(rr) {
-         const Lr = rr.userInput;
-         if ("dropdown" !== (null === Lr || void 0 === Lr ? void 0 : Lr.type) || 0 === Lr.dropdownOptions.length) return null;
-         const tr = Lr.dropdownOptions.map(eC.e);
-         return Lr.initialValue && tr.includes(Lr.initialValue) ? Lr.initialValue : tr[tr.length - 1]
-       }(rr)
+       if (null === (oU = FU.current) || void 0 === oU || oU.call(FU, rU(UU)), wU[0].current) {
+         const oU = `${(0,ZU.h)(UU)}vh`;
+         wU[0].current.style.transform = `translateX(calc(0px - ${oU}))`, wU[1].current.style.transform = `translateX(calc(0px + ${oU}))`, wU[2].current.style.transform = `translateY(calc(0px - ${oU}))`, wU[3].current.style.transform = `translateY(calc(0px + ${oU}))`
+       }
+       KU.current && (KU.current.style.filter = `blur(${Math.round(UU/10)}px)`)
```

#### 140. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4707-L4803` → after: `L4153-L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4153-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4153-L4297) · [Before (L4707-L4803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4707-L4803)

```diff
-       return void 0 === rr ? "" : JSON.stringify(rr)
-     }
-     const Cb = (0, pr.createContext)(null);
- 
-     function bb() {
-       return (0, pr.useContext)(Cb)
-     }
-     var kb = tr(4033);
-     const Sb = (0, pr.memo)((function(rr) {
-         let {
-           name: Lr,
-           label: tr,
-           onPick: pr
-         } = rr;
-         return (0, yr.jsxs)("button", {
-           type: "button",
- ... (81 more removed lines; see GitHub link above)
+       let {
+         custom: oU,
+         touch: yU
+       } = UU;
+       const DU = (0, RU.l)("aimingOverlay", "none"),
+         VU = "1.2vh",
+         kU = "0.3vh";
+       (0, qU.useEffect)((() => {
+         eU && aU(eU)
+       }), []);
+       const MU = (0, qU.useRef)(null !== oU);
+       return (0, qU.useLayoutEffect)((() => {
+         var UU;
+         oU ? null === (UU = FU.current) || void 0 === UU || UU.call(FU, rU(lU)) : MU.current && aU(lU);
+         MU.current = null !== oU
+       }), [oU]), (0, pU.jsxs)(pU.Fragment, {
+ ... (129 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4805` → after: `L4299-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4299-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4299-L4324) · [Before (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4805)

```diff
-       }));
+       }
+       const PU = hU.map((UU => ({
+         ...UU,
+         x: UU.x - MU,
+         y: UU.y - MU,
+         w: UU.w + 2 * MU,
+         h: UU.h + 2 * MU
+       })));
+       let pU = null,
+         mU = null;
+       if (UU.circle) {
+         const oU = kU(UU.circleThickness, yU),
+           DU = function(UU, oU) {
+             return UU + (UU % 2 === oU ? 0 : 1)
+           }(ZU(UU, yU), qU),
+           VU = (RU - DU) / 2;
+ ... (10 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4808-L4871` → after: `L4327-L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4327-L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4327-L4335) · [Before (L4808-L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4808-L4871)

```diff
-       const {
-         searched: tr,
-         shown: sr,
-         searchFor: Kr,
-         loading: Cr
-       } = function(rr, Lr) {
-         var tr;
-         const sr = bb(),
-           [Kr, Cr] = (0, pr.useState)(void 0),
-           br = (0, pr.useRef)(void 0),
-           kr = (0, pr.useRef)(0),
-           Sr = (0, pr.useRef)(void 0),
-           Rr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.meta.item) && void 0 !== tr ? tr : null,
-           Nr = !!rr && sr.isPending(rr.key);
-         (0, pr.useEffect)((() => {
-           if (!rr || Nr || !Lr || void 0 === Kr || Kr === Rr) return;
- ... (48 more removed lines; see GitHub link above)
+       return Math.round(UU.circleRadius * oU * 2 + kU(UU.circleThickness, oU))
+     }
+ 
+     function nU(UU, oU) {
+       return Math.max(2 - oU, 2 * Math.round((UU - oU) / 2) + oU)
+     }
+ 
+     function TU(UU, oU, yU) {
+       const qU = 2 * yU >= oU - 1;
```

#### 143. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4873-L4884` → after: `L4337-L4341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4337-L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4337-L4341) · [Before (L4873-L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4873-L4884)

```diff
-         searched: tr,
-         shown: sr,
-         searchFor: Kr,
-         loading: Cr,
-         catalogue: br,
-         names: null === rr || void 0 === rr ? void 0 : rr.meta.names,
-         query: kr,
-         setQuery: Sr,
-         searchBoxKey: Rr,
-         pickItem: Br,
-         setView: qr,
-         browsing: ar
+         x: UU,
+         y: UU,
+         size: oU,
+         border: Math.min(yU, Math.floor(oU / 2)),
+         filled: qU
```

#### 144. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4888-L4916` → after: `L4347-L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4347-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4347-L4348) · [Before (L4888-L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4888-L4916)

```diff
-     function yb(rr) {
-       let {
-         browser: Lr,
-         children: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)(), sr = bb();
-       return (0, yr.jsxs)("div", {
-         className: "SmpTopBar",
-         children: [(0, yr.jsx)("div", {
-           className: "SmpSearch",
-           children: (0, yr.jsx)(fr.b, {
-             className: "SmpSearchInput",
-             placeholderText: pr("smpShop:searchPlaceholder"),
-             defaultValue: Lr.query,
- ... (13 more removed lines; see GitHub link above)
+     function pU(UU, oU) {
+       return UU && oU ? `scale(${PU})` : "scale(1)"
```

#### 145. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4920-L4941` → after: `L4352-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4352-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4352-L4355) · [Before (L4920-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4920-L4941)

```diff
-       let {
-         browser: Lr,
-         recentLabel: tr,
-         children: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, kr.z)();
-       return (0, yr.jsxs)("div", {
-         className: "SmpViewBar",
-         children: [(0, yr.jsx)(oC, {
-           options: [{
-             value: "recent",
-             label: tr
-           }, {
-             value: "browse",
- ... (6 more removed lines; see GitHub link above)
+       return "classic" === UU.settings.style ? (0, hU.jsx)(KU, {
+         ...UU
+       }) : (0, hU.jsx)(OU, {
+         ...UU
```

#### 146. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4945-L4973` → after: `L4360-L4371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4360-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4360-L4371) · [Before (L4945-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4945-L4973)

```diff
-     function Bb(rr) {
-       let {
-         item: Lr,
-         names: tr,
-         summary: pr,
-         onBack: sr,
-         children: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, kr.z)();
-       return (0, yr.jsxs)("div", {
-         className: "SmpItemHeader",
-         children: [(0, yr.jsx)(Rr.b, {
-           className: "SmpBackButton",
-           onClick: sr,
- ... (13 more removed lines; see GitHub link above)
+     function wU(UU, oU) {
+       const yU = {};
+       if (UU.color !== VU.f.color && (yU.color = (0, VU.l)(UU.color)), UU.opacity !== VU.f.opacity && (yU.opacity = UU.opacity / 100), UU.outline !== VU.f.outline || UU.outlineColor !== VU.f.outlineColor) {
+         const oU = UU.outline,
+           qU = (0, VU.l)(UU.outlineColor);
+         yU.textShadow = oU > 0 ? `-${oU}px 0 ${qU}, 0 ${oU}px ${qU}, ${oU}px 0 ${qU}, 0 -${oU}px ${qU}` : "none"
+       }
+       if (UU.size !== VU.f.size) {
+         const qU = UU.size / 100;
+         yU.fontSize = oU ? `calc(max(1.3rem, 18px) * ${qU})` : `calc(1.3rem * ${qU})`, yU.marginTop = `-${CU}em`, yU.transformOrigin = `50% calc(50% + ${CU}em)`
+       }
+       return yU
```

#### 147. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4978-L4986` → after: `L4376-L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4376-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4376-L4381) · [Before (L4978-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4978-L4986)

```diff
-         browser: Lr,
-         className: tr,
-         action: pr,
-         above: sr,
-         list: Kr,
-         summary: br,
-         recentLabel: kr,
-         listControls: Sr,
-         onBack: Rr
+         settings: oU,
+         touch: yU,
+         inPreview: qU,
+         inEditor: DU,
+         pressed: VU = !1,
+         pressRef: kU
```

#### 148. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4988-L5011` → after: `L4383-L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4383-L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4383-L4394) · [Before (L4988-L5011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L4988-L5011)

```diff
-       return (0, yr.jsxs)("div", {
-         className: Cr()("SmpScreen", tr),
-         children: [(0, yr.jsx)(yb, {
-           browser: Lr,
-           children: pr
-         }), Lr.shown && (0, yr.jsx)(Bb, {
-           item: Lr.shown,
-           names: Lr.names,
-           summary: !Lr.loading && br,
-           onBack: () => {
-             null === Rr || void 0 === Rr || Rr(), Lr.searchFor(null)
-           },
-           children: Sr
-         }), sr, Lr.shown ? Kr : (0, yr.jsxs)(yr.Fragment, {
-           children: [(0, yr.jsx)(qb, {
-             browser: Lr,
- ... (8 more removed lines; see GitHub link above)
+       return (0, hU.jsx)("div", {
+         className: RU()("Crosshair", {
+           Touch: yU,
+           CrosshairInPreview: qU,
+           CrosshairInEditor: DU || qU
+         }),
+         ref: kU,
+         style: {
+           transform: pU(VU, oU.growOnClick),
+           ...wU(oU, yU)
+         },
+         children: "+"
```

#### 149. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5016-L5022` → after: `L4399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4399) · [Before (L5016-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5016-L5022)

```diff
-       const tr = rr.map((rr => {
-         let {
-           meta: Lr
-         } = rr;
-         return Lr.pricePerItem
-       }));
-       return "min" === Lr ? Math.min(...tr) : Math.max(...tr)
+       return UU / oU + "px"
```

#### 150. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5078-L5104` → after: `L4402-L4408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4402-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4402-L4408) · [Before (L5078-L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5078-L5104)

```diff
-     function wb(rr) {
-       let {
-         view: Lr,
-         onChange: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)();
-       return (0, yr.jsx)(wK.b, {
-         className: "SmpChoice SmpViewToggle",
-         ariaLabel: pr("smpShop:layout"),
-         options: [{
-           value: "list",
-           label: (0, yr.jsx)(br.d, {
-             name: "list"
-           }),
- ... (11 more removed lines; see GitHub link above)
+     function eU(UU, oU, yU, qU) {
+       return {
+         ...rU(UU, oU, yU),
+         width: FU(UU.w, yU),
+         height: FU(UU.h, yU),
+         background: qU
+       }
```

#### 151. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5107-L5155` → after: `L4411-L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4411-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4411-L4420) · [Before (L5107-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5107-L5155)

```diff
-     function xb(rr) {
-       let {
-         entries: Lr,
-         view: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)(), sr = bb(), Kr = "grid" === tr;
-       return (0, yr.jsxs)(yr.Fragment, {
-         children: [!Kr && (0, yr.jsxs)("div", {
-           className: "SmpColumns",
-           "aria-hidden": "true",
-           children: [(0, yr.jsx)("span", {}), (0, yr.jsx)("span", {
-             children: pr("smpShop:columnItem")
-           }), (0, yr.jsx)("span", {
-             children: pr("smpShop:columnPriceEach")
- ... (33 more removed lines; see GitHub link above)
+     function lU(UU, oU, yU) {
+       return {
+         left: FU(UU.x, oU),
+         top: FU(UU.y, oU),
+         width: FU(UU.size, oU),
+         height: FU(UU.size, oU),
+         borderWidth: FU(UU.border, oU),
+         borderColor: yU,
+         background: UU.filled ? yU : void 0
+       }
```

#### 152. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5157-L5158` → after: `L4422-L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4422-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4422-L4427) · [Before (L5157-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5157-L5158)

```diff
-     const jb = [1, 10, 100],
-       gb = [1, 10, 100, 999];
+     const sU = {
+       left: [-1, 0],
+       right: [1, 0],
+       up: [0, -1],
+       down: [0, 1]
+     };
```

#### 153. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5160-L5376` → after: `L4429-L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4429-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4429-L4434) · [Before (L5160-L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5160-L5376)

```diff
-     function cb(rr) {
-       var Lr, tr, sr, Kr, Sr, Nr, qr, Br, ar, er;
-       const {
-         t: Zr
-       } = (0, kr.z)(), vr = bb(), {
-         creator: wr,
-         mode: xr
-       } = rr, [jr, gr] = (0, pr.useState)(null !== (Lr = null === wr || void 0 === wr ? void 0 : wr.meta.item) && void 0 !== Lr ? Lr : null), [cr, lr] = (0, pr.useState)(1), [ur, Hr] = (0, pr.useState)(0), [Er, Yr] = (0, pr.useState)(""), [Fr, ir] = (0, pr.useState)(0), nr = (0,  … [truncated]
-       (0, pr.useEffect)((() => {
-         rr.searching || null === Wr || Wr === nr.current || (nr.current = Wr, Dr.current = !1, gr(Wr), Hr(0), lr("list" === xr ? Math.max(1, Pr) : 1))
-       }), [Wr, rr.searching]);
-       const or = !!wr && !!jr && wr.meta.item === jr,
-         Or = or ? wr.meta.owned : null !== (Kr = null === (Sr = rr.inventory) || void 0 === Sr || null === (Nr = Sr.find((rr => rr.item === jr))) || void 0 === Nr ? void 0 : Nr.quantity) && void 0 !== Kr ? Kr : 0,
-         Ar = "list" === xr ? Math.max(1, Or) : 45954,
-         dr = null !== (qr = rr.prices[0]) && void 0 !== qr ? qr : null,
-         Ir = rr.prices.length ? Math.round(rr.prices.reduce(((rr, Lr) => rr + Lr), 0) / rr.prices.length) : null,
- ... (201 more removed lines; see GitHub link above)
+     function rU(UU, oU, yU) {
+       const [qU, RU] = UU.arm ? sU[UU.arm] : [0, 0], DU = Math.round(oU * yU);
+       return {
+         left: FU(UU.x + qU * DU, yU),
+         top: FU(UU.y + RU * DU, yU)
+       }
```

#### 154. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5379-L5481` → after: `L4437-L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4437-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4437-L4442) · [Before (L5379-L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5379-L5481)

```diff
-     function lb() {
-       var rr;
-       const {
-         t: Lr
-       } = (0, kr.z)(), tr = bb(), sr = null === (rr = tr.shopInfo[tr.categoryKey]) || void 0 === rr ? void 0 : rr.items, Kr = QC(sr, "search"), Cr = QC(sr, "creator"), br = GC(sr, "enchantedCreator"), Sr = GC(sr, "listing"), Nr = QC(sr, "empty"), qr = Nb(Kr, Sr.length > 0 || null … [truncated]
-         searched: Br,
-         shown: ar,
-         loading: er
-       } = qr, [Zr, vr] = (0, pr.useState)(!1), [wr, xr] = function() {
-         const [rr, Lr] = (0, Zb.d)("smpMarketView", "list");
-         return ["grid" === rr ? "grid" : "list", Lr]
-       }(), jr = "grid" === wr, gr = (0, pr.useMemo)((() => Sr.filter((rr => {
-         let {
-           meta: Lr
-         } = rr;
-         return null !== Lr.seller && Lr.item === Br
- ... (87 more removed lines; see GitHub link above)
+     function aU(UU) {
+       return UU.arm ? {
+         "data-arm": UU.arm,
+         "data-x": UU.x,
+         "data-y": UU.y
+       } : {}
```

#### 155. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5486` → after: `L4447-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4447-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4447-L4452) · [Before (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5486)

```diff
-         entries: Lr
+         settings: oU,
+         inPreview: yU,
+         inEditor: qU,
+         pressed: kU = !1,
+         spread: ZU,
+         spreadRef: nU
```

#### 156. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5488-L5490` → after: `L4454-L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4454-L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4454-L4521) · [Before (L5488-L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5488-L5490)

```diff
-       const {
-         t: tr
-       } = (0, kr.z)(), sr = bb(), [Kr, Cr] = (0, pr.useState)({});
+       const TU = (0, DU.useRef)(null),
+         {
+           box: pU,
+           dpr: mU
+         } = function(UU) {
+           const [oU, yU] = (0, DU.useState)({
+             box: {
+               left: 0,
+               top: 0,
+               width: 0,
+               height: 0
+             },
+             dpr: 1
+           });
+           return (0, DU.useLayoutEffect)((() => {
+             const oU = UU.current;
+ ... (52 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5492-L5553` → after: `L4523-L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4523-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4523-L4527) · [Before (L5492-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5492-L5553)

```diff
-         className: "SmpList",
-         children: Lr.map((rr => {
-           var Lr, pr, br;
-           let {
-             key: kr,
-             item: Sr,
-             meta: Nr
-           } = rr;
-           const qr = null !== (Lr = Kr[kr]) && void 0 !== Lr ? Lr : 1;
-           return (0, yr.jsxs)("div", {
-             className: "SmpRow",
-             children: [(0, yr.jsx)(DC, {
-               item: Nr.item,
-               amount: Nr.quantity,
-               tier: null !== (pr = null === (br = Sr.enchant) || void 0 === br ? void 0 : br.tier) && void 0 !== pr ? pr : null
-             }), (0, yr.jsxs)("div", {
- ... (46 more removed lines; see GitHub link above)
+         ref: TU,
+         className: RU()("CrosshairShapes", {
+           CrosshairInPreview: yU,
+           CrosshairInEditor: qU || yU,
+           CrosshairSpreads: void 0 !== nU
```

#### 158. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5555-L5586` → after: `L4529-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4529-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4529-L4552) · [Before (L5555-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5555-L5586)

```diff
-         title: tr,
-         onClick: () => {
-           kr(Lr)
-         },
-         children: [(0, yr.jsx)(DC, {
-           item: tr,
-           amount: pr,
-           tier: Kr
-         }), (0, yr.jsx)(TC, {
-           amount: sr
-         })]
-       })
-     }));
- 
-     function Hb() {
-       var rr;
- ... (16 more removed lines; see GitHub link above)
+         children: (0, hU.jsx)("div", {
+           className: "CrosshairShapesOrigin",
+           style: {
+             left: KU.x,
+             top: KU.y,
+             opacity: oU.opacity / 100
+           },
+           children: (0, hU.jsxs)("div", {
+             className: "CrosshairShapesPress",
+             children: [wU.ringOutline && (0, hU.jsx)("div", {
+               className: "CrosshairRing",
+               style: lU(wU.ringOutline, mU, sU)
+             }), wU.outlines.map(((UU, oU) => (0, hU.jsx)("div", {
+               className: "CrosshairPart",
+               ...aU(UU),
+               style: eU(UU, JU, mU, sU)
+ ... (8 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L5835-L6022` → after: `L4574-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4574-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4574-L4576) · [Before (L5835-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L5835-L6022)

```diff
-       var Lr, tr, pr;
-       let {
-         entry: sr,
-         choice: Kr,
-         onChoose: Cr
-       } = rr;
-       const {
-         t: br
-       } = (0, kr.z)(), Sr = bb(), {
-         key: Nr,
-         item: qr,
-         meta: Br
-       } = sr, ar = "dropdown" === (null === (Lr = qr.userInput) || void 0 === Lr ? void 0 : Lr.type) ? qr.userInput.dropdownOptions : [], er = !0 === Br.processing, Zr = null !== Br.creator && (Br.owned > 0 || er), vr = Zr && Br.owned > 0 ? rb(ar) : [], wr = null === Kr ? 0 : nul … [truncated]
-       return (0, yr.jsxs)("div", {
-         className: "SmpRow SmpOrderRow",
-         children: [(0, yr.jsx)(DC, {
- ... (172 more removed lines; see GitHub link above)
+       let oU = 90;
+       for (const yU of UU) oU = 31 * oU + yU & 255;
+       return oU
```

#### 160. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6024-L6031` → after: `L4578-L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4578-L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4578-L4579) · [Before (L6024-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6024-L6031)

```diff
-     const Ob = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
-       Ab = {
-         sell: "coins",
-         market: "store",
-         collect: "backpack",
-         orders: "file-clipboard",
-         myOrders: "location-check"
-       };
+     const hU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
+       PU = BigInt(hU.length);
```

#### 161. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6034-L6244` → after: `L4582-L4586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4582-L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4582-L4586) · [Before (L6034-L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6034-L6244)

```diff
-       let tr = !1;
-       const pr = {};
-       for (const sr in rr) Lr(sr, rr[sr]) ? pr[sr] = rr[sr] : tr = !0;
-       return tr ? pr : rr
-     }
- 
-     function Ib(rr) {
-       var Lr, tr, sr, Kr;
-       const {
-         show: Sr,
-         shopInfo: Rr,
-         selectedCategoryKey: Nr
-       } = rr, {
-         t: qr
-       } = (0, kr.z)(), Br = null !== Nr && void 0 !== Nr ? Nr : "", ar = mC(Rr, Br), er = null === (Lr = Rr[Br]) || void 0 === Lr ? void 0 : Lr.items, Zr = null !== ar, [vr, wr] = (0, pr.useState)({}), [xr, jr] = (0, pr.useState)([]), [gr, cr] = (0, pr.useState)(!1), [lr, fr] = ( … [truncated]
-         items: er,
- ... (195 more removed lines; see GitHub link above)
+       let yU = 0n;
+       for (const RU of UU) {
+         const UU = hU.indexOf(RU);
+         if (UU < 0) return null;
+         yU = yU * PU + BigInt(UU)
```

#### 162. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6246-L6253` → after: `L4588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4588) · [Before (L6246-L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6246-L6253)

```diff
-       return Lr.sort(((rr, Lr) => Gb(rr.config) - Gb(Lr.config)))
-     }
- 
-     function Gb(rr) {
-       return "gun" === rr.slot ? 0 : rr.tier
-     }
- 
-     function Qb(rr) {
+       if (yU >> BigInt(8 * oU) !== 0n) return null;
```

#### 163. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6255` → after: `L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4590) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6255)

```diff
-       for (const tr of (0, YC.o)(rr)) rr[tr].loadout ? Lr.includes(hb) || Lr.push(hb) : Lr.push(tr);
+       for (let RU = 0; RU < oU; RU++) qU.unshift(Number(0xffn & yU)), yU >>= 8n;
```

#### 164. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6259-L6267` → after: `L4594-L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4594-L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4594-L4602) · [Before (L6259-L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6259-L6267)

```diff
-     function Vb(rr, Lr) {
-       const tr = [];
-       for (const pr in rr) {
-         const sr = rr[pr].loadout;
-         (null === sr || void 0 === sr ? void 0 : sr.kind) === Lr && tr.push({
-           key: pr,
-           item: rr[pr],
-           meta: sr
-         })
+     function mU(UU) {
+       let oU = "shapes" === UU.style ? 1 : 0;
+       DU.forEach(((yU, qU) => {
+         UU[yU] && (oU |= 1 << qU + 1)
+       }));
+       const yU = [oU];
+       for (const RU of kU) {
+         const oU = (0, qU.j)(RU, UU[RU]);
+         yU.push(oU >> 16 & 255, oU >> 8 & 255, 255 & oU)
```

#### 165. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6269-L6272` → after: `L4604-L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4604-L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4604-L4617) · [Before (L6269-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6269-L6272)

```diff
-       return tr.sort(((rr, Lr) => {
-         const tr = Ub(rr.meta) - Ub(Lr.meta);
-         return 0 !== tr ? tr : rr.meta.free !== Lr.meta.free ? rr.meta.free ? -1 : 1 : rr.key.localeCompare(Lr.key)
-       }))
+       for (const RU of VU) {
+         const {
+           min: oU,
+           step: DU
+         } = qU.c[RU];
+         yU.push(Math.round(((0, qU.j)(RU, UU[RU]) - oU) / DU))
+       }
+       return yU.push(TU(yU)), RU + function(UU, oU) {
+         let yU = 0n;
+         for (const RU of UU) yU = yU << 8n | BigInt(RU);
+         let qU = "";
+         for (let RU = 0; RU < oU; RU++) qU = hU[Number(yU % PU)] + qU, yU /= PU;
+         return qU
+       }(yU, ZU)
```

#### 166. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6277-L6293` → after: `L4621-L4623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4621-L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4621-L4623) · [Before (L6277-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6277-L6293)

```diff
-       return "gun" === rr.kind ? zb.indexOf(rr.gunClass) : 0
-     }
-     const rk = ["damage", "fireRate", "accuracy"];
- 
-     function Lk(rr, Lr) {
-       var tr, pr, sr;
-       const Kr = Mb.c[rr];
-       if (!Kr) return null;
-       const Cr = {
-         ...Kr,
-         ...Lr
-       };
-       return {
-         damage: Cr.damage * (null !== (tr = Cr.shotPelletCount) && void 0 !== tr ? tr : 1),
-         fireRate: tk(Cr.fireRate, null !== (pr = Cr.burstCount) && void 0 !== pr ? pr : 1, null !== (sr = Cr.burstDelay) && void 0 !== sr ? sr : 0),
-         accuracy: -(Cr.altInaccuracyStanding + Cr.altInaccuracyFromShot),
- ... (1 more removed lines; see GitHub link above)
+       for (const oU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${ZU}})`, "gi"))) {
+         const UU = wU(pU(oU[1], MU));
+         if (UU) return UU
```

#### 167. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6295-L6304` → after: `L4625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4625) · [Before (L6295-L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6295-L6304)

```diff
-     }
- 
-     function tk(rr, Lr, tr) {
-       return 6e4 * Lr / (6e4 / rr + (Lr - 1) * tr)
-     }
- 
-     function pk(rr, Lr, tr, pr) {
-       if ("accuracy" !== rr) return tr <= 0 ? 1 : Lr / tr;
-       const sr = Math.sqrt(-pr) - Math.sqrt(-tr);
-       return sr <= 0 ? 1 : 1 - (Math.sqrt(-Lr) - Math.sqrt(-tr)) / sr * .94
+       return null
```

#### 168. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6308-L6335` → after: `L4629-L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4629-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4629-L4647) · [Before (L6308-L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6308-L6335)

```diff
-       let {
-         iconName: Lr
-       } = rr;
-       return gr.gameBridge.lookup("isItemName", Lr) ? (0, yr.jsx)(wC.b, {
-         itemName: Lr,
-         amount: 1
-       }) : (0, yr.jsx)(br.d, {
-         name: Lr,
-         className: "2x"
-       })
-     }
- 
-     function Kk(rr) {
-       let {
-         currency: Lr,
-         className: tr,
- ... (12 more removed lines; see GitHub link above)
+       if (!UU || UU.length !== MU || TU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
+       const oU = UU[0],
+         yU = {
+           ...qU.f,
+           style: 1 & oU ? "shapes" : "classic"
+         };
+       DU.forEach(((UU, qU) => {
+         yU[UU] = 0 !== (oU & 1 << qU + 1)
+       }));
+       let RU = 1;
+       for (const qU of kU) yU[qU] = UU[RU] << 16 | UU[RU + 1] << 8 | UU[RU + 2], RU += 3;
+       for (const DU of VU) {
+         const {
+           min: oU,
+           step: VU
+         } = qU.c[DU];
+ ... (3 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6338-L6461` → after: `L4662-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4662-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4662-L4737) · [Before (L6338-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6338-L6461)

```diff
-       assaultRifle: "loadoutShop:classAssaultRifle",
-       battleRifle: "loadoutShop:classBattleRifle",
-       smg: "loadoutShop:classSmg",
-       shotgun: "loadoutShop:classShotgun",
-       marksman: "loadoutShop:classMarksman",
-       sniper: "loadoutShop:classSniper",
-       machineGun: "loadoutShop:classMachineGun",
-       pistol: "loadoutShop:classPistol",
-       machinePistol: "loadoutShop:classMachinePistol"
-     };
- 
-     function bk(rr) {
-       let {
-         entry: Lr,
-         stats: tr,
-         bars: pr,
- ... (108 more removed lines; see GitHub link above)
+         opacity: {
+           min: 5,
+           max: 100,
+           step: 1
+         },
+         outline: {
+           min: 0,
+           max: 4,
+           step: .1
+         },
+         size: {
+           min: 25,
+           max: 400,
+           step: 5
+         },
+         lineLength: {
+ ... (60 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6463-L6469` → after: `L4739-L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4739-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4739-L4740) · [Before (L6463-L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6463-L6469)

```diff
-     function Sk(rr) {
-       let {
-         entry: Lr,
-         buy: tr,
-         canAfford: pr,
-         currency: sr
-       } = rr;
+     function DU(UU, oU) {
+       var yU;
```

#### 171. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6471-L6511` → after: `L4742-L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4742-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4742-L4749) · [Before (L6471-L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6471-L6511)

```diff
-         t: Kr
-       } = (0, kr.z)(), {
-         meta: Sr,
-         item: Nr
-       } = Lr, qr = () => {
-         tr(Lr.key, Nr)
-       };
-       return (0, yr.jsxs)("div", {
-         className: "LoadoutCardFoot",
-         children: [Sr.equipped && (0, yr.jsxs)("span", {
-           className: "LoadoutCardState LoadoutCardStateEquipped",
-           children: [(0, yr.jsx)(br.d, {
-             name: "check"
-           }), Kr("loadoutShop:equipped")]
-         }), Sr.unlocked && !Sr.equipped && (0, yr.jsxs)(yr.Fragment, {
-           children: [(0, yr.jsx)("span", {
- ... (25 more removed lines; see GitHub link above)
+         min: DU,
+         max: VU,
+         step: kU
+       } = qU[UU];
+       if (!Number.isFinite(oU)) return RU[UU];
+       const MU = (null !== (yU = String(kU).split(".")[1]) && void 0 !== yU ? yU : "").length,
+         ZU = Number((Math.round(oU / kU) * kU).toFixed(MU));
+       return Math.min(VU, Math.max(DU, ZU))
```

#### 172. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6514-L6593` → after: `L4752-L4757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4752-L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4752-L4757) · [Before (L6514-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6514-L6593)

```diff
-     function Rk(rr) {
-       let {
-         shopInfo: Lr,
-         selectedCategoryKey: tr,
-         selectCategory: sr,
-         buy: Kr,
-         canAfford: Cr,
-         currencyAmounts: br
-       } = rr;
-       const {
-         t: Sr
-       } = (0, kr.z)(), Rr = mb(Lr), {
-         loadout: Nr,
-         items: qr
-       } = Lr[tr], Br = rr => Cr(rr, (0, eC.b)(rr, null)), ar = {
-         buy: (rr, Lr) => {
- ... (64 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU) {
+       const qU = "number" === typeof yU ? DU(oU, yU) : yU;
+       return {
+         ...UU,
+         [oU]: qU
+       }
```

#### 173. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6597` → after: `L4761-L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4761-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4761-L4762) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6597)

```diff
-       return Lr.currency ? null === rr || void 0 === rr ? void 0 : rr[Lr.currency] : void 0
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       return Object.keys(RU).every((qU => yU.includes(qU) || UU[qU] === oU[qU]))
```

#### 174. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6601-L6625` → after: `L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4766) · [Before (L6601-L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6601-L6625)

```diff
-       let {
-         points: Lr,
-         reached: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)();
-       return (0, yr.jsxs)("div", {
-         className: Cr()("LoadoutStep", {
-           LoadoutStepReached: tr
-         }),
-         title: pr("loadoutShop:pointsTooltip", {
-           points: Lr
-         }),
-         children: [(0, yr.jsx)(br.d, {
-           name: "arrow-right",
- ... (9 more removed lines; see GitHub link above)
+       return kU(UU, RU)
```

#### 175. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6629-L6671` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4770) · [Before (L6629-L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6629-L6671)

```diff
-       let {
-         slot: Lr,
-         items: tr,
-         selected: pr,
-         onClick: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, kr.z)(), {
-         config: Sr
-       } = Lr, Rr = "gun" === Sr.slot ? Bk(Vb(tr, "gun")) : Bk(Vb(tr, "perk")), Nr = "gun" === Sr.slot ? Kr("loadoutShop:gun") : Kr("loadoutShop:tier", {
-         tier: Sr.tier
-       });
-       return (0, yr.jsxs)("button", {
-         type: "button",
-         className: Cr()("LoadoutSlot", {
- ... (27 more removed lines; see GitHub link above)
+       return `#${UU.toString(16).padStart(6,"0")}`
```

#### 176. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6675-L6676` → after: `L4774-L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4774-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4774-L4775) · [Before (L6675-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6675-L6676)

```diff
-       var Lr;
-       return null !== (Lr = rr.find((rr => rr.meta.equipped))) && void 0 !== Lr ? Lr : null
+       const oU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
+       return oU ? parseInt(oU[1], 16) : null
```

#### 177. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6679-L6695` → after: `L4791-L4795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4791-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4791-L4795) · [Before (L6679-L6695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6679-L6695)

```diff
-     function ak(rr) {
-       let {
-         items: Lr,
-         buy: tr,
-         affordable: pr,
-         currencyAmounts: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, kr.z)(), Cr = Vb(Lr, "gun"), br = Bk(Cr), Sr = {};
-       for (const {
-           meta: kr
-         }
-         of Cr) {
-         const rr = Xb.e.get(`${kr.gun}GunStats`),
-           Lr = Lk(kr.gun, rr);
- ... (1 more removed lines; see GitHub link above)
+     function nU() {
+       if (null === MU) {
+         var UU;
+         const oU = RU.k.getItem(kU);
+         MU = null !== (UU = "string" === typeof oU ? (0, DU.f)(oU) : null) && void 0 !== UU ? UU : VU.f
```

#### 178. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6697-L6734` → after: `L4797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4797) · [Before (L6697-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6697-L6734)

```diff
-       const Rr = function(rr) {
-           const Lr = {},
-             tr = {};
-           for (const sr of rk) {
-             Lr[sr] = -1 / 0, tr[sr] = 1 / 0;
-             for (const pr in rr) Lr[sr] = Math.max(Lr[sr], rr[pr][sr]), tr[sr] = Math.min(tr[sr], rr[pr][sr])
-           }
-           const pr = {};
-           for (const sr in rr) {
-             pr[sr] = {};
-             for (const Kr of rk) pr[sr][Kr] = Math.max(.06, pk(Kr, rr[sr][Kr], Lr[Kr], tr[Kr]))
-           }
-           return pr
-         }(Sr),
-         Nr = br ? Sr[br.meta.gun] : void 0,
-         [qr, Br] = Kr("loadoutShop:comparing", {
- ... (22 more removed lines; see GitHub link above)
+       return MU
```

#### 179. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6743-L6752` → after: `L4801-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4801-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4801-L4807) · [Before (L6743-L6752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6743-L6752)

```diff
-       let {
-         scrollerRef: Lr
-       } = rr;
-       const tr = (0, pr.useRef)(null),
-         sr = (0, pr.useRef)(null);
-       (0, pr.useEffect)((() => {
-         const rr = Lr.current,
-           pr = tr.current,
-           Kr = sr.current;
-         if (!rr || !pr || !Kr) return;
+       MU = UU, (0, VU.n)(UU) ? RU.k.removeItem(kU) : RU.k.setItem(kU, (0, DU.g)(UU));
+       for (const oU of ZU) oU()
+     }
+ 
+     function hU() {
+       const [UU, oU] = (0, qU.useState)(nU);
+       return (0, qU.useEffect)((() => {
```

#### 180. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6754-L6758` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4809) · [Before (L6754-L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6754-L6758)

```diff
-           const Lr = rr.clientHeight / Math.max(1, rr.scrollHeight);
-           pr.classList.toggle("BedwarsShopScrollbarIdle", rr.scrollHeight - rr.clientHeight <= 1);
-           const tr = Math.max(28, Math.round(pr.clientHeight * Math.min(1, Lr))),
-             sr = Math.max(1, rr.scrollHeight - rr.clientHeight);
-           Kr.style.height = `${tr}px`, Kr.style.transform = `translateY(${Math.round((pr.clientHeight-tr)*rr.scrollTop/sr)}px)`
+           oU(nU())
```

#### 181. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6760-L6803` → after: `L4811-L4815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4811-L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4811-L4815) · [Before (L6760-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6760-L6803)

```diff
-         Cr(), rr.addEventListener("scroll", Cr, {
-           passive: !0
-         });
-         const br = new ResizeObserver(Cr);
-         return br.observe(rr), rr.firstElementChild && br.observe(rr.firstElementChild), () => {
-           rr.removeEventListener("scroll", Cr), br.disconnect()
-         }
-       }), [Lr]);
-       return (0, yr.jsx)("div", {
-         ref: tr,
-         className: "BedwarsShopScrollbar",
-         onPointerDown: rr => {
-           const tr = Lr.current,
-             pr = sr.current;
-           if (!tr || !pr || rr.target !== rr.currentTarget) return;
-           const Kr = rr.clientY < pr.getBoundingClientRect().top;
- ... (28 more removed lines; see GitHub link above)
+         return UU(), yU = UU, ZU.add(yU), () => {
+           ZU.delete(yU)
+         };
+         var yU
+       }), []), UU
```

#### 182. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6805` → after: `L4817-L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4817-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4817-L4832) · [Before (L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6805)

```diff
-     var xk = tr(35979);
+   },
+   41002: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => ZU,
+       g: () => qU,
+       i: () => kU,
+       j: () => RU,
+       n: () => VU,
+       r: () => DU
+     });
+     const qU = 1.001,
+       RU = .501,
+       DU = .025,
+       VU = .75,
+       kU = .08,
+       MU = 4;
```

#### 183. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6807-L6839` → after: `L4834-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4834-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4834-L4849) · [Before (L6807-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6807-L6839)

```diff
-     function jk(rr) {
-       let {
-         item: Lr,
-         state: tr,
-         currency: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, kr.z)();
-       if ("done" === tr || "lost" === tr) {
-         var Kr;
-         const rr = null === (Kr = Lr.bedwars) || void 0 === Kr ? void 0 : Kr.tiers,
-           pr = void 0 !== rr && rr.owned >= rr.total;
-         return (0, yr.jsxs)("span", {
-           className: "BedwarsTilePrice",
-           children: [(0, yr.jsx)(br.d, {
- ... (17 more removed lines; see GitHub link above)
+     function ZU() {
+       const UU = RU,
+         oU = DU,
+         yU = UU - oU / 2,
+         qU = (2 * UU - 2 * oU) / (2 * MU - 1),
+         VU = [];
+       for (const RU of [-yU, yU])
+         for (const DU of [-yU, yU])
+           for (let yU = 0; yU < MU; yU++) {
+             const kU = -UU + oU + qU * (2 * yU + .5);
+             VU.push([qU, oU, oU, kU, RU, DU]), VU.push([oU, qU, oU, RU, kU, DU]), VU.push([oU, oU, qU, RU, DU, kU])
+           }
+       for (const RU of [-yU, yU])
+         for (const UU of [-yU, yU])
+           for (const qU of [-yU, yU]) VU.push([oU, oU, oU, RU, UU, qU]);
+       return VU
```

#### 184. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6842-L6957` → after: `L4863-L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4863-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4863-L4864) · [Before (L6842-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6842-L6957)

```diff
-     function gk(rr) {
-       var Lr, tr, sr, Kr, br;
-       let {
-         itemKey: kr,
-         item: Sr,
-         state: Rr,
-         currency: Nr,
-         waiting: qr,
-         actions: Br
-       } = rr;
-       const ar = (0, pr.useRef)(null),
-         er = (0, pr.useRef)({
-           itemKey: kr,
-           state: Rr,
-           actions: Br
-         });
- ... (100 more removed lines; see GitHub link above)
+     function ZU() {
+       return "visible" === document.visibilityState && "inGame" === qU.e.get("gameState") && (0, DU.v)()
```

#### 185. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6962-L6977` → after: `L4867-L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4867-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4867-L4882) · [Before (L6962-L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6962-L6977)

```diff
-     function fk(rr) {
-       let {
-         currencyAmounts: Lr,
-         fx: tr,
-         onFxEnd: pr
-       } = rr;
-       return (0, yr.jsx)("div", {
-         className: "BedwarsShopWallet",
-         children: Lr && Object.keys(Lr).map((rr => {
-           const sr = Lr[rr];
-           return sr.hidden ? null : (0, yr.jsx)(uk, {
-             currency: rr,
-             info: sr,
-             fx: tr.filter((Lr => Lr.currency === rr)),
-             onFxEnd: pr
-           }, rr)
+     function nU(UU, oU) {
+       (0, VU.q)() || function(UU, oU, yU) {
+         let qU = 0;
+         const RU = setInterval((() => {
+           oU() && (qU += MU, qU >= UU && (clearInterval(RU), yU()))
+         }), MU)
+       }(kU, ZU, (() => {
+         oU().then((() => {
+           UU(`saved for the player after ${kU/1e3} s of play`), (0, VU.D)(), RU.m.MT("chat", {
+             content: [{
+               str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
+               style: {
+                 color: "#ffd84a"
+               }
+             }]
+           })
```

#### 186. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6979` → after: `L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4884) · [Before (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6979)

```diff
-       })
+       }))
```

#### 187. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6981-L7029` → after: `L4886-L4889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4886-L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4886-L4889) · [Before (L6981-L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L6981-L7029)

```diff
- 
-     function uk(rr) {
-       var Lr;
-       let {
-         currency: tr,
-         info: sr,
-         fx: Kr,
-         onFxEnd: br
-       } = rr;
-       const kr = (0, pr.useRef)(null),
-         Sr = (0, pr.useRef)(null);
-       (0, lk.g)(tr, Sr);
-       const Rr = (0, lk.k)(tr, sr.amount),
-         Nr = null === (Lr = Kr.findLast((rr => null === rr.amount))) || void 0 === Lr ? void 0 : Lr.id;
-       return (0, pr.useEffect)((() => {
-         var rr;
- ... (33 more removed lines; see GitHub link above)
+   },
+   36270: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(oU * UU.length))]
```

#### 188. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7033-L7101` → after: `L4893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4893) · [Before (L7033-L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7033-L7101)

```diff
-       let {
-         entry: Lr,
-         actions: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)(), {
-         stat: sr,
-         itemKey: Kr,
-         prices: Sr,
-         owned: Rr,
-         item: Nr,
-         state: qr,
-         currency: Br
-       } = Lr;
-       return (0, yr.jsxs)("div", {
- ... (53 more removed lines; see GitHub link above)
+       return UU.toFixed(1)
```

#### 189. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7103-L7112` → after: `L4895-L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4895-L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4895-L4912) · [Before (L7103-L7112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7103-L7112)

```diff
-     const Ek = {
-         quickBuy: "thumbs-up",
-         blocks: "cubes",
-         combat: "sword",
-         utility: "gear",
-         upgrades: "arrow-up",
-         lucky: "clover",
-         luckyUpgrades: "angles-up"
-       },
-       Yk = ["upgrades", "luckyUpgrades"];
+     yU.d(oU, {
+       e: () => RU,
+       h: () => qU
+     })
+   },
+   40875: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => ZU,
+       f: () => nU,
+       g: () => eU,
+       i: () => FU,
+       j: () => KU
+     });
+     var qU = yU(6145),
+       RU = yU(36270),
+       DU = yU(4308);
+ ... (2 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7115-L7368` → after: `L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4915) · [Before (L7115-L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7115-L7368)

```diff
-       var Lr, tr, sr;
-       const {
-         shopInfo: Kr,
-         selectedCategoryKey: Rr,
-         selectCategory: qr,
-         canAfford: Br,
-         currencyAmounts: ar,
-         awaitingPurchase: er,
-         message: Zr,
-         manageLobby: vr
-       } = rr, {
-         t: wr
-       } = (0, kr.z)(), {
-         isTouchScreen: xr
-       } = (0, Er.q)(["isTouchScreen"]), jr = !0 === (null === (Lr = (0, vk.e)()) || void 0 === Lr ? void 0 : Lr.goldDot), gr = (0, pr.useContext)(ek), cr = (0, dt.j)(Nr.e) ? Zk.e : Zk.h, lr = (0, Zk.s)(Kr, cr), fr = lr > cr.maxRows, ur = (0, pr.useRef)(null), Hr = (0, pr.useRef)( … [truncated]
-         props: rr,
- ... (238 more removed lines; see GitHub link above)
+       return [...UU].sort(((UU, oU) => UU - oU))
```

#### 191. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7371-L7403` → after: `L4919-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4919-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4919-L4920) · [Before (L7371-L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7371-L7403)

```diff
-     function ik(rr) {
-       let {
-         currency: Lr,
-         info: tr,
-         smaller: sr,
-         show: Kr
-       } = rr;
-       const br = (0, pr.useRef)(null);
-       (0, lk.g)(Lr, br, Kr);
-       const kr = (0, lk.k)(Lr, tr.amount);
-       return (0, yr.jsxs)("div", {
-         className: Cr()("ShopCurrencyDiv", {
-           SmallText: sr
-         }),
-         children: [(0, yr.jsxs)("div", {
-           className: "ShopCurrencyDetails",
- ... (17 more removed lines; see GitHub link above)
+     function nU(UU, oU, yU) {
+       return `${UU},${oU},${yU}`
```

#### 192. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7406-L7407` → after: `L4923-L4924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4923-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4923-L4924) · [Before (L7406-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7406-L7407)

```diff
-       constructor(rr) {
-         this.info = rr
+       constructor() {
+         this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrip … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7409-L7423` → after: `L4926-L4948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4926-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4926-L4948) · [Before (L7409-L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7409-L7423)

```diff
-       static fromShopInfo(rr) {
-         const Lr = {};
-         for (const tr in rr) {
-           const pr = !0 === rr[tr].redDot && !0 !== rr[tr].forceRemoveRedDot;
-           Lr[tr] = {
-             redDot: pr,
-             items: {}
-           };
-           for (const sr in rr[tr].items) {
-             const pr = rr[tr].items[sr],
-               Kr = !0 === pr.redDot && !0 !== pr.forceRemoveRedDot;
-             Lr[tr].items[sr] = {
-               redDot: Kr
-             }
-           }
+       edit(UU, oU) {
+         var yU;
+         const qU = null !== (yU = this.pending.get(UU)) && void 0 !== yU ? yU : [];
+         qU.push({
+           editAt: oU,
+           meshJobId: 0
+         }), this.pending.set(UU, qU)
+       }
+       frame(UU) {
+         this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, UU - this.lastFrameAt)), this.lastFrameAt = UU, this.frames++, UU - this.windowStart >= 1e3 && this.summarise(UU)
+       }
+       sent(UU, oU, yU, qU, RU, DU, VU) {
+         this.jobs.set(oU, {
+           sentAt: VU,
+           receivedAt: 0,
+           ahead: yU,
+ ... (7 more added lines; see GitHub link above)
```

#### 194. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7427-L7430` → after: `L4951-L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4951-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L4951-L5024) · [Before (L7427-L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7427-L7430)

```diff
-       anyCategoryHasRedDots() {
-         for (const rr in this.info)
-           if (this.categoryHasRedDot(rr)) return !0;
-         return !1
+       received(UU, oU, yU) {
+         const qU = this.jobs.get(UU);
+         void 0 !== qU && (this.roundTrips.push(yU - qU.sentAt), qU.receivedAt = yU, qU.jobMs = oU)
+       }
+       failed(UU) {
+         this.jobs.delete(UU)
+       }
+       reassign(UU, oU, yU) {
+         this.jobs.delete(oU);
+         for (const RU of null !== (qU = this.pending.get(UU)) && void 0 !== qU ? qU : []) {
+           var qU;
+           RU.meshJobId === oU && (RU.meshJobId = yU)
+         }
+       }
+       applied(UU, oU, yU) {
+         const qU = this.jobs.get(oU);
+ ... (58 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7432-L7433` → after: `L5026-L5028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5026-L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5026-L5028) · [Before (L7432-L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7432-L7433)

```diff
-       doesCategoryExist(rr) {
-         return !(0, Pt.R)(this.info[rr])
+       dump() {
+         const UU = this.edits.map((UU => kU.map((oU => Math.round(10 * UU[oU]) / 10)).join(",")));
+         return [this.stats(), kU.join(","), ...UU].join("\n")
```

#### 196. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7435-L7436` → after: `L5030-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5030-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5030-L5033) · [Before (L7435-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7435-L7436)

```diff
-       categoryHasRedDot(rr) {
-         return !0 === this.info[rr].redDot
+     }
+     class hU {
+       constructor(UU, oU) {
+         this.log = UU, this.Lh = oU
```

#### 197. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7438-L7439` → after: `L5035-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5035-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5035-L5037) · [Before (L7438-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7438-L7439)

```diff
-       updateCategoryRedDot(rr, Lr) {
-         this.info[rr].redDot = Lr
+       edit(UU, oU, yU) {
+         const [qU, RU, DU] = this.Lh.gT.FVU(UU, oU, yU), VU = this.Lh.gT.zm.gm(qU, RU, DU);
+         VU && VU.xm && this.log.edit(nU(qU, RU, DU), performance.now())
```

#### 198. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7441-L7442` → after: `L5039-L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5039-L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5039-L5040) · [Before (L7441-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7441-L7442)

```diff
-       doesItemExist(rr, Lr) {
-         return this.doesCategoryExist(rr) && !(0, Pt.R)(this.info[rr].items[Lr])
+       sent(UU, oU, yU, qU, RU) {
+         this.log.sent(nU(UU.i, UU.j, UU.k), oU, yU, qU, RU, ZU, performance.now())
```

#### 199. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7444-L7445` → after: `L5042-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5042-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5042-L5043) · [Before (L7444-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7444-L7445)

```diff
-       itemHasRedDot(rr, Lr) {
-         return !0 === this.info[rr].items[Lr].redDot
+       received(UU) {
+         this.log.received(UU.meshJobId, UU.jobMs, performance.now())
```

#### 200. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7447-L7448` → after: `L5045-L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5045-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5045-L5046) · [Before (L7447-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7447-L7448)

```diff
-       updateItemRedDot(rr, Lr, tr) {
-         this.info[rr].items[Lr].redDot = tr
+       failed(UU) {
+         this.log.failed(UU)
```

#### 201. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7450-L7451` → after: `L5048-L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5048-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5048-L5049) · [Before (L7450-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7450-L7451)

```diff
-       shallowCopy() {
-         return new nk(this.info)
+       applied(UU, oU) {
+         this.log.applied(nU(UU.i, UU.j, UU.k), oU, performance.now())
```

#### 202. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7455-L7456` → after: `L5057-L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5057-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5057-L5076) · [Before (L7455-L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7455-L7456)

```diff
-     function Dk(rr, Lr) {
-       return `${rr}\x1f${Lr}`
+     function wU() {
+       return new Promise((UU => {
+         null !== PU && PU.reported >= VU ? UU() : pU = UU
+       }))
+     }
+ 
+     function KU() {
+       const UU = new TU;
+       return PU = UU, (0, DU.i)("remesh", (() => UU.dump())), (0, DU.c)("remeshStats", (() => {
+         console.log(UU.stats())
+       })), mU || (mU = !0, (0, qU.e)((UU => {
+         (0, DU.j)("remesh", UU)
+       }), wU)), UU
+     }
+ 
+     function FU(UU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 203. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7460-L7461` → after: `L5080-L5119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5080-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5080-L5119) · [Before (L7460-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7460-L7461)

```diff
-       const pr = nk.fromShopInfo(rr);
-       for (const br in rr) {
+       var qU;
+       null === (qU = CU) || void 0 === qU || qU.edit(UU, oU, yU)
+     }
+   },
+   41130: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => nU
+     });
+     var qU = yU(41132),
+       RU = yU(40950),
+       DU = yU(2772),
+       VU = yU(2895),
+       kU = yU(39235),
+       MU = yU(2794),
+       ZU = yU(41122);
+     let nU;
+ ... (24 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7463-L7469` → after: `L5121-L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5121-L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5121-L5153) · [Before (L7463-L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7463-L7469)

```diff
-         if (tr.doesCategoryExist(br)) {
-           (null === (sr = Lr[br]) || void 0 === sr ? void 0 : sr.redDot) === rr[br].redDot && pr.updateCategoryRedDot(br, tr.categoryHasRedDot(br));
-           for (const sr in rr[br].items) {
-             var Kr, Cr;
-             tr.doesItemExist(br, sr) && ((null === (Kr = Lr[br]) || void 0 === Kr || null === (Cr = Kr.items[sr]) || void 0 === Cr ? void 0 : Cr.redDot) === rr[br].items[sr].redDot && pr.updateItemRedDot(br, sr, tr.itemHasRedDot(br, sr)))
-           }
-         }
+         const {
+           Lh: qU
+         } = UU, ZU = null !== (hU = qU.MRU) && void 0 !== hU ? hU : qU.camera.roU(), nU = [ZU[0], ZU[1], ZU[2]];
+         (0, DU.sendColyMessage)(VU.$g, {
+           CV: oU,
+           wV: kU.typeObj.id,
+           KV: yU,
+           FV: TU,
+           eV: nU
+         });
+         const PU = (0, MU.d)(),
+           pU = (0, RU.m)(nU);
+         pU && PU.getClientPredictedOption(qU.zW, "predictDroppedItems") && PU.client.itemDropPrediction.predictPlayerDrop(TU, kU.typeObj.id, yU, kU.attributes, PU.getLifeformEyePos(qU.zW, !1), pU), UU.Lh.YG.BRU(UU.Lh.zW).setArmsAreSwinging();
+         const mU = (0, MU.g)().YG.PDU(UU.Lh.zW);
+         mU.hasSwingAnimation() && mU.trySwingBlock(Date.now()), (0, MU.d)().client.triggerGameCallback("onPlayerDropItem", UU.Lh.zW, kU.name, yU, oU)
+       } else(0, DU.sendColyMessage)(VU.ej, {
+ ... (17 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7472-L7478` → after: `L5156-L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5156-L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5156-L5169) · [Before (L7472-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7472-L7478)

```diff
-     }
- 
-     function Jk(rr, Lr, tr, pr) {
-       if (null !== Lr && !pr) return Lr;
-       if (null === tr || !rr[tr]) {
-         const Lr = (0, YC.o)(rr);
-         return Lr.length > 0 ? Lr[0] : null
+     }, TU.moveItemIntoIdxsClient = function(UU, oU, yU, qU, RU) {
+       const kU = UU.moveItemIntoIdxs(oU, yU, qU, RU),
+         {
+           actualMovedAmt: nU
+         } = kU;
+       if (0 !== nU) {
+         const UU = (0, MU.d)().client.inventoryPrediction.record(ZU.c.moveIntoIdxs(oU, yU, qU, nU));
+         (0, DU.sendColyMessage)(VU.Yh, {
+           UT: oU,
+           oT: yU,
+           yT: qU,
+           qT: nU,
+           FV: UU
+         })
```

#### 206. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7482-L7511` → after: `L5173-L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5173-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5173-L5222) · [Before (L7482-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7482-L7511)

```diff
- 
-     function Wk(rr, Lr, tr) {
-       if ((0, Pt.R)(rr) || 0 === Object.keys(rr).length) return {
-         shopInfo: {},
-         redDotInfo: nk.fromShopInfo({}),
-         selectedCategoryKey: null
-       };
-       const {
-         shopInfo: pr,
-         autoSelectCategory: sr
-       } = function(rr) {
-         const Lr = ir.siteUsedData[ir.siteUsed].adConfig.showRewardedAds,
-           tr = {};
-         let pr = null;
-         for (const sr in rr) {
-           const Kr = rr[sr],
- ... (14 more removed lines; see GitHub link above)
+   },
+   40778: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       d: () => MU,
+       g: () => VU,
+       h: () => ZU,
+       k: () => kU,
+       l: () => DU,
+       o: () => PU,
+       r: () => hU,
+       v: () => TU
+     });
+     var qU = yU(734),
+       RU = yU(40080);
+     const DU = {
+ ... (34 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7513-L7517` → after: `L5224-L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5224-L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5224-L5227) · [Before (L7513-L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7513-L7517)

```diff
-       }(rr);
-       return {
-         shopInfo: pr,
-         redDotInfo: Tk(pr, Lr.shopInfo, Lr.redDotInfo),
-         selectedCategoryKey: Jk(pr, sr, Lr.selectedCategoryKey, tr)
+       }
+       if (!(0, qU.P)(oU.kR)) {
+         const yU = UU.isEmitting();
+         oU.kR && !yU ? UU.start() : !oU.kR && yU && UU.stop()
```

#### 208. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7521-L7555` → after: `L5231-L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5231-L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5231-L5277) · [Before (L7521-L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7521-L7555)

```diff
-     function Pk(rr, Lr, tr, pr, sr) {
-       const Kr = {},
-         Cr = (rr, Lr, Cr, br) => {
-           var kr, Sr;
-           const Rr = Dk(rr, Lr),
-             Nr = null !== (kr = tr[Rr]) && void 0 !== kr ? kr : tr[Lr];
-           if (null !== (Sr = br.userInput) && void 0 !== Sr && Sr.type) switch (br.userInput.type) {
-             case "dropdown": {
-               var yr;
-               const rr = !Nr || !br.userInput.dropdownOptions.some((rr => (0, eC.e)(rr) === Nr)),
-                 Lr = br.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Cr || void 0 === Cr || null === (yr = Cr.userInput) || void 0 === yr ? void 0 : yr.type) || JSON.stringify(Cr.userInput.dropdownOptions) !== JSON.stringify(br.userInput.dropdownOpti … [truncated]
-                 tr = br.userInput,
-                 pr = !(0, Pt.R)(tr.initialValue) && tr.dropdownOptions.some((rr => (0, eC.e)(rr) === tr.initialValue));
-               var qr;
-               if (rr || Lr)
-                 if (pr) Kr[Rr] = null !== (qr = br.userInput.initialValue) && void 0 !== qr ? qr : null;
- ... (19 more removed lines; see GitHub link above)
+     function TU(UU, oU) {
+       const yU = UU.RP;
+       oU.worldOffset.x = -yU[0], oU.worldOffset.y = -yU[1], oU.worldOffset.z = -yU[2]
+     }
+ 
+     function hU(UU, oU) {
+       const yU = UU.maxEmitBox.x - UU.minEmitBox.x;
+       UU.minEmitBox.x = oU[0], UU.minEmitBox.y = oU[1], UU.minEmitBox.z = oU[2], UU.maxEmitBox.x = oU[0] + yU, UU.maxEmitBox.y = oU[1] + yU, UU.maxEmitBox.z = oU[2] + yU
+     }
+ 
+     function PU(UU, oU, yU) {
+       UU.minEmitBox.x = oU[0], UU.minEmitBox.y = oU[1], UU.minEmitBox.z = oU[2], UU.maxEmitBox.x = yU[0], UU.maxEmitBox.y = yU[1], UU.maxEmitBox.z = yU[2]
+     }
+   },
+   40982: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (31 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7557-L7562` → after: `L5279-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5279-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5279-L5337) · [Before (L7557-L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7557-L7562)

```diff
-         };
-       for (const kr in rr)
-         for (const tr in rr[kr].items) {
-           var br;
-           const pr = rr[kr].items[tr];
-           Cr(kr, tr, null === (br = Lr[kr]) || void 0 === br ? void 0 : br.items[tr], pr)
+           of this.ZV.values()) UU(oU[0], oU[1], oU[2])
+       }
+       addUnconfirmed(UU, oU, yU) {
+         this.add(UU, oU, yU, yU, !1)
+       }
+       removeIfUnconfirmed(UU, oU, yU) {
+         var qU;
+         0 !== this.ZV.size && !1 === (null === (qU = this.ZV.get(TU(UU, oU, yU))) || void 0 === qU ? void 0 : qU.confirmed) && this.remove(UU, oU, yU)
+       }
+       applyServerUpdate(UU) {
+         let {
+           ZV: oU,
+           MD: yU
+         } = UU;
+         for (const qU of yU) this.remove(qU[0], qU[1], qU[2]);
+         for (const {
+ ... (43 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7564-L7607` → after: `L5339-L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5339-L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5339-L5356) · [Before (L7564-L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7564-L7607)

```diff
-       return Kr
-     }
-     const Ok = (0, pr.memo)((function(rr) {
-       var Lr, tr;
-       let {
-         show: sr
-       } = rr;
-       const Kr = (0, st.g)("players", Xk),
-         br = (0, st.g)("players", Mk),
-         kr = (0, HC.e)(),
-         [Nr, qr] = (0, pr.useState)({
-           shopInfo: {},
-           userInputsPerItem: {},
-           redDotInfo: nk.fromShopInfo({}),
-           currencyAmounts: {},
-           selectedCategoryKey: null,
- ... (28 more removed lines; see GitHub link above)
+         if (VU().SV(MU.YG.SF(MU.zW), UU) > 64) return;
+         const CU = nU.h.itemsClient[oU].getGrowingMesh(),
+           wU = {
+             position: CU.position.clone(),
+             rotation: CU.rotation.clone(),
+             AT: CU.AT.clone()
+           };
+         (0, ZU.e)(wU, oU);
+         const KU = [.5 + wU.position.x, .5 + wU.position.y, .5 + wU.position.z];
+         CU.rotation.set(wU.rotation.x, wU.rotation.y, wU.rotation.z), (0, kU.q)(CU, 0, 0, 0);
+         const FU = MU.YG.add([UU[0], UU[1], UU[2]], 1, 1);
+         MU.YG.B5(FU, MU.YG.names.mesh, {
+           mesh: CU,
+           offset: KU
+         });
+         const eU = MU.KT.kUU(oU),
+ ... (2 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7609-L7634` → after: `L5358-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5358-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5358-L5453) · [Before (L7609-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7609-L7634)

```diff
-           awaitingPurchase: !1
-         } : rr)))
-       }), [sr]), (0, pr.useEffect)((() => () => {
-         gr.gameBridge.send("setShopOpen", !1), clearTimeout(xr.current)
-       }), []), (0, pr.useEffect)((() => {
-         var rr;
-         cr.current = Nr, (0, vk.c)((null !== (rr = lr.current) && void 0 !== rr ? rr : Nr).shopInfo, Nr.currencyAmounts)
-       }), [Nr]), (0, pr.useEffect)((() => {
-         if (null === ur) return;
-         return (0, fC.d)("pointerdown", (rr => {
-           const Lr = rr.target;
-           null !== Lr && void 0 !== Lr && Lr.closest(".ShopItem") || Hr(null)
-         }))
-       }), [ur]);
-       const Tr = rr => {
-           qr((Lr => ({
- ... (10 more removed lines; see GitHub link above)
+           centreOffsetY: KU[1],
+           halfHeight: lU
+         }), this.ZV.set(pU, {
+           pos: [UU[0], UU[1], UU[2]],
+           Wn: oU,
+           eId: FU,
+           landsAtMs: PU.endsAtMs,
+           confirmed: DU,
+           disposeAt: null
+         })
+       }
+       removeAll() {
+         for (const UU of [...this.ZV.values()]) this.remove(UU.pos[0], UU.pos[1], UU.pos[2])
+       }
+     }
+   },
+ ... (80 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7636-L7651` → after: `L5455-L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5455-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5455-L5479) · [Before (L7636-L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7636-L7651)

```diff
-           }), YC.c);
-           ar.current = rr, Tr({
-             onBoughtInfo: {
-               text: rr,
-               timeout: tr,
-               categoryKey: er.current
-             }
-           })
-         },
-         Wr = rr => {
-           const Lr = Wk(rr, Nr, !0);
-           return 0 === Object.keys(Lr.shopInfo).length && Er.d.set({
-             openEverythingMenuName: null
-           }), {
-             ...Lr,
-             userInputsPerItem: Pk(Lr.shopInfo, Nr.shopInfo, Nr.userInputsPerItem, Kr, br)
+           };
+         for (let UU = -1; UU <= 1; UU++)
+           for (let oU = -1; oU <= 1; oU++) pU([kU[0] + UU, kU[1], kU[2] + oU]);
+         for (let UU = 1; UU < 8; UU++) {
+           for (let oU = -1; oU <= 1; oU++) pU([kU[0] - 1, kU[1] + UU, kU[2] + oU]), pU([kU[0] + 1, kU[1] + UU, kU[2] + oU]), pU([kU[0] + oU, kU[1] + UU, kU[2] - 1]), pU([kU[0] + oU, kU[1] + UU, kU[2] + 1]);
+           pU([kU[0], kU[1] + UU, kU[2]], PU)
+         }
+         for (let UU = -3; UU <= 3; UU++)
+           for (let oU = -3; oU <= 3; oU++) 0 !== UU || 0 !== oU ? pU([kU[0] + UU, kU[1] + 8, kU[2] + oU]) : pU([kU[0] + UU, kU[1] + 8, kU[2] + oU], PU);
+         for (let UU = 8; UU < 10; UU++)
+           for (let oU = -3; oU <= 3; oU++) oU % 2 && (pU([kU[0] + oU, kU[1] + UU, kU[2] - 3]), pU([kU[0] + oU, kU[1] + UU, kU[2] + 3]), pU([kU[0] - 3, kU[1] + UU, kU[2] + oU]), pU([kU[0] + 3, kU[1] + UU, kU[2] + oU]));
+         return RU
+       },
+       YU = {
+         "Floor Creator": {
+           block: "Block of Gold",
+ ... (9 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7654-L7656` → after: `L5482-L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5482-L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5482-L5484) · [Before (L7654-L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7654-L7656)

```diff
-         Pr = () => {
-           var rr;
-           return null !== (rr = lr.current) && void 0 !== rr ? rr : Nr
+         "Ice Bridge": {
+           block: "Melting Ice",
+           makeGetPositions: JU
```

#### 214. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7658-L7663` → after: `L5486-L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5486-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5486-L5488) · [Before (L7658-L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7658-L7663)

```diff
-         or = rr => {
-           const Lr = Pr(),
-             tr = Wk(rr, Lr, !1);
-           lr.current = tr, (0, vk.c)(tr.shopInfo, cr.current.currencyAmounts);
-           const pr = tr.redDotInfo.anyCategoryHasRedDots();
-           pr !== Lr.redDotInfo.anyCategoryHasRedDots() && ot.l.qN("showShopIconRedDot", pr, !0)
+         "Maple Planks Bridge": {
+           block: "Maple Wood Planks",
+           makeGetPositions: JU
```

#### 215. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7665-L7674` → after: `L5490-L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5490-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5490-L5492) · [Before (L7665-L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7665-L7674)

```diff
-         Or = () => {
-           const rr = lr.current;
-           null !== rr && (lr.current = null, qr((Lr => {
-             const tr = Pk(rr.shopInfo, Lr.shopInfo, Lr.userInputsPerItem, Kr, br);
-             return {
-               ...Lr,
-               ...rr,
-               userInputsPerItem: tr
-             }
-           })))
+         "Messy Stone Bridge": {
+           block: "Messy Stone",
+           makeGetPositions: JU
```

#### 216. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7676-L7683` → after: `L5494-L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5494-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5494-L5614) · [Before (L7676-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7676-L7683)

```diff
-         Ar = (rr, Lr, tr) => {
-           const pr = Nr.selectedCategoryKey,
-             sr = Dk(pr, rr),
-             Kr = null !== tr && void 0 !== tr ? tr : Nr.userInputsPerItem[sr],
-             Cr = {
-               categoryKey: pr,
-               itemKey: rr,
-               userInput: Kr
+         ...MU.qd.reduce(((UU, oU) => (UU[`${oU} Popup Tower`] = {
+           block: `${oU} Wool`,
+           makeGetPositions: GU
+         }, UU)), {})
+       },
+       QU = Object.fromEntries(Object.entries(YU).map((UU => {
+         let [oU, {
+           block: yU,
+           makeGetPositions: qU
+         }] = UU;
+         return [oU, {
+           block: yU,
+           getPositions: qU(yU)
+         }]
+       }))),
+       AU = ["Updraft", "Snowdash", ...Object.keys(QU)];
+ ... (105 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7685-L7720` → after: `L5616-L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5616-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5616-L5623) · [Before (L7685-L7720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7685-L7720)

```diff
-           if (er.current = pr, Lr.isRewardedAd) {
-             if (Date.now() - vr.current < 5e3) return;
-             (0, oL.X)((() => {
-               var tr, pr, Kr;
-               console.log("bought rewarded ad");
-               const br = lr.current,
-                 kr = (null !== br && void 0 !== br ? br : cr.current).shopInfo,
-                 Sr = Cr.categoryKey ? null === (tr = kr[Cr.categoryKey]) || void 0 === tr ? void 0 : tr.items[rr] : null;
-               if (!Sr || !Sr.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
-               if (!((null === (pr = Lr.userInput) || void 0 === pr ? void 0 : pr.type) === (null === Sr || void 0 === Sr || null === (Kr = Sr.userInput) || void 0 === Kr ? void 0 : Kr.type))) return void console.warn("Shop item input type changed, early out");
-               const {
-                 shopInfo: Rr,
-                 userInputsPerItem: Nr
-               } = cr.current, yr = Mr.current;
-               Cr.userInput = (null === br ? Nr : Pk(br.shopInfo, Rr, Nr, yr.playerIds, yr.localPlayerId))[sr], gr.gameBridge.send("buyShopItem", Cr), Lr.onBoughtMessage && Jr(Lr.onBoughtMessage)
-             })), vr.current = Date.now()
- ... (20 more removed lines; see GitHub link above)
+             (0, CU.d)().ow(...UU, yU);
+             const oU = this.bloxd.client.inventoryPrediction.predict(this.Lh.MJ.creative ? null : HU.c.replace(this.selectedSlot, this.sG.name, "Bucket", {}));
+             return (0, FU.sendColyMessage)(eU.ti, {
+               HZ: UU,
+               FV: oU
+             }), lU.b.play((0, sU.e)("bucketEmpty"), 1), {
+               tookAction: !0,
+               preventAttack: !0
```

#### 218. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7791-L7792` → after: `L5627-L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5627-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5627-L5628) · [Before (L7791-L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7791-L7792)

```diff
-             ...rr,
-             ...Lr
+             tookAction: !1,
+             preventAttack: !1
```

#### 219. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7794-L7959` → after: `L5630-L5742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5630-L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5630-L5742) · [Before (L7794-L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7794-L7959)

```diff
-         })) : or(Pr().shopInfo))
-       }), [Kr, br]);
-       const hr = Nr.selectedCategoryKey,
-         mr = (0, ib.h)(),
-         Gr = (rr, Lr) => (0, YC.f)(Nr.currencyAmounts, rr, Lr),
-         Qr = (rr, Lr) => {
-           var tr, pr, sr;
-           const Kr = Dk(hr, rr),
-             br = Nr.shopInfo[hr].items[rr],
-             kr = mr ? br : function(rr) {
-               var Lr, tr, pr, sr, Kr;
-               const Cr = rr.ifHyperRankUnsold;
-               if (!Cr) return rr;
-               return {
-                 ...rr,
-                 canBuy: null !== (Lr = Cr.canBuy) && void 0 !== Lr ? Lr : rr.canBuy,
- ... (150 more removed lines; see GitHub link above)
+         }, this.Lh = (0, CU.g)(), this.bloxd = (0, CU.d)(), this.inven = this.Lh.YG.SRU(this.Lh.zW), this.selectedSlot = this.inven.getSelectedSlotIndex()
+       }
+       performPrimaryFire() {
+         const UU = [this.checkThrowables];
+         for (const oU of UU) {
+           const UU = oU.call(this);
+           if (UU) return UU
+         }
+         return {
+           tookAction: !1,
+           preventAttack: !1
+         }
+       }
+       performGliderBoost() {
+         const UU = this.checkGliderFuel();
+         return UU || {
+ ... (97 more added lines; see GitHub link above)
```

#### 220. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7961-L7995` → after: `L5744-L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R5744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L5744-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L5744-L6148) · [Before (L7961-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7961-L7995)

```diff
-           return !!Lr && !(null === (tr = rr[Lr]) || void 0 === tr || !tr.loadout)
-         }(Nr.shopInfo, hr),
-         rL = () => {
-           (0, EC.g)({
-             page: (0, EC.d)(),
-             source: "shop"
-           })
-         },
-         LL = (0, Zk.o)(Nr.shopInfo),
-         tL = (0, yr.jsx)("div", {
-           className: Cr()("ShopOnBoughtInfo", {
-             ShopOnBoughtInfoShow: null !== Nr.onBoughtInfo
-           }),
-           children: (0, yr.jsx)(cC.c, {
-             text: ar.current
-           })
- ... (19 more removed lines; see GitHub link above)
+           let UU = null === (DU = this.Lh.dqU) || void 0 === DU ? void 0 : DU.OC,
+             oU = XU;
+           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (UU = this.aV, oU = this.targetBlock), UU) return this.tryPutDownFluid(UU, oU, RU)
+         }
+       }
+       checkBowlHarvest() {
+         if (!this.sG) return;
+         if ("Bowl" !== this.sG.name && (!this.sG.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.sG.name)) return;
+         if (this.targetBlock !== (0, ZU.j)("Cranberries_stage2")) return;
+         if (!this.bloxd.playerCanChangePos(this.Lh.zW, ...this.aV)) return;
+         const UU = (0, ZU.j)("Cranberries_stage1");
+         let oU = this.selectedSlot;
+         if ("Bowl" === this.sG.name && this.sG.amount > 1 && (oU = this.inven.getFreeInventoryPosition(), null === oU)) return;
+         this.bloxd.ow(...this.aV, UU);
+         const yU = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.sG.name) + 1),
+           qU = this.bloxd.client.inventoryPrediction.predict(HU.c.fillContainer(this.selectedSlot, this.sG.name, yU, oU));
+ ... (389 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L7997-L8004` → after: `L6150-L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L6150-L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L6150-L6176) · [Before (L7997-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L7997-L8004)

```diff
-                 return rr === hb ? {
-                   id: rr,
-                   title: "loadoutShop:title",
-                   redDot: !1
-                 } : {
-                   id: rr,
-                   title: null !== (Lr = Nr.shopInfo[rr].customTitle) && void 0 !== Lr ? Lr : rr,
-                   redDot: Nr.redDotInfo.categoryHasRedDot(rr)
+                 Do(UU = function(...oU) {
+                   return Do(oU[qo[2]] = 7, oU[qo[19]] = qo[0]), oU[qo[8]] >= oU[qo[1]].length ? qo[17] : void 0 !== oU[qo[7]]["" + oU[qo[18]] + oU[qo[6]] + oU[qo[8]]] ? oU[qo[7]]["" + oU[qo[18]] + oU[qo[6]] + oU[qo[8]]] : (oU[qo[1]][oU[qo[8]]] === oU[qo[3]][oU[qo[18]]] && oU[qo[1 … [truncated]
+                 }, console.log((function(oU, yU, qU) {
+                   return qU.length !== oU.length + yU.length ? qo[0] : UU(oU, yU, qU, qo[3], qo[3], qo[3], {})
+                 })))
+               }
+               "s6OD83" in Ro && qU(), oU[qo[10]] = oU[qo[10]] | qo[8]
+             } else {
+               function RU(...UU) {
+                 Do(UU[qo[2]] = qo[3], UU[qo[27]] = function(...UU) {
+                   if (Do(UU[qo[2]] = qo[4], UU[qo[9]] = UU[qo[3]].length), UU[qo[9]] < qo[1]) return qo[3];
+                   if (Do(UU[qo[21]] = Math.max(...UU[qo[3]]), UU[qo[20]] = Math.min(...UU[qo[3]])), UU[qo[21]] === UU[qo[20]]) return qo[3];
+                   for (Do(UU[-qo[23]] = Array(UU[qo[9]] - qo[4]).fill(Number.MAX_SAFE_INTEGER), UU[qo[13]] = Array(UU[qo[9]] - qo[4]).fill(Number.MIN_SAFE_INTEGER), UU[qo[7]] = Math.ceil((UU[qo[21]] - UU[qo[20]]) / (UU[qo[9]] - qo[4])), UU[qo[11]] = qo[3]), UU[qo[22]] = qo[3]; UU … [truncated]
+                   for (Do(UU[qo[25]] = Number.MIN_SAFE_INTEGER, UU[qo[26]] = UU[qo[20]]), UU[qo[24]] = qo[3]; UU[qo[24]] < UU[qo[9]] - qo[4]; UU[qo[24]]++) UU[-qo[23]][UU[qo[24]]] === Number.MAX_SAFE_INTEGER && UU[qo[13]][UU[qo[24]]] === Number.MIN_SAFE_INTEGER || Do(UU[qo[25]] = … [truncated]
+                   return UU[qo[25]] = Math.max(UU[qo[25]], UU[qo[21]] - UU[qo[26]]), UU[qo[25]]
+                 }, console.log(UU[qo[27]]))
+ ... (11 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8006-L8071` → after: `L6178-L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L6178-L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L6178-L6473) · [Before (L8006-L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8006-L8071)

```diff
-               })),
-               link: kr ? {
-                 faIcon: "users-gear",
-                 title: "lobbyManageEntry:manageLobby",
-                 onClick: rL
-               } : void 0,
-               selectedItemId: Ur ? hb : hr,
-               onClick: rr => {
-                 rr !== hb ? Xr(rr) : Ur || Xr(mb(Nr.shopInfo)[0].categoryKey)
-               },
-               padStartsOnTab: (0, uC.f)(hr)
-             }), (0, yr.jsx)("div", {
-               className: "MenuSideBarFooter",
-               children: Nr.currencyAmounts && Object.keys(Nr.currencyAmounts).map((rr => {
-                 const Lr = Nr.currencyAmounts[rr];
-                 return Lr.hidden ? null : (0, yr.jsx)(ik, {
- ... (50 more removed lines; see GitHub link above)
+                 "duiuBD" in Ro && DU(), oU[qo[10]] = oU[qo[10]] | qo[18]
+               }
+             }
+           }
+         else oU[qo[10]] = oU[qo[10]] | qo[4];
+         return oU[qo[10]]
+       }
+     })()
+   },
+   40962: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
+     });
+     let qU = function(UU) {
+       return UU[UU.HIT_ENTITY = 0] = "HIT_ENTITY", UU[UU.HIT_BLOCK = 1] = "HIT_BLOCK", UU[UU.HIT_NOTHING = 2] = "HIT_NOTHING", UU
+     }({})
+ ... (280 more added lines; see GitHub link above)
```

#### 223. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8073-L8097` → after: `L6475-L6476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L6475-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L6475-L6476) · [Before (L8073-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8073-L8097)

```diff
-     function Ak(rr) {
-       let {
-         item: Lr,
-         cost: tr,
-         currencyAmounts: pr
-       } = rr;
-       const sr = !isNaN(tr) && 0 !== tr && (0, YC.i)(pr, Lr.currency);
-       let Kr = null;
-       return Lr.buyButtonText ? Kr = Lr.buyButtonText : sr ? (Kr = tr, Lr.sell && (Kr = -1 * tr), Kr = Kr.toString()) : 0 === tr ? Kr = "Free" : Lr.isRewardedAd && (Kr = "Watch ad"), (0, Pt.R)(Kr) || " " === Kr ? null : (0, yr.jsxs)("div", {
-         className: "BuyItemCostAndIcon",
-         children: [sr && (0, yr.jsx)("div", {
-           style: {
-             color: pr[Lr.currency].iconColour
-           },
-           className: "BuyItemIcon",
-           children: (0, yr.jsx)(sk, {
- ... (9 more removed lines; see GitHub link above)
+     function AU(...UU) {
+       return UU[QU[13]] = QU[2], typeof rU !== QU[19] && rU ? (new rU).decode(new aU(UU[QU[1]])) : typeof OU !== QU[19] && OU ? OU.from(UU[QU[1]]).toString("utf-8") : YU(UU[QU[1]])
```

#### 224. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8100-L8135` → after: `L6479-L6637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L6479-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L6479-L6637) · [Before (L8100-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8100-L8135)

```diff
-     function dk(rr) {
-       let {
-         item: Lr,
-         currInput: tr,
-         updateInput: sr,
-         onSubmit: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, kr.z)(), br = (0, pr.useRef)(null);
-       if ((0, pr.useEffect)((() => {
-           const rr = br.current;
-           rr && rr.value !== tr && document.activeElement !== rr && (rr.value = null !== tr && void 0 !== tr ? tr : "")
-         }), [tr]), !Lr.userInput) return null;
-       let Sr = Lr.userInput;
-       if (jr.featureFlags.sanitizeShopInput && "text" === Lr.userInput.type && (Sr = {
- ... (20 more removed lines; see GitHub link above)
+     function HU() {}
+ 
+     function bU() {
+       bU = function() {}
+     }
+     bU(eU = {}, lU = ["4|J`>dfes[y*iz7oQrmLzv(l[W)=gnJr=XxZD0Slj8S", 'ir5?}D.Bj8Ax[Ph3F`|"{vd+%/C||jE', '=__`yf`D<[kyb0};m:~EZGv2@[gl=n<;%Wp_K4r(4Hi"opBt0zdE', "EKy_OfIO([03{I`Y503Z+*WMQ[v3z@RW1Nx{6;O[RNi)`drSnKjVDM2(z", "]sBK0;=~xy!*[d#YaNME7eDBC:I~2t{In2Eq|6V2Q2Rw*J5;`RRVFGQ(E" … [truncated]
+       bU(UU[QU[13]] = QU[1], UU[QU[17]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], UU[QU[14]] = QU[20], UU[QU[15]] = []);
+       try {
+ ... (143 more added lines; see GitHub link above)
```

#### 225. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8137-L8149` → after: `L6639-L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L6639-L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L6639-L6678) · [Before (L8137-L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8137-L8149)

```diff
-       if ("dropdown" === Sr.type) {
-         console.assert(void 0 !== tr, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Lr)}`);
-         const rr = Sr.autoSubmit;
-         return (0, yr.jsx)("div", {
-           className: "ShopItemUserInput ShopItemUserInputDropdown",
-           children: (0, yr.jsx)(tt.b, {
-             options: Sr.dropdownOptions.map((rr => (0, eC.e)(rr))),
-             value: tr,
-             onChange: Lr => {
-               let {
-                 value: tr
-               } = Lr;
-               sr(tr), rr && Kr(tr)
+     })(), (() => {
+       if (QU[61]) {
+         function UU(UU) {
+           var oU, yU, qU, RU, DU, VU, kU;
+           for (bU(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = QU[1], DU = QU[1], VU = -QU[2]), kU = QU[1]; kU < yU; kU++) {
+             var MU = 'qNjEsfG"Iu1)Hrd4^{KSa+3A;vR.0D#@mLYn*=]xz}MP5UTt,&yBeb_ZQk!p`7:g892c6[?WlhCw~>FiVJ/o<(|O%$X'.indexOf(oU[kU]);
+             if (MU !== -QU[2])
+               if (VU < QU[1]) VU = MU;
+               else {
+                 bU(VU += MU * QU[31], RU |= VU << DU, DU += (VU & QU[37]) > QU[38] ? QU[39] : QU[40]);
+                 do {
+                   bU(qU.push(RU & QU[12]), RU >>= QU[11], DU -= QU[11])
+                 } while (DU > QU[7]);
+                 VU = -QU[2]
+               }
+           }
+ ... (24 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8151-L8152` → after: `L6680-L34542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L6680-L34542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L6680-L34542) · [Before (L8151-L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8151-L8152)

```diff
-           })
-         })
+ 
+             function oU(...oU) {
+               return oU[QU[13]] = QU[2], typeof eU[oU[QU[1]]] === QU[19] ? eU[oU[QU[1]]] = UU(lU[oU[QU[1]]]) : eU[oU[QU[1]]]
+             }
+             let qU = {
+               18: oU(QU[18]) + oU(151),
+               [oU(152) + QU[14]]: oU(153) + "3z",
+               [oU(QU[66])]: oU(155),
+               [oU(156) + oU(157)]: "1t",
+               [oU(QU[30])]: oU(159) + "2",
+               [oU(QU[43])]: oU(161) + oU(162),
+               [oU(163)]: oU(164) + oU(165) + "v",
+               [oU(166)]: oU(QU[51]) + oU(168),
+               [oU(169)]: oU(170) + oU(171)
+             };
+             bU(yU = QU[61], (0, kU[oU(172)])(ZU.Mi, qU))
+ ... (27847 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8154-L8222` → after: `L34544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34544) · [Before (L8154-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8154-L8222)

```diff
-       return "player" === Sr.type ? (0, yr.jsx)(Ik, {
-         userInput: Sr,
-         currInput: tr,
-         updateInput: sr
-       }) : "color" === Sr.type ? (0, yr.jsx)("div", {
-         className: "ShopItemUserInput ShopItemUserInputColor",
-         children: (0, yr.jsx)("input", {
-           type: "color",
-           value: tr,
-           onChange: rr => {
-             sr(rr.target.value)
-           }
-         })
-       }) : null
-     }
- 
- ... (53 more removed lines; see GitHub link above)
+     };
```

#### 228. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8224-L8228` → after: `L34546-L34549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34546-L34549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34546-L34549) · [Before (L8224-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8224-L8228)

```diff
-     function Vk(rr) {
-       let {
-         show: Lr
-       } = rr;
-       return Lr ? (0, yr.jsx)(zk, {}) : null
+     function TU(UU, oU, yU, qU) {
+       var RU, DU, VU;
+       const kU = nU[UU];
+       return null !== (RU = null === kU || void 0 === kU || null === (DU = kU.isDisabled) || void 0 === DU ? void 0 : DU.call(kU, oU)) && void 0 !== RU && RU || !yU || !qU && null !== (VU = null === kU || void 0 === kU ? void 0 : kU.devOnly) && void 0 !== VU && VU
```

#### 229. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8232-L8243` → after: `L34557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34557) · [Before (L8232-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8232-L8243)

```diff
-       const rr = (0, HC.e)();
-       return (0, yr.jsxs)(yr.Fragment, {
-         children: [(0, yr.jsx)(mk, {}), (0, yr.jsxs)(pr.Suspense, {
-           fallback: (0, yr.jsx)("div", {
-             className: "CharacterCustomisationLoading",
-             children: (0, yr.jsx)(ur.e, {})
-           }),
-           children: [rr && (0, yr.jsx)(Qk, {
-             leaderboard: (0, yr.jsx)(Gk, {})
-           }), !rr && (0, yr.jsx)(Gk, {})]
-         })]
-       })
+       return Object.fromEntries(DU.t.map((UU => [(0, VU.Gc)(UU), pU(UU, [`Mob ${UU} Spawn Egg`])])))
```

#### 230. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8261-L8269` → after: `L34561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34561) · [Before (L8261-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8261-L8269)

```diff
-       try {
-         const rr = gt.h.getItem(NS);
-         return Array.isArray(rr) ? rr.filter((rr => "string" === typeof(null === rr || void 0 === rr ? void 0 : rr.name) && rr.name.length > 0)).map((rr => ({
-           name: rr.name,
-           cosmetics: rr.cosmetics && "object" === typeof rr.cosmetics ? rr.cosmetics : null
-         }))) : []
-       } catch {
-         return []
-       }
+       return Object.fromEntries(DU.t.map((UU => [(0, VU.Kc)(UU), pU(UU, [`${UU} Mob Spawner Block`])])))
```

#### 231. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8273-L8360` → after: `L34565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34565) · [Before (L8273-L8360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8273-L8360)

```diff
-       var tr;
-       const [sr, Kr] = (0, pr.useState)(""), [Cr, br] = (0, pr.useState)("search"), [kr, Sr] = (0, pr.useState)(null), [Rr, Nr] = (0, pr.useState)(null), yr = (0, pr.useRef)(null), qr = (0, pr.useRef)(null);
-       (0, pr.useEffect)((() => () => {
-         yr.current && clearTimeout(yr.current)
-       }), []), (0, pr.useEffect)((() => {
-         Lr || er()
-       }), [Lr]);
-       const Br = null !== (tr = null === kr || void 0 === kr ? void 0 : kr.name) && void 0 !== tr ? tr : null;
- 
-       function ar() {
-         yr.current && (clearTimeout(yr.current), yr.current = null)
-       }
- 
-       function er() {
-         ar(), Kr(""), br("search"), Sr(null)
-       }(0, pr.useEffect)((() => {
- ... (72 more removed lines; see GitHub link above)
+       const yU = DU.f.includes(UU);
```

#### 232. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8362-L8400` → after: `L34567-L34569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34567-L34569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34567-L34569) · [Before (L8362-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8362-L8400)

```diff
-         query: sr,
-         via: Cr,
-         recipient: Zr,
-         recipientCosmetics: wr,
-         type: function(rr) {
-           Kr(rr), br("search"), ar();
-           const Lr = rr.trim();
-           Lr ? yr.current = setTimeout((() => {
-             Sr({
-               name: Lr,
-               source: "typed"
-             })
-           }), 400) : Sr(null)
-         },
-         choose: function(rr, Lr) {
-           ar(), Kr(rr), br("typed" === Lr ? "search" : "prefilled" === Lr ? "prefilled" : "suggestion"), Sr({
- ... (23 more removed lines; see GitHub link above)
+         altNames: oU,
+         showOnlyInSearch: yU,
+         isDisabled: yU ? ZU : void 0
```

#### 233. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8403-L8411` → after: `L34572-L34656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34572-L34656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34572-L34656) · [Before (L8403-L8411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8403-L8411)

```diff
-     var aS = tr(3313),
-       eS = tr(5859),
-       ZS = tr(258),
-       vS = tr(4306);
-     const wS = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
-     var xS = tr(3241),
-       jS = tr(655),
-       gS = tr(3534),
-       cS = tr(3947);
+   },
+   40934: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => KU,
+       g: () => CU,
+       j: () => wU,
+       m: () => FU
+     });
+     var qU = yU(727),
+       RU = yU(734);
+     const DU = {
+       "Sun Panel": "Solar Panel",
+       "Shaft Hopper": "Forge Hopper"
+     };
+     const VU = {
+         ...DU,
+ ... (69 more added lines; see GitHub link above)
```

#### 234. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8413-L8422` → after: `L34658-L34659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34658-L34659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34658-L34659) · [Before (L8413-L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8413-L8422)

```diff
-     function lS(rr) {
-       let {
-         cosmetics: Lr
-       } = rr;
-       return (0, yr.jsx)("span", {
-         className: "StoreRecipientAvatar",
-         children: (0, yr.jsx)(gS.d, {
-           cosmetics: Lr
-         })
-       })
+     function MU(UU, oU) {
+       return UU in kU ? kU[UU] : ZU(UU, oU)
```

#### 235. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8426-L8434` → after: `L34663-L34670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34663-L34670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34663-L34670) · [Before (L8426-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8426-L8434)

```diff
-       var tr, pr;
-       const sr = null !== (tr = rr.friend) && void 0 !== tr ? tr : {
-         isError: !1,
-         name: rr.name,
-         ranks: [],
-         cosmetics: null !== (pr = rr.cosmetics) && void 0 !== pr ? pr : {},
-         nameColour: jS.e,
-         location: {
-           status: "noGamePlayed"
+       if (UU in VU) return VU[UU];
+       const yU = UU.indexOf("|");
+       if (-1 !== yU) {
+         var qU;
+         const RU = null !== (qU = null === oU || void 0 === oU ? void 0 : oU.rootName) && void 0 !== qU ? qU : UU.substring(0, yU);
+         if (RU in VU) {
+           const qU = oU ? oU.metaStr ? `|${oU.metaStr}` : "" : UU.substring(yU);
+           return `${VU[RU]}${qU}`
```

#### 236. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8436-L8440` → after: `L34672-L34673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34672-L34673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34672-L34673) · [Before (L8436-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8436-L8440)

```diff
-       };
-       return Lr ? {
-         ...sr,
-         cosmetics: Lr
-       } : sr
+       }
+       return UU
```

#### 237. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8443-L8451` → after: `L34676-L34688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34676-L34688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34676-L34688) · [Before (L8443-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8443-L8451)

```diff
-     function uS(rr) {
-       let {
-         pending: Lr
-       } = rr;
-       return (0, yr.jsx)("span", {
-         className: "StoreRecipientLoader",
-         children: Lr && (0, yr.jsx)(ur.e, {})
-       })
-     }
+     function nU(UU, oU) {
+       if (!oU) return void(UU.amount = null);
+       const yU = UU.amount;
+       null === yU || void 0 === yU ? UU.amount = 1 : Number.isInteger(yU) || (UU.amount = function(UU) {
+         const oU = "number" === typeof UU || "string" === typeof UU || "boolean" === typeof UU ? Number(UU) : NaN;
+         return oU > 0 && oU !== 1 / 0 ? Math.max(1, Math.floor(oU)) : 0
+       }(yU))
+     }
+     var TU = yU(39906),
+       hU = yU(40941),
+       PU = yU(39697),
+       pU = yU(224),
+       mU = yU(40721);
```

#### 238. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8454-L8484` → after: `L34691-L34692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34691-L34692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34691-L34692) · [Before (L8454-L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8454-L8484)

```diff
-       var Lr;
-       let {
-         selfName: tr,
-         giftRecipient: sr,
-         suggestionsVersion: Kr,
-         pulseSignal: Sr,
-         disabled: Nr
-       } = rr;
-       const {
-         t: qr
-       } = (0, kr.z)(), Br = (0, bL.g)(), ar = (0, pr.useRef)(null), er = (0, pr.useRef)(null), {
-         query: Zr,
-         via: vr,
-         recipient: wr,
-         recipientCosmetics: xr
-       } = sr, gr = (0, RS.p)(Zr), cr = (0, pr.useMemo)((() => {
- ... (15 more removed lines; see GitHub link above)
+       return UU && JSON.parse(JSON.stringify(UU))
+     }
```

#### 239. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8486-L8490` → after: `L34694-L34699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34694-L34699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34694-L34699) · [Before (L8486-L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8486-L8490)

```diff
-       function nr() {
-         "self" !== gr && (0, uL.reportAnalyticsClick)({
-           id: "store.mode",
-           value: "self"
-         }), sr.clear()
+     function wU(UU, oU) {
+       return (0, hU.d)(TU.p[UU], oU)
+     }
+     class KU {
+       constructor(UU, oU, yU) {
+         this.Lh = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.Lh = UU, this.state = oU, this.numSlots = yU, this.items = new Array(this.numSlots) … [truncated]
```

#### 240. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8492-L8580` → after: `L34701-L34706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34701-L34706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34701-L34706) · [Before (L8492-L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8492-L8580)

```diff
- 
-       function Dr(rr) {
-         var Lr, tr;
-         if (Nr) return;
-         if (" " === rr.key || "Enter" === rr.key) return rr.preventDefault(), void rr.currentTarget.click();
-         const pr = Array.from(null !== (Lr = null === (tr = er.current) || void 0 === tr ? void 0 : tr.querySelectorAll("[role=radio]")) && void 0 !== Lr ? Lr : []),
-           sr = pr.indexOf(rr.currentTarget);
-         let Kr;
-         "ArrowRight" === rr.key || "ArrowDown" === rr.key ? Kr = pr[(sr + 1) % pr.length] : "ArrowLeft" === rr.key || "ArrowUp" === rr.key ? Kr = pr[(sr - 1 + pr.length) % pr.length] : "Home" === rr.key ? Kr = pr[0] : "End" === rr.key && (Kr = pr[pr.length - 1]), Kr && (rr.preven … [truncated]
-       }(0, pr.useEffect)((() => {
-         var rr;
-         Sr > ir.current && !Nr && (ir.current = Sr, null === (rr = ar.current) || void 0 === rr || rr.focus())
-       }), [Sr, Nr]);
-       const Tr = "self" === gr,
-         Jr = null !== (Lr = null === ur || void 0 === ur ? void 0 : ur.name) && void 0 !== Lr ? Lr : null,
-         Wr = "error" === wr.status ? wr.error : null,
- ... (73 more removed lines; see GitHub link above)
+       stringify() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length;
+         const yU = [];
+         for (let RU = UU; RU < oU; RU++)
+           if (this.items[RU]) {
```

#### 241. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8582-L8620` → after: `L34708-L34716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34708-L34716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34708-L34716) · [Before (L8582-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8582-L8620)

```diff
-             null === (rr = ar.current) || void 0 === rr || rr.focus()
-           },
-           children: [Er && "found" === wr.status && xr && (0, yr.jsx)(lS, {
-             cosmetics: xr
-           }), !(Er && "found" === wr.status && xr) && (0, yr.jsx)(br.d, {
-             name: "magnifying-glass",
-             className: "StoreRecipientSearchIcon"
-           }), (0, yr.jsx)(fr.b, {
-             className: "StoreRecipientSearchInput",
-             domRef: ar,
-             placeholderText: qr("store:searchName"),
-             defaultValue: Yr,
-             maxLength: Pr.f,
-             onValueChange: function(rr) {
-               "gift" !== gr && rr.trim() && (0, uL.reportAnalyticsClick)({
-                 id: "store.mode",
- ... (23 more removed lines; see GitHub link above)
+             const {
+               name: UU,
+               amount: oU,
+               attributes: DU
+             } = this.items[RU];
+             yU.push({
+               name: null !== (qU = TU.p[UU]) && void 0 !== qU && qU.keepMetaInChest ? UU : this.Lh.bloxd.getMetaInfo(UU).rootName,
+               amount: oU,
+               attributes: DU
```

#### 242. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8622-L8699` → after: `L34718-L34727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34718-L34727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34718-L34727) · [Before (L8622-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8622-L8699)

```diff
-           })]
-         }, Sr), Wr && (0, yr.jsx)("div", {
-           className: Cr()("StoreRecipientPopover", {
-             StoreRecipientPopoverSoft: or
-           }),
-           role: "status",
-           children: qr(Wr)
-         })]
-       })
-     }
-     var ES = tr(7827),
-       YS = tr(1789),
-       FS = tr(5166),
-       iS = tr(4653),
-       nS = tr(35995),
-       DS = tr(5192),
- ... (62 more removed lines; see GitHub link above)
+           } else yU.push(null);
+         return (0, RU.K)(yU)
+       }
+       loadFromString(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const qU = JSON.parse(UU),
+           RU = yU ? MU : ZU,
+           DU = Math.min(qU.length, this.items.length);
+         for (let kU = 0; kU < DU; kU++) {
```

#### 243. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8701` → after: `L34729-L34862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34729-L34862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34729-L34862) · [Before (L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8701)

```diff
-           return {
+           const UU = qU[kU];
+           if (!UU || "string" !== typeof UU.name) {
+             this.items[kU] = null;
+             continue
+           }
+           UU.name = RU(UU.name, null === (VU = this.Lh.bloxd.KT.metadatas[UU.name]) || void 0 === VU ? void 0 : VU.meta);
+           if (nU(UU, void 0 !== this.Lh.bloxd.KT.metadatas[UU.name] && this.Lh.bloxd.getItemTypeObj(UU.name).stackable), !this.checkItem(UU)) {
+             this.items[kU] = null;
+             continue
+           }
+           const {
+             name: oU,
+             amount: yU
+           } = UU, DU = wU(oU, UU.attributes);
+           DU.customAttributes || (DU.customAttributes = {}), this.items[kU] = {
+             name: oU,
+ ... (118 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8703-L8704` → after: `L34864-L34866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34864-L34866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34864-L34866) · [Before (L8703-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8703-L8704)

```diff
-             ranks: [Ir.f.rank],
-             nameColour: null !== (rr = tr.nameColour) && void 0 !== rr ? rr : jS.e
+             amount: yU,
+             typeObj: RU,
+             attributes: qU
```

#### 245. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8789-L8790` → after: `L34869-L34941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34869-L34941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34869-L34941) · [Before (L8789-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8789-L8790)

```diff
-         return Sr(), rr.addEventListener("ended", tr), () => {
-           clearTimeout(Lr), rr.removeEventListener("ended", tr)
+         this.update(!0)
+       }
+       getFreeInventoryPosition() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qU.c.length;
+         return this.getFreeSlotBoundIdxs(0, this.items.length - UU)
+       }
+       getNumFreeSlots() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qU.c.length,
+           oU = 0;
+         for (let yU = 0; yU < this.items.length - UU; yU++) null === this.items[yU] && oU++;
+         return oU
+       }
+       getFreeSlotBoundIdxs(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - qU.c.length;
+         for (let yU = UU; yU < Math.min(oU, this.items.length); yU++)
+           if (null === this.items[yU]) return yU;
+ ... (57 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8792-L8821` → after: `L34943-L34949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34943-L34949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34943-L34949) · [Before (L8792-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8792-L8821)

```diff
-       }), [Sr]), (0, yr.jsxs)("div", {
-         className: "StoreSuperRankVideo",
-         children: [(0, yr.jsx)("video", {
-           ref: sr,
-           src: `${PL.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
-           poster: dS,
-           muted: !0,
-           playsInline: !0,
-           controls: "playing" === Lr,
-           onPlaying: () => {
-             tr("playing")
-           },
-           onError: () => {
-             tr("failed")
-           }
-         }), ("failed" === Lr || "loading" === Lr) && (0, yr.jsx)("div", {
- ... (14 more removed lines; see GitHub link above)
+         return oU
+       }
+       checkItem(UU) {
+         if (!this.Lh.bloxd.KT.metadatas[UU.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${UU.name}`).stack), !1;
+         const oU = this.Lh.bloxd.getItemTypeObj(UU.name);
+         return oU.stackable && null === UU.amount ? (console.error(new Error(`Checked stackable item ${UU.name} with null amount`).stack), !1) : oU.stackable || null === UU.amount ? oU.stackable && UU.amount <= 0 ? (console.error(new Error(`Checked stackable item ${UU.name} with  … [truncated]
+       }
```

#### 247. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8825-L8901` → after: `L34953-L34958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34953-L34958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34953-L34958) · [Before (L8825-L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8825-L8901)

```diff
-       let {
-         tierId: Lr,
-         wearer: tr,
-         onBack: pr,
-         cta: sr,
-         recipient: Kr,
-         afterCta: br
-       } = rr;
-       const {
-         t: Sr
-       } = (0, kr.z)(), Nr = "hyper" === (0, Xr.l)(Lr).look;
-       return (0, yr.jsxs)("div", {
-         className: Cr()("StoreSuperRankDetail", {
-           StoreHyperRankDetail: Nr
-         }),
-         children: [(0, yr.jsxs)("div", {
- ... (61 more removed lines; see GitHub link above)
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RU.l;
+       return new KU(UU, eU(oU, (UU => {
+         null === yU || void 0 === yU || yU(UU)
+       })), qU)
```

#### 248. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8905-L8907` → after: `L34962-L34968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34962-L34968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34962-L34968) · [Before (L8905-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8905-L8907)

```diff
-       return 1 === Lr ? rr("store:oneDayLeft") : rr("store:daysLeft", {
-         days: Lr
-       })
+       return {
+         I5: UU,
+         selectedItem: null,
+         inventory: null,
+         opWrapper: null,
+         onInventoryUpdate: oU
+       }
```

#### 249. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8909-L8930` → after: `L34970-L35063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R34970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L34970-L35063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L34970-L35063) · [Before (L8909-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8909-L8930)

```diff
- 
-     function QS(rr) {
-       let {
-         daysLeft: Lr,
-         totalDays: tr,
-         urgent: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, kr.z)(), Kr = tr > 0 ? Math.min(1, Math.max(.03, Lr / tr)) : 1;
-       return (0, yr.jsxs)("div", {
-         className: Cr()("StoreSuperRankMeterArea", {
-           StoreSuperRankMeterUrgent: pr
-         }),
-         children: [(0, yr.jsx)("span", {
-           className: "StoreSuperRankDaysLeft",
- ... (6 more removed lines; see GitHub link above)
+   },
+   41132: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => nU
+     });
+     var qU = yU(727),
+       RU = yU(224),
+       DU = yU(41134),
+       VU = yU(734),
+       kU = yU(40934),
+       MU = yU(39697),
+       ZU = yU(411);
+     class nU {
+       constructor(UU, oU, yU) {
+         this.callbacks = yU, this.Lh = void 0, this.playerInventory = void 0, this.JD = null, this.GD = null, this.YD = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.Lh = UU, this.playerInventory = oU
+       }
+ ... (78 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8932-L8934` → after: `L35065-L35176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35065-L35176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35065-L35176) · [Before (L8932-L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8932-L8934)

```diff
-           })
-         })]
-       })
+           }
+         const hU = this.getFreeSlotBoundIdxs(UU, oU);
+         if (null !== hU) {
+           const UU = VU.amount;
+           return this.setItemAtIdx(hU, {
+             name: VU.name,
+             amount: nU,
+             typeObj: VU.typeObj,
+             attributes: (0, kU.g)(VU.attributes)
+           }), VU.amount -= nU, VU.amount <= 0 && (this.setItemAtIdx(yU, null), VU.amount < 0 && !(this.inCreative && !this.JD && yU >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${nU} ${VU.name} from slot ${yU} that had ${UU} ${V … [truncated]
+             actualMovedAmt: ZU,
+             primarySlotIdx: hU
+           }
+         }
+         return this.update(), null === ZU ? DU : {
+           actualMovedAmt: ZU - nU,
+ ... (96 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8936-L8981` → after: `L35178-L35686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35178-L35686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35178-L35686) · [Before (L8936-L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8936-L8981)

```diff
- 
-     function VS(rr) {
-       var Lr;
-       let {
-         state: tr,
-         urgent: sr,
-         daysLeft: Kr,
-         totalDays: br,
-         recipientHasSuperRank: Sr,
-         busy: Rr,
-         highlight: Nr,
-         onOpen: qr,
-         onAct: Br,
-         onNeedRecipient: ar,
-         onLogin: er,
-         wearer: Zr,
- ... (30 more removed lines; see GitHub link above)
+   },
+   41392: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => CU,
+       f: () => pU,
+       i: () => PU,
+       j: () => nU,
+       l: () => hU,
+       o: () => TU,
+       s: () => VU
+     });
+     var qU = yU(2298),
+       RU = yU(5038),
+       DU = yU(3444);
+     const VU = 430,
+       kU = .5,
+ ... (493 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L8983-L9036` → after: `L35688-L35730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35688-L35730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35688-L35730) · [Before (L8983-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L8983-L9036)

```diff
-         }), fr && (0, yr.jsx)("div", {
-           className: "StoreGiftRibbon"
-         }), (0, yr.jsxs)("div", {
-           className: "StoreTileContent",
-           children: [Sr && (0, yr.jsx)("span", {
-             className: "StoreChip StoreChipGift",
-             title: Er,
-             children: Er
-           }), (0, yr.jsx)("div", {
-             className: "StoreTileTitle StoreSuperRankTitle",
-             children: (0, yr.jsx)(Xr.e, {
-               tierId: (0, Mr.k)(xr).id
-             })
-           }), fr && (0, yr.jsx)("div", {
-             className: "StoreTilePitch",
-             children: wr("store:giftPitch", {
- ... (38 more removed lines; see GitHub link above)
+         },
+         "Iron Guardian": wU(),
+         "Gold Guardian": wU(),
+         "Diamond Guardian": wU(),
+         "Moonstone Guardian": wU(),
+         "Iron Goofy Golem": wU(),
+         "Gold Goofy Golem": wU("Iron Goofy Golem"),
+         "Diamond Goofy Golem": wU("Iron Goofy Golem"),
+         "Moonstone Goofy Golem": wU("Iron Goofy Golem"),
+         "Tiki Terror": {
+           handler: "Mob",
+           meshMetadata: {
+             type: "humanoidMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 600,
+             defaultRotationsPerSecond: .35,
+ ... (27 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9043-L9047` → after: `L35733-L35754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35733-L35754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35733-L35754) · [Before (L9043-L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9043-L9047)

```diff
-     function tR() {
-       return (0, yr.jsx)("span", {
-         className: "NewBadge",
-         children: "NEW"
-       })
+     function KU(UU) {
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 430,
+           defaultRotationsPerSecond: .35,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: (0, qU.m)(60),
+             hardTolerance: null,
+             rotationsPerSecond: kU
+           }, {
+             nodeName: "LowerBody",
+             softTolerance: (0, qU.m)(60),
+ ... (6 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9054-L9078` → after: `L35758-L35773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35758-L35773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35758-L35773) · [Before (L9054-L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9054-L9078)

```diff
-       let {
-         character: Lr,
-         drawn: tr,
-         onDrawn: sr
-       } = rr;
-       const Kr = (0, pr.useRef)(null),
-         br = (0, KR.g)(Lr);
-       return (0, yr.jsx)("div", {
-         className: Cr()("StoreCharacterLive", {
-           StoreCharacterLiveDrawn: tr
-         }),
-         children: (0, yr.jsx)(pr.Suspense, {
-           fallback: null,
-           children: (0, yr.jsx)(TS.b, {
-             ref: Kr,
-             framing: "store",
- ... (9 more removed lines; see GitHub link above)
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 490,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: nU,
+             hardTolerance: null
+           }],
+           meshNamesWithVisibleBackFaces: ["BodyMesh"],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 255. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9094-L9216` → after: `L35777-L35792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35777-L35792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35777-L35792) · [Before (L9094-L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9094-L9216)

```diff
-       var Lr;
-       let {
-         tile: tr,
-         design: sr,
-         seasonPass: Kr,
-         canGoLive: Sr,
-         live: Rr,
-         busy: Nr,
-         highlight: qr,
-         onLiveStart: Br,
-         onLiveEnd: ar,
-         onOpen: er,
-         onAct: Zr,
-         onNeedRecipient: vr,
-         onLogin: wr
-       } = rr;
- ... (107 more removed lines; see GitHub link above)
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 490,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: nU,
+             hardTolerance: null
+           }],
+           meshNamesWithVisibleBackFaces: ["BodyMesh"],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 256. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9220-L9256` → after: `L35796-L35807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35796-L35807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35796-L35807) · [Before (L9220-L9256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9220-L9256)

```diff
-       let {
-         tiles: Lr,
-         busy: tr,
-         highlightItem: sr,
-         onOpen: Kr,
-         onAct: Cr,
-         onNeedRecipient: br,
-         onLogin: kr,
-         livePack: Sr,
-         setLivePack: Rr
-       } = rr;
-       const Nr = (0, LR.w)("storeCharacterCardFoil"),
-         qr = (0, LR.w)("storeCharacterCardSpotlight"),
-         Br = Nr ? "Foil" : qr ? "Spotlight" : "Showcase",
-         [ar] = (0, pr.useState)(vS.h),
-         er = (0, tC.d)(Date.now());
- ... (21 more removed lines; see GitHub link above)
+       return {
+         handler: "CollaredMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: ZU,
+           meshGroupsWithDifferentAtlases: {
+             Collar: {
+               numTexturesInAtlas: "default"
+             }
```

#### 257. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9258-L9260` → after: `L35809-L35811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35809-L35811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35809-L35811) · [Before (L9258-L9260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9258-L9260)

```diff
-           onNeedRecipient: br,
-           onLogin: () => {
-             kr(rr.pack)
+           lifeformTypeForModelOverride: UU,
+           heldItemPositionParams: {
+             itemOffset: [0, -.1, 0]
```

#### 258. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9262-L9263` → after: `L35813-L35814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35813-L35814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35813-L35814) · [Before (L9262-L9263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9262-L9263)

```diff
-         }, rr.pack)))
-       })
+         }
+       }
```

#### 259. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9268-L9277` → after: `L35818-L35836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35818-L35836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35818-L35836) · [Before (L9268-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9268-L9277)

```diff
-       let {
-         title: Lr
-       } = rr;
-       return (0, yr.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, yr.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: Lr
-         })
-       })
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: ZU,
+           lifeformTypeForModelOverride: UU,
+           meshGroupsWithDifferentAtlases: {
+             Saddle: {
+               numTexturesInAtlas: 1
+             }
+           },
+           heldItemPositionParams: {
+             rotation: [0, Math.PI, 0]
+ ... (3 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9281-L9295` → after: `L35840-L35855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35840-L35855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35840-L35855) · [Before (L9281-L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9281-L9295)

```diff
-       let {
-         mountAtOnce: Lr,
-         children: tr
-       } = rr;
-       const sr = (0, pr.useRef)(null),
-         [Kr, Cr] = (0, pr.useState)(Lr),
-         br = (0, BR.d)();
-       return (0, pr.useLayoutEffect)((() => {
-         const rr = sr.current;
-         rr && rr.getBoundingClientRect().top < rr.parentElement.getBoundingClientRect().bottom && Cr(!0)
-       }), []), Kr || br ? (0, yr.jsx)(yr.Fragment, {
-         children: tr
-       }) : (0, yr.jsx)("div", {
-         ref: sr
-       })
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: ZU,
+           lifeformTypeForModelOverride: UU,
+           meshGroupsWithDifferentAtlases: {
+             Saddle: {
+               numTexturesInAtlas: 1
+             }
+           }
+         }
+       }
```

#### 261. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9299-L9345` → after: `L35859-L35877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35859-L35877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35859-L35877) · [Before (L9299-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9299-L9345)

```diff
-       let {
-         layout: Lr,
-         mountAtOnce: tr,
-         bundleGift: sr,
-         superRankTotalDays: Kr,
-         busy: Cr,
-         highlightItem: br,
-         onOpen: Sr,
-         onAct: Rr,
-         onNeedRecipient: Nr,
-         onLogin: qr,
-         dailyDropTile: Br,
-         dealBanner: ar,
-         rankWearer: er
-       } = rr;
-       const {
- ... (31 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 390,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: nU,
+             hardTolerance: null
+           }],
+           heldItemPositionParams: {
+             itemOffset: [0, .3, 0]
+           },
+           lifeformTypeForModelOverride: UU,
+ ... (3 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9347-L9400` → after: `L35879-L36490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R35879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L35879-L36490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L35879-L36490) · [Before (L9347-L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9347-L9400)

```diff
-           })]
-         }), (0, yr.jsxs)(eR, {
-           mountAtOnce: tr,
-           children: [(0, yr.jsx)(aR, {
-             title: Zr("store:bundles")
-           }), (0, yr.jsx)("div", {
-             className: "StorePackGrid",
-             children: vr.map((rr => (0, yr.jsx)(ES.c, {
-               pack: rr.pack,
-               state: rr.state,
-               busy: Cr,
-               onOpen: () => {
-                 Sr(rr.pack)
-               },
-               onAct: () => {
-                 Rr(rr.pack)
- ... (38 more removed lines; see GitHub link above)
+           }
+         }
+       }
+     }
+   },
+   41396: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => pU
+     });
+     var qU = yU(224),
+       RU = yU(40554);
+     const DU = 1.2,
+       VU = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+ ... (596 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9404-L9424` → after: `L36518-L36519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R36518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L36518-L36519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L36518-L36519) · [Before (L9404-L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9404-L9424)

```diff
-       let {
-         giftName: Lr,
-         onChooseRecipient: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)();
-       return Lr ? (0, yr.jsxs)("span", {
-         className: "StoreDetailRecipient",
-         title: pr("store:giftFor", {
-           name: Lr
-         }),
-         children: [RS.b, " ", pr("store:giftFor", {
-           name: Lr
-         })]
-       }) : (0, yr.jsxs)("div", {
- ... (5 more removed lines; see GitHub link above)
+       var oU;
+       return null !== (oU = VU[UU]) && void 0 !== oU ? oU : null
```

#### 264. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9428-L9432` → after: `L36574-L36576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R36574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L36574-L36576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L36574-L36576) · [Before (L9428-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9428-L9432)

```diff
-       return (0, Mr.c)(Date.now()) ? (0, yr.jsx)(jR, {
-         ...rr
-       }) : (0, yr.jsx)(xR, {
-         ...rr
-       })
+       const oU = {};
+       for (const yU of UU) MU(yU, oU);
+       return oU
```

#### 265. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9436-L9448` → after: `L36580-L36581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R36580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L36580-L36581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L36580-L36581) · [Before (L9436-L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9436-L9448)

```diff
-       let {
-         state: Lr,
-         wearer: tr,
-         mode: pr,
-         giftName: sr,
-         busy: Kr,
-         highlight: Cr,
-         purchaseError: br,
-         onBack: Sr,
-         onChooseRecipient: Rr,
-         onAct: Nr,
-         onLogin: qr
-       } = rr;
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       if ("string" === typeof UU) return;
```

#### 266. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9450-L9485` → after: `L36583-L37376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R36583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L36583-L37376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L36583-L37376) · [Before (L9450-L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9450-L9485)

```diff
-         t: Br
-       } = (0, kr.z)(), ar = gL("gift" !== pr);
-       return (0, yr.jsx)(MS, {
-         tierId: Ir.r.id,
-         wearer: tr,
-         onBack: Sr,
-         recipient: "gift" === pr && (0, yr.jsx)(vR, {
-           giftName: sr,
-           onChooseRecipient: Rr
-         }),
-         cta: (0, yr.jsx)(ES.h, {
-           state: Lr,
-           item: "superRank",
-           price: (0, Xr.x)(Date.now()).price,
-           busy: Kr,
-           highlight: Cr,
- ... (20 more removed lines; see GitHub link above)
+         nodeName: yU,
+         collapsesTo: qU,
+         children: RU
+       } = UU;
+       if (qU && (oU[yU] = qU), RU)
+         for (const DU of RU) MU(DU, oU)
+     }
+   },
+   41390: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
+     });
+     const qU = {
+       Pig: {
+         default: {
+           atlasIdx1: 0,
+ ... (778 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9489-L9538` → after: `L37459-L37460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37459-L37460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37459-L37460) · [Before (L9489-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9489-L9538)

```diff
-       let {
-         state: Lr,
-         daysLeft: tr,
-         wearer: sr,
-         mode: Kr,
-         giftName: Cr,
-         busy: br,
-         highlight: Sr,
-         purchaseError: Rr,
-         onBack: Nr,
-         onChooseRecipient: qr,
-         onAct: Br,
-         onLogin: ar
-       } = rr;
-       const {
-         t: er
- ... (34 more removed lines; see GitHub link above)
+       const oU = AU[UU];
+       return 1 === oU || 2 === oU ? 1 === oU : "trapdoor" === RU.i[UU].model
```

#### 268. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9543-L9589` → after: `L37464-L37473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37464-L37473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37464-L37473) · [Before (L9543-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9543-L9589)

```diff
-       let {
-         state: Lr,
-         view: tr,
-         claiming: sr,
-         onOpen: Kr
-       } = rr;
-       const {
-         t: br
-       } = (0, kr.z)(), Nr = (0, pr.useRef)(null), qr = "ready" === tr.kind;
-       return (0, pR.b)(Nr, qr), (0, yr.jsxs)("div", {
-         ref: Nr,
-         className: Cr()("DailyDropTile", {
-           DailyDropTileReady: qr
-         }),
-         children: [qr && (0, yr.jsx)(Sr.d, {
-           top: "0.25rem",
- ... (31 more removed lines; see GitHub link above)
+       const oU = UU.KT;
+       OU = oU;
+       const yU = aU.length;
+       JU = new Uint8Array(yU), GU = new Int32Array(yU), YU = new Int8Array(yU), QU = new Uint8Array(yU);
+       for (let qU = 0; qU < yU; qU++) {
+         if (0 !== qU && void 0 === oU.metadatas[qU]) continue;
+         const yU = UU.getMetaInfo(qU),
+           RU = null === yU || void 0 === yU ? void 0 : yU.rot;
+         yU && Number.isInteger(yU.rootId) && !(Math.abs(yU.rootId) > 2147483647) && (null == RU || Number.isInteger(RU) && RU >= 0 && RU <= 127) && (JU[qU] = 1, GU[qU] = yU.rootId, YU[qU] = null !== RU && void 0 !== RU ? RU : 0, QU[qU] = yU.open ? 1 : 0)
+       }
```

#### 269. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9591-L9592` → after: `L37475-L37492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37475-L37492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37475-L37492) · [Before (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9591-L9592)

```diff
-     var lR = tr(3299);
-     const fR = Math.PI / 180;
+     const xU = [!1, !1, !1],
+       NU = [0, 0, 0],
+       zU = [0, 0, 0],
+       vU = [0, 0, 0],
+       tU = [0, 0, 0],
+       gU = {
+         onLadder: !1,
+         goingUpLadderOnAxis: zU,
+         currentCeilingClimbable: 0,
+         collidingOnAxis: xU,
+         bounceOnAxisIds: NU,
+         inCobweb: !1,
+         inFluid: !1,
+         inJumpPad: !1,
+         jumpPadLaunchVelocity: 0,
+         onConveyor: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9594-L9595` → after: `L37494-L37570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37494-L37570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37494-L37570) · [Before (L9594-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9594-L9595)

```diff
-     function uR(rr) {
-       return rr / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
+     function LU(UU, oU, yU) {
+       UU.KT !== OU && bU(UU);
+       const RU = UU.Lh.YG.iUU(oU).FRU,
+         DU = UU.getPlayerReader(oU),
+         VU = BU(UU, yU, nU, ZU),
+         kU = UU.FoU(RU, vU),
+         MU = kU[0],
+         TU = kU[1],
+         hU = kU[2],
+         PU = TU + qU.f.lw,
+         pU = .5 * (yU.Qh.max[0] - yU.Qh.base[0]),
+         mU = 1e-4,
+         KU = pU - mU,
+         AU = pU + .25,
+         LU = pU + nU;
+       let IU = 0,
+ ... (61 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9599-L9609` → after: `L37575-L37580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37575-L37580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37575-L37580) · [Before (L9599-L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9599-L9609)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
-       const pr = (rr / (2 * Math.PI / tr) % tr + tr) % tr;
-       let sr = null,
-         Kr = 1 / 0;
-       for (let Cr = 0; Cr < tr; Cr++) {
-         if (!Lr[Cr]) continue;
-         const rr = Math.abs(Cr - pr),
-           br = Math.min(rr, tr - rr);
-         br < Kr && (sr = Cr, Kr = br)
-       }
-       return sr
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const RU = oU.Qh.base,
+         DU = oU.Qh.max,
+         VU = IU;
+       return VU[0] = RU[0] - yU, VU[1] = RU[1] - qU, VU[2] = RU[2] - yU, VU[3] = DU[0] + yU, VU[4] = DU[1] + qU, VU[5] = DU[2] + yU, XU(UU.Lh, VU)
```

#### 272. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9613-L9617` → after: `L37588-L37609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37588-L37609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37588-L37609) · [Before (L9613-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9613-L9617)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
-       const pr = HR(rr, Lr, tr);
-       if (null === pr) return rr;
-       const sr = uR(pr, tr) - rr;
-       return rr + sr - 2 * Math.PI * Math.round(sr / (2 * Math.PI))
+       const yU = UU.RP;
+       let qU = 0;
+       const RU = oo(oU),
+         DU = yU[0],
+         VU = yU[1],
+         kU = yU[2],
+         MU = Math.floor(oU[1] + VU),
+         ZU = Math.floor(oU[4] + VU),
+         nU = Math.floor(oU[1] + .5 * (oU[4] - oU[1]) + VU),
+         TU = nU !== MU && nU !== ZU;
+       for (let hU = 0; hU < 4; hU++) {
+         const UU = RU[hU],
+           oU = UU[0],
+           yU = UU[1],
+           VU = jU[hU],
+           PU = SU[hU],
+ ... (6 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9619` → after: `L37611-L37663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37611-L37663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37611-L37663) · [Before (L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9619)

```diff
-     const YR = 32;
+     const EU = [];
+ 
+     function WU(UU, oU, yU) {
+       const qU = yU ? [] : EU;
+       return function(UU, oU, yU, qU) {
+         var RU;
+         const DU = UU.YG.iUU(oU),
+           VU = UU.YG.TUU(oU);
+         if (!VU || VU.resting[1] >= 0) return qU && (qU.length = 0), yU ? [] : (iU.length = 0, iU);
+         const kU = DU.WDU,
+           MU = null !== (RU = DU.RP) && void 0 !== RU ? RU : UU.RP,
+           ZU = yU ? [] : iU;
+         let nU = 0;
+         const TU = oo(kU);
+         for (let pU = 0; pU < 4; pU++) {
+           const oU = yU ? [] : cU[pU],
+ ... (37 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9622-L9635` → after: `L37666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37666) · [Before (L9622-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9622-L9635)

```diff
-       if (0 === rr.width || 0 === rr.height) return !0;
-       const Lr = document.createElement("canvas");
-       Lr.width = YR, Lr.height = YR;
-       const tr = Lr.getContext("2d", {
-         willReadFrequently: !0
-       });
-       if (!tr) return !0;
-       tr.drawImage(rr, 0, 0, YR, YR);
-       const {
-         data: pr
-       } = tr.getImageData(0, 0, YR, YR);
-       for (let sr = 3; sr < pr.length; sr += 4)
-         if (pr[sr] > 0) return !1;
-       return !0
+       return Uo[0][0] = UU[3], Uo[0][1] = UU[2], Uo[1][0] = UU[0], Uo[1][1] = UU[2], Uo[2][0] = UU[3], Uo[2][1] = UU[5], Uo[3][0] = UU[0], Uo[3][1] = UU[5], Uo
```

#### 275. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9639` → after: `L37691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37691) · [Before (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9639)

```diff
-       rr.width = 0, rr.height = 0
+       return Math.floor(UU).toLocaleString("en-US")
```

#### 276. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9642-L9677` → after: `L37701-L37732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37701-L37732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37701-L37732) · [Before (L9642-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9642-L9677)

```diff
-     function nR() {
-       return "hidden" === document.visibilityState
-     }
-     async function DR(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
-       for (;;) {
-         await (nR() ? new Promise((rr => {
-           const Lr = () => {
-             nR() || (document.removeEventListener("visibilitychange", Lr), rr())
-           };
-           document.addEventListener("visibilitychange", Lr)
-         })) : Promise.resolve());
-         const tr = Math.min(Lr(), 1e3);
-         if (tr <= 0) return null;
-         const pr = await rr.captureFrame(tr);
-         if (null !== pr || !nR()) return null !== pr && FR(pr) ? (iR(pr), null) : pr
- ... (20 more removed lines; see GitHub link above)
+     function hU(UU) {
+       const oU = UU.split("|")[0];
+       return (0, qU.k)(oU) ? oU === qU.d ? "cryo" : "water" : null
+     }
+     const PU = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       pU = 63;
+ 
+     function mU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+ ... (16 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9682-L9690` → after: `L37737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37737) · [Before (L9682-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9682-L9690)

```diff
-       let {
-         cosmetics: Lr
-       } = rr;
-       return (0, yr.jsx)("div", {
-         className: "DailyDropRevealHead",
-         children: (0, yr.jsx)(gS.d, {
-           cosmetics: Lr
-         })
-       })
+       return "pipe" === UU || "tank" === UU || "maker" === UU
```

#### 278. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9693-L9732` → after: `L37740-L37794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37740-L37794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37740-L37794) · [Before (L9693-L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9693-L9732)

```diff
-     function WR(rr) {
-       let {
-         worn: Lr,
-         XK: tr,
-         MK: sr,
-         prompting: Kr,
-         className: Sr
-       } = rr;
-       const {
-         t: Rr
-       } = (0, kr.z)(), Nr = (0, pr.useRef)(null), [qr, Br] = (0, pr.useState)(null), [ar, er] = (0, pr.useState)(!1), [Zr, vr] = (0, pr.useState)(!1), wr = (0, pr.useRef)([]), xr = (0, pr.useRef)(null), jr = (0, pr.useRef)(0), gr = (0, pr.useRef)(null), cr = (0, pr.useRef)(!0), l … [truncated]
-         const rr = xr.current,
-           Lr = wr.current,
-           tr = HR(jr.current, Lr),
-           pr = null === tr ? null : Lr[tr],
-           sr = null === rr || void 0 === rr ? void 0 : rr.getContext("2d");
- ... (24 more removed lines; see GitHub link above)
+     function wU(UU, oU, yU) {
+       return 0 !== (UU.faces & 1 << yU) && 0 !== (oU.faces & 1 << (1 ^ yU)) && (CU(UU.kind) || CU(oU.kind))
+     }
+     const KU = (UU, oU, yU, qU) => ({
+         input: UU,
+         inputAmount: qU,
+         output: oU,
+         outputAmount: yU
+       }),
+       FU = {
+         Condenser: {
+           kind: "Condenser",
+           opMs: 2e3,
+           inputSlot: null,
+           fuelSlot: null,
+           outputSlots: [],
+ ... (39 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9734-L9735` → after: `L37796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37796) · [Before (L9734-L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9734-L9735)

```diff
-         sr > 0 && console.info(`Lucky Skin Block's Before: ${sr} stills in ${Math.round(performance.now()-tr)} ms`)
-       }
+       };
```

#### 280. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9737-L9849` → after: `L37798-L37799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37798-L37799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37798-L37799) · [Before (L9737-L9849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9737-L9849)

```diff
-       function Hr(rr) {
-         var Lr, tr;
-         (null === (Lr = gr.current) || void 0 === Lr ? void 0 : Lr.pointerId) === rr.pointerId && (gr.current = null, cr.current || (jr.current = ER(jr.current, wr.current), lr(), null === (tr = Nr.current) || void 0 === tr || tr.turnCamera(jr.current)))
-       }(0, pr.useEffect)((() => {
-         "stills" === qr && lr()
-       }), [qr, lr]), (0, pr.useEffect)((() => () => {
-         for (const rr of wr.current) rr && iR(rr);
-         wr.current = []
-       }), []);
-       const Er = Kr && !Zr,
-         Yr = Er ? {
-           onPointerDown: rr => {
-             null === gr.current && (rr.currentTarget.setPointerCapture(rr.pointerId), gr.current = {
-               pointerId: rr.pointerId,
-               startX: rr.clientX,
-               startTurn: jr.current
- ... (97 more removed lines; see GitHub link above)
+     function eU(UU, oU) {
+       return 1e3 * (null !== oU && void 0 !== oU ? oU : 0) / UU.opMs
```

#### 281. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9865-L9902` → after: `L37803-L37970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37803-L37970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37803-L37970) · [Before (L9865-L9902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9865-L9902)

```diff
-       let {
-         drop: Lr,
-         onClose: tr
-       } = rr;
-       const {
-         t: sr
-       } = (0, kr.z)(), {
-         userContext: Kr
-       } = (0, vr.b)(), {
-         state: Sr,
-         view: Nr
-       } = (0, wt.w)(), [qr, Br] = (0, pr.useState)("closed"), [ar] = (0, pr.useState)((() => ({
-         ...Kr.getPlayerCosmetics()
-       }))), [er] = (0, pr.useState)((() => (0, wt.i)(Lr, ar))), [Zr, wr] = (0, pr.useState)(!1), [xr, jr] = (0, pr.useState)(!1), [gr] = (0, pr.useState)((() => null === Sr ? Promise.resolve(null) : lt(Sr))), [cr, lr] = (0, pr.useState)(null), fr = (0, et.d)(), {
-         gameState: ur
-       } = (0, Er.q)(["gameState"]);
- ... (22 more removed lines; see GitHub link above)
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const yU = eU(FU["Coolant Mixer"], TU) * oU;
+       return UU <= 0 ? 0 : Math.ceil(UU / yU - 1e-9)
+     }
+     const sU = "baf2Water",
+       rU = "baf2WaterRequest"
+   },
+   39933: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
+     });
+     const qU = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+ ... (152 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9905-L9918` → after: `L37981-L38056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37981-L38056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L37981-L38056) · [Before (L9905-L9918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9905-L9918)

```diff
-       function Yr(rr) {
-         null !== cr && function(rr, Lr) {
-           gt.h.setItem(rr.askedKey, !0), (0, Bt.o)(), (0, wt.q)("daily_drop.remind", Lr ? "yes" : "no"), Lr && ut(rr.requester)
-         }(cr, rr), tr()
-       }(0, pr.useEffect)((() => {
-         (0, wt.q)("daily_drop.reveal_step", qr)
-       }), [qr]), (0, pr.useEffect)((() => {
-         const rr = oR[qr];
-         if (void 0 === rr) return;
-         const Lr = setTimeout((() => {
-           Br(PR[qr])
-         }), rr);
-         return () => {
-           clearTimeout(Lr)
+     function RU(UU, oU) {
+       const yU = {
+           rock: "stone",
+           wood: "wood",
+           granule: "gravel",
+           cuttable: "grass",
+           none1: "glass",
+           none2: "sand",
+           none3: "snow",
+           none4: "cloth"
+         },
+         RU = qU.i[UU].soundType,
+         DU = oU ? "break" : "place";
+       if (void 0 !== (null === RU || void 0 === RU ? void 0 : RU[DU])) return RU[DU];
+       {
+         const RU = qU.i[UU].harvestType;
+ ... (60 more added lines; see GitHub link above)
```

#### 283. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9920-L10068` → after: `L38058-L38062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38058-L38062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38058-L38062) · [Before (L9920-L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L9920-L10068)

```diff
-       }), [qr]);
-       const Fr = sr(`dailyDrop:kind_${er.XK}`),
-         ir = Sr && sr("dailyDrop:collected", {
-           count: Sr.collected.length,
-           total: Sr.total
-         }),
-         nr = "revealed" === qr || "shrinking" === qr,
-         Dr = "equip" !== qr && "remind" !== qr;
-       return (0, yr.jsx)(qC.d, {
-         className: "DailyDropRevealScreen",
-         close: "remind" === qr ? () => {
-           Yr(!1)
-         } : tr,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         children: (0, yr.jsxs)("div", {
- ... (133 more removed lines; see GitHub link above)
+         return !0
+       }
+       createValues() {
+         return new Float64Array(this._slots.size)
+       }
```

#### 284. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10127-L10141` → after: `L38067-L38069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38067-L38069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38067-L38069) · [Before (L10127-L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10127-L10141)

```diff
-         shown: (0, wt.p)(sr.view) || null !== sr.reveal,
-         tile: sr.state && sr.view && (0, yr.jsx)(cR, {
-           state: sr.state,
-           view: sr.view,
-           claiming: sr.claiming,
-           onOpen: sr.open
-         }),
-         claimFailed: sr.claimFailed && (0, yr.jsx)("div", {
-           className: "StoreNotice StoreNoticeError",
-           children: tr("dailyDrop:claimFailed")
-         }),
-         reveal: sr.reveal && (0, yr.jsx)(OR, {
-           drop: sr.reveal.drop,
-           onClose: sr.closeReveal
-         })
+         still: kU(UU),
+         timeless: MU(UU),
+         standsAfterSeconds: ZU(UU, oU)
```

#### 285. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10146-L10158` → after: `L38074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38074) · [Before (L10146-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10146-L10158)

```diff
-       let {
-         show: Lr
-       } = rr;
-       const tr = AR(Lr, Lr);
-       return (0, xL.F)(Lr && tr.shown, (0, xL.H)(), (rr => {
-         (0, wt.q)("daily_drop.store_only_open", rr)
-       })), Lr && tr.shown ? (0, yr.jsxs)("div", {
-         className: "Store StoreDailyDropOnly",
-         children: [tr.claimFailed, tr.tile && (0, yr.jsx)("div", {
-           className: "StoreDailyDropOnlyTile",
-           children: tr.tile
-         }), tr.reveal]
-       }) : null
+       return 0 === UU.startDelaySeconds && null === UU.animTimeUpdate && null !== hU(UU.blendWeight) && UU.bones.every((UU => TU(UU.rotation) && TU(UU.position) && TU(UU.scale)))
```

#### 286. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10166-L10210` → after: `L38078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38078) · [Before (L10166-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10166-L10210)

```diff
-       let {
-         view: Lr,
-         highlight: tr,
-         scrollSignal: sr,
-         onScrolledIntoView: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, kr.z)(), {
-         purchaseUnderWay: br,
-         notice: Sr,
-         needsLogin: Rr,
-         buyPack: Nr
-       } = (0, hR.g)("banner");
-       (0, IR.Q)(Lr.arm, "banner");
-       const qr = (0, pr.useRef)(null);
- ... (29 more removed lines; see GitHub link above)
+       return !nU(UU, (UU => UU.readsClock))
```

#### 287. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10216-L10245` → after: `L38081-L38085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38081-L38085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38081-L38085) · [Before (L10216-L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10216-L10245)

```diff
-     function VR(rr) {
-       let {
-         wallet: Lr,
-         close: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)();
-       return (0, yr.jsxs)("div", {
-         className: "NewPlayerDealGiftNotice",
-         children: [(0, yr.jsxs)("div", {
-           className: "NewPlayerDealGiftNoticeRows",
-           children: [(0, yr.jsx)("span", {
-             children: pr("newPlayerDeal:giftable")
-           }), (0, yr.jsx)(GR.b, {
-             amount: (0, sS.d)(Lr)
- ... (14 more removed lines; see GitHub link above)
+     function ZU(UU, oU) {
+       if (UU.loop === qU.l.Loop || null !== UU.animTimeUpdate) return 1 / 0;
+       if (UU.loop === qU.l.Hold && UU.lengthSeconds > 0) return UU.startDelaySeconds + UU.lengthSeconds;
+       const yU = nU(UU, (UU => UU.readsAnimTime));
+       return yU ? 1 / 0 : UU.startDelaySeconds + oU + 2 * qU.o
```

#### 288. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10248-L10256` → after: `L38088-L38090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38088-L38090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38088-L38090) · [Before (L10248-L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10248-L10256)

```diff
-     function zR(rr) {
-       eL.NotificationProvider.showCustomPopup({
-         body: Lr => (0, yr.jsx)(VR, {
-           wallet: rr,
-           close: Lr
-         }),
-         middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
-         disableExitButton: !0
-       })
+     function nU(UU, oU) {
+       const yU = UU => "number" !== typeof UU && oU(UU);
+       return yU(UU.blendWeight) || UU.bones.some((UU => [UU.rotation, UU.position, UU.scale].some((UU => null !== UU && UU.keyframes.some((UU => [0, 1, 2].some((oU => yU(UU.pre[oU]) || yU(UU.post[oU])))))))))
```

#### 289. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10268-L10388` → after: `L38095-L38100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38095-L38100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38095-L38100) · [Before (L10268-L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10268-L10388)

```diff
-       let {
-         show: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, kr.z)(), {
-         userContext: br
-       } = (0, vr.b)(), Sr = (0, Qr.usePurchasesAllowed)(), Rr = br !== nr.NULL_USER_CONTEXT, Nr = BS(br, sr), [qr, Br] = (0, xr.d)(), {
-         page: ar,
-         urlMode: er,
-         goTo: Zr
-       } = (0, aS.f)(), wr = function(rr) {
-         return "superRank" === rr.kind ? "superRank" : "pack" === rr.kind ? rr.pack : null
-       }(ar), {
-         openEverythingMenuName: jr,
-         gameState: gr
- ... (105 more removed lines; see GitHub link above)
+       if (null === UU) return !0;
+       const yU = null === (oU = UU.keyframes[0]) || void 0 === oU ? void 0 : oU.pre;
+       return UU.keyframes.every((UU => {
+         for (let oU = 0; oU < 3; oU++) {
+           const qU = hU(yU[oU]);
+           if (null === qU || hU(UU.pre[oU]) !== qU || hU(UU.post[oU]) !== qU) return !1
```

#### 290. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10390-L10451` → after: `L38102-L38104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38102-L38104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38102-L38104) · [Before (L10390-L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10390-L10451)

```diff
-       }), [Dr]);
-       const Ur = br.superRankInfo,
-         LL = br.isLoggedIn() || (0, Qr.guestsMayBuy)(),
-         tL = br.getOwnedCosmeticPacks(),
-         pL = (0, RS.p)(Nr.query),
-         sL = (0, RS.f)({
-           mode: pL,
-           loggedIn: Rr ? LL : null,
-           superRankInfo: Ur,
-           soldTierId: (0, Xr.x)(Date.now()).product.tierId,
-           now: Date.now(),
-           ownedPacks: tL,
-           packs: Uk.o,
-           recipient: Nr.recipient
-         });
-       (0, pr.useEffect)((() => {
- ... (46 more removed lines; see GitHub link above)
+         return !0
+       }))
+     }
```

#### 291. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10453-L10455` → after: `L38106-L38122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38106-L38122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38106-L38122) · [Before (L10453-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10453-L10455)

```diff
-       function vL(rr) {
-         (0, pS.c)(rr, "gift" === pL ? Nr.query.trim() : null)
-       }
+     function hU(UU) {
+       return "number" === typeof UU ? UU : UU.constant
+     }
+     var PU = yU(40478),
+       pU = yU(40453),
+       mU = yU(40464);
+     const CU = ["1.8.0", "1.10.0"],
+       wU = 524288,
+       KU = 1e6,
+       FU = 128,
+       eU = new Map([
+         ["rotation", qU.h.Rotation],
+         ["position", qU.h.Position],
+         ["scale", qU.h.Scale]
+       ]),
+       lU = new Set(["sound_effects", "particle_effects", "timeline"]),
+ ... (1 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10457-L10461` → after: `L38124-L38135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38124-L38135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38124-L38135) · [Before (L10457-L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10457-L10461)

```diff
-       function wL(rr, Lr) {
-         (0, uL.reportAnalyticsClick)({
-           id: "store.purchase_done",
-           value: `${Lr?"gift":"self"}:${rr}`
-         }), Lr && (Nr.recordGift(Lr.name, rr), jL(Lr))
+     function rU(UU, oU, yU) {
+       if (UU.length > wU) return aU(oU, `file is ${UU.length} characters, over the 524288 limit`);
+       let qU;
+       try {
+         qU = JSON.parse(UU)
+       } catch (RU) {
+         return aU(oU, `invalid JSON: ${RU.message}`)
+       }
+       try {
+         return new OU(oU, yU).compile(qU)
+       } catch (RU) {
+         return aU(oU, `could not be loaded: ${RU.message}`)
```

#### 293. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10464-L10478` → after: `L38139-L38146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38139-L38146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38139-L38146) · [Before (L10464-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10464-L10478)

```diff
-       function jL(rr) {
-         ! function(rr) {
-           try {
-             gt.h.setItem(NS, (0, RS.z)(qS(), rr))
-           } catch {}
-         }({
-           name: rr.name,
-           cosmetics: rr.cosmetics
-         }), Zr(UR), Tr((Lr => {
-           var tr;
-           return {
-             name: rr.name,
-             seq: (null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.seq) && void 0 !== tr ? tr : 0) + 1
-           }
-         }))
+     function aU(UU, oU) {
+       return {
+         clips: [],
+         diagnostics: [{
+           severity: qU.d.Error,
+           source: UU,
+           message: oU
+         }]
```

#### 294. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10480-L10551` → after: `L38148-L38151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38148-L38151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38148-L38151) · [Before (L10480-L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10480-L10551)

```diff
-       async function gL(rr) {
-         var Lr, tr;
-         if (Ir.current) return;
-         if (!LL) return void vL(rr);
-         ir(null), Wr(null);
-         const pr = "gift" === pL ? {
-           name: LN(Nr.recipient),
-           cosmetics: Nr.recipientCosmetics
-         } : null;
-         if (pr && !pr.name) return void mr();
-         const sr = "superRank" === rr ? (0, Xr.x)(Date.now()).id : (0, rS.e)(rr);
-         Ir.current = !0;
-         const Kr = await (0, kS.e)(sr, null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.name) && void 0 !== Lr ? Lr : null);
-         if (Ir.current = !1, !Kr) return;
-         Yr(rr);
-         const Cr = await sS.i.purchase(sr, null !== (tr = null === pr || void 0 === pr ? void 0 : pr.name) && void 0 !== tr ? tr : null, Kr);
- ... (56 more removed lines; see GitHub link above)
+     }
+     class OU {
+       constructor(UU, oU) {
+         this.source = UU, this.variables = oU, this.diagnostics = [], this.suppressedDiagnostics = 0, this.keyframeCount = 0, this.molangChars = 0
```

#### 295. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10553-L10576` → after: `L38153-L38200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38153-L38200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38153-L38200) · [Before (L10553-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10553-L10576)

```diff
-       var lL;
-       return "superRank" === ar.kind && null !== sL.superRank ? (0, yr.jsx)("div", {
-         ref: Or,
-         className: Cr()(cL, "StoreDetailView"),
-         children: (0, yr.jsx)(wR, {
-           state: sL.superRank.state,
-           daysLeft: sL.superRankDaysLeft,
-           wearer: ZL,
-           mode: pL,
-           giftName: aL,
-           busy: eL,
-           highlight: "superRank" === Jr,
-           purchaseError: Fr,
-           onBack: () => {
-             Zr(UR)
-           },
- ... (8 more removed lines; see GitHub link above)
+       compile(UU) {
+         if (!(0, pU.i)(UU)) return aU(this.source, "the file is not a JSON object");
+         const oU = UU.format_version;
+         if ("string" !== typeof oU || !CU.includes(oU)) return aU(this.source, `unsupported format_version ${JSON.stringify(oU)}; expected one of ${CU.join(", ")}`);
+         const yU = UU.animations;
+         if (!(0, pU.i)(yU)) return aU(this.source, 'missing "animations" object');
+         const RU = Object.keys(yU);
+         if (RU.length > 128) return aU(this.source, `${RU.length} animations, over the 128 limit`);
+         const DU = [];
+         for (const kU of RU) try {
+           DU.push(this.variables.compileClip((() => this.compileClip(kU, yU[kU]))))
+         } catch (VU) {
+           if (!(VU instanceof pU.b)) throw VU;
+           this.CT(qU.d.Error, `${kU}: ${VU.message}`)
+         }
+         return this.suppressedDiagnostics > 0 && this.diagnostics.push({
+ ... (32 more added lines; see GitHub link above)
```

#### 296. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10578-L10597` → after: `L38202-L38220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38202-L38220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38202-L38220) · [Before (L10578-L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10578-L10597)

```diff
-         })
-       }) : (0, yr.jsxs)("div", {
-         ref: Or,
-         className: cL,
-         onScroll: rr => {
-           dr.current = rr.currentTarget.scrollTop
-         },
-         children: [(0, yr.jsx)("div", {
-           className: "StoreTopRow",
-           children: (0, yr.jsx)(HS, {
-             selfName: Rr ? br.getPlayerName() : "",
-             giftRecipient: Nr,
-             suggestionsVersion: null !== (Lr = null === Dr || void 0 === Dr ? void 0 : Dr.seq) && void 0 !== Lr ? Lr : 0,
-             pulseSignal: fr,
-             disabled: eL || !Rr
-           })
- ... (4 more removed lines; see GitHub link above)
+         }
+         const CU = oU.animation_length;
+         let wU = mU;
+         if (void 0 !== CU) {
+           if ("number" !== typeof CU || !Number.isFinite(CU) || CU < 0 || CU > pU.e) throw new pU.b(`animation_length must be a number from 0 to ${pU.e}`);
+           wU = CU
+         }
+         const KU = null !== (RU = oU.override_previous_animation) && void 0 !== RU && RU;
+         if ("boolean" !== typeof KU) throw new pU.b("override_previous_animation must be true or false");
+         const eU = {
+             id: UU,
+             lengthSeconds: wU,
+             loop: GU(oU.loop),
+             bones: TU,
+             blendWeight: void 0 === oU.blend_weight ? 1 : this.compileAxis(oU.blend_weight, "blend_weight"),
+             animTimeUpdate: void 0 === oU.anim_time_update ? null : this.compileExpression(oU.anim_time_update, "anim_time_update"),
+ ... (3 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10599-L10621` → after: `L38222-L38275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38222-L38275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38222-L38275) · [Before (L10599-L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10599-L10621)

```diff
-           children: [(0, yr.jsx)(CS.d, {
-             showSignal: Dr.seq
-           }), RS.b, " ", Kr("store:giftSent", {
-             name: Dr.name
-           })]
-         }, Dr.seq), !Dr && Fr && (0, yr.jsx)("div", {
-           className: "StoreNotice StoreNoticeError",
-           children: Kr(Fr)
-         }), RL && yL.claimFailed, (0, yr.jsx)(ZR, {
-           layout: sL,
-           mountAtOnce: null !== Ar.current,
-           bundleGift: "gift" === pL ? {
-             recipientName: aL,
-             lookingUp: "pending" === Nr.recipient.status,
-             busy: eL,
-             onNeedRecipient: mr,
- ... (7 more removed lines; see GitHub link above)
+           rU = {
+             ...eU,
+             ...VU(eU, mU)
+           },
+           aU = (0, PU.h)(rU);
+         if (aU > PU.e) throw new pU.b(`costs ${aU} to play each frame, over the ${PU.e} limit: animate fewer bones or simplify its Molang`);
+         return rU
+       }
+       compileBone(UU, oU) {
+         if (!(0, pU.i)(oU)) throw new pU.b(`bone "${UU}" is not an object`);
+         const yU = {
+           [qU.h.Rotation]: null,
+           [qU.h.Position]: null,
+           [qU.h.Scale]: null
+         };
+         for (const qU of Object.keys(oU)) {
+ ... (38 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10624-L10644` → after: `L38278-L38366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38278-L38366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38278-L38366) · [Before (L10624-L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10624-L10644)

```diff
-           } : null,
-           superRankTotalDays: (0, RS.v)(Ur),
-           busy: eL,
-           highlightItem: Jr,
-           onOpen: function(rr) {
-             (0, uL.reportAnalyticsClick)({
-               id: "store.item_open",
-               value: rr
-             }), Zr((0, xL.f)(rr))
-           },
-           onAct: gL,
-           onNeedRecipient: mr,
-           onLogin: vL,
-           dailyDropTile: RL && yL.tile,
-           rankWearer: ZL,
-           dealBanner: "self" === pL && null !== Vr && (0, yr.jsx)(mR, {
- ... (5 more removed lines; see GitHub link above)
+           }
+         }
+         if (0 === RU.length) throw new pU.b(`${yU} has no keyframes`);
+         if (this.keyframeCount += RU.length, this.keyframeCount > 2e4) throw new pU.b("the file has over 20000 keyframes");
+         RU.sort(((UU, oU) => UU.time - oU.time));
+         for (let DU = 1; DU < RU.length; DU++)
+           if (RU[DU].time - RU[DU - 1].time < qU.o) throw new pU.b(`${yU} has two keyframes at ${RU[DU].time}s`);
+         return (0, pU.h)(RU), {
+           keyframes: RU.map((UU => this.compileKeyframe(UU, yU)))
+         }
+       }
+       compileKeyframe(UU, oU) {
+         const yU = this.compileTriple(UU.dataPoints[0], oU),
+           qU = UU.dataPoints.length > 1 ? this.compileTriple(UU.dataPoints[UU.dataPoints.length - 1], oU) : yU;
+         return {
+           time: UU.time,
+ ... (73 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10646-L10668` → after: `L38368-L38393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38368-L38393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38368-L38393) · [Before (L10646-L10668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10646-L10668)

```diff
-           })
-         }), yL.reveal]
-       })
-     }));
-     var pN = tr(3900),
-       sN = tr(10259),
-       KN = tr(10101),
-       CN = tr(4118),
-       bN = tr(3893),
-       kN = tr(3979),
-       SN = tr(3994),
-       RN = tr(3996),
-       NN = tr(4005),
-       yN = tr(4065),
-       qN = tr(4051),
-       BN = tr(3510),
- ... (7 more removed lines; see GitHub link above)
+             this.byId.set(RU.id, RU), this.fileById.set(RU.id, yU.name);
+             const DU = AU(RU.id);
+             this.byShortName.set(DU, this.byShortName.has(DU) ? null : RU)
+           }
+         }
+       }
+       find(UU) {
+         var oU, yU;
+         return null !== (oU = null !== (yU = this.byId.get(UU)) && void 0 !== yU ? yU : this.byShortName.get(UU)) && void 0 !== oU ? oU : null
+       }
+       isAmbiguousShortName(UU) {
+         return null === this.byShortName.get(UU)
+       }
+     }
+ 
+     function QU(UU, oU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10671-L10674` → after: `L38396-L38479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38396-L38479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38396-L38479) · [Before (L10671-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10671-L10674)

```diff
-       let {
-         show: Lr
-       } = rr;
-       return Lr ? (0, yr.jsx)(cN, {}) : null
+       return UU.slice(UU.lastIndexOf(".") + 1)
+     }
+   },
+   40492: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       f: () => DU,
+       i: () => VU
+     });
+     var qU = yU(40455);
+     const RU = .001;
+ 
+     function DU(UU, oU) {
+       const yU = oU - UU.startDelaySeconds;
+       if (yU < 0) return NaN;
+       const DU = UU.lengthSeconds;
+ ... (68 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10677-L10926` → after: `L38482-L38483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38482-L38483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38482-L38483) · [Before (L10677-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10677-L10926)

```diff
-     function cN() {
-       const {
-         t: rr
-       } = (0, kr.z)(), {
-         followsLeader: Lr
-       } = (0, bN.h)(), {
-         loading: tr,
-         friends: sr,
-         requests: Kr,
-         invites: Sr,
-         sameNetwork: Nr
-       } = (0, bL.g)(), {
-         userContext: qr
-       } = (0, vr.b)(), {
-         hideSocialLocationFrom: Br
-       } = (0, Er.q)(["hideSocialLocationFrom"]), ar = jN.m && (0, lL.n)(Br), [er, Zr] = (0, pr.useState)(xN.i);
- ... (234 more removed lines; see GitHub link above)
+     function nU(UU, oU) {
+       return "number" === typeof UU ? UU : UU.evaluate(oU)
```

#### 302. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10928-L10932` → after: `L38485-L38518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38485-L38518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38485-L38518) · [Before (L10928-L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10928-L10932)

```diff
-     var lN = tr(3818),
-       fN = tr(5209),
-       uN = tr(1303),
-       HN = tr(5200),
-       EN = tr(5216);
+   },
+   40455: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU,
+       h: () => RU,
+       l: () => DU,
+       o: () => qU
+     });
+     const qU = 1 / 1200;
+     let RU = function(UU) {
+         return UU[UU.Rotation = 0] = "Rotation", UU[UU.Position = 1] = "Position", UU[UU.Scale = 2] = "Scale", UU
+       }({}),
+       DU = function(UU) {
+         return UU[UU.Once = 0] = "Once", UU[UU.Loop = 1] = "Loop", UU[UU.Hold = 2] = "Hold", UU
+       }({}),
+       VU = function(UU) {
+ ... (18 more added lines; see GitHub link above)
```
