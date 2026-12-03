# Changed — Bundle Modifications Report (Part 039 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `39 / 90` (**265** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (511 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 32. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L587-L608` → after: `L981-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L981-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L981-L986) · [Before (L587-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L587-L608)

```diff
-       }), [VU, oU]);
-       const mU = VU && DU && null !== kU && kU.for === oU ? function(UU, oU, yU, qU) {
-         var RU;
-         const {
-           customerInfo: DU,
-           actions: VU
-         } = UU, kU = uU.s[(0, uU.l)(uU.s, oU)], MU = void 0 === kU ? void 0 : (0, eo.e)(DU.entitlements, kU.entitlementId), ZU = Jo(DU, oU, qU);
-         if (void 0 === MU || null === ZU) return null;
-         const nU = Object.entries(DU.subscriptions).find((UU => {
-           let [, oU] = UU;
-           return oU.productId === MU.productId && oU.store === MU.store && !(0, To.j)(oU.status)
-         }));
-         if (void 0 === nU) return null;
-         const [TU, hU] = nU, PU = (0, no.getBillingStore)(), pU = (null === yU || void 0 === yU ? void 0 : yU.productId) === hU.productId && hU.store === PU;
-         return {
-           key: TU,
- ... (6 more removed lines; see GitHub link above)
+         UU.length > 0 && tU.oV(UU[UU.length - 1]);
+         const pU = aU() - gU;
+         for (const nU of this.windows) {
+           const UU = "system" === uU ? nU.ticks : nU.renders;
+           UU.runs++, UU.loopMs += pU;
+           for (let uU = 0; uU < this.runNames.length; uU++) UU.addSystem(this.runNames[uU], this.runMs[uU], this.runStates[uU])
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L616-L619` → after: `L993-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L993-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L993-L1034) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L616-L619)

```diff
-       function wU(UU) {
-         UU instanceof Fo.b && "loginRequired" === UU.code ? Qo() : pU(function(UU) {
-           return UU instanceof Fo.b && "storeUnavailable" === UU.code ? (console.warn("Billing: the store didn't take a subscription change:", UU), "store:subscriptionStoreUnavailable") : UU instanceof Fo.b && "subscriptionActionUnavailable" === UU.code ? (console.warn("Billing:  … [truncated]
-         }(UU))
+     function xU(UU) {
+       KU = UU
+     }
+     var LU = {
+       qAU: 10
+     };
+     const eU = {
+       physics: {
+         eo: FU(41584),
+         server: !0
+       },
+       position: {
+         eo: FU(41581),
+         server: !0
+       },
+       Xo: {},
+ ... (26 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L621-L641` → after: `L1036-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1036-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1036-L1120) · [Before (L621-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L621-L641)

```diff
-       return {
-         subscription: mU,
-         loadFailed: VU && DU && ZU,
-         busy: TU,
-         errorKey: PU,
-         change: async function(UU, yU) {
-           if (null === mU || TU || CU()) return;
-           if (void 0 !== yU && !await yU()) return;
-           hU(!0), pU(null);
-           const qU = (0, po.getBillingClient)();
-           try {
-             const yU = await ("cancel" === UU ? qU.cancelSubscription(mU.key) : qU.resumeSubscription(mU.key));
-             MU({
-               for: oU,
-               answer: yU,
-               pkg: mU.pkg
- ... (5 more removed lines; see GitHub link above)
+       CAU(UU) {
+         var uU = {
+           Xo: this.opts.qAU
+         };
+         const FU = {
+           ...eU
+         };
+         for (const tU in UU) FU[tU] = {
+           eo: UU[tU],
+           server: !1
+         };
+         for (const tU in FU) FU[tU].eo ? (FU[tU].eo.default && (FU[tU].eo = FU[tU].eo.default), this.QaU(FU[tU].eo(this.XW, uU[tU]))) : this.QaU({
+           name: tU
+         }), this.names[tU] = tU
+       }
+       iAU() {
+ ... (69 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L643-L654` → after: `L1122-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1122-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1122-L1160) · [Before (L643-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L643-L654)

```diff
-         },
-         openManagePage: async function() {
-           if (null === mU || TU || CU()) return;
-           const UU = window.open("", "_blank");
-           hU(!0), pU(null);
-           try {
-             const oU = await (0, po.getBillingClient)().subscriptionManagementUrl(mU.key, ao.e.get().getCurrentLanguageCode());
-             null === UU ? window.open(oU, "_blank", "noopener") : (UU.opener = null, UU.location.href = oU)
-           } catch (oU) {
-             null === UU || void 0 === UU || UU.close(), wU(oU)
-           } finally {
-             hU(!1)
+         }
+         return !1
+       }
+       yAU(UU, uU) {
+         for (var FU = this.XW.aK, tU = CU, aU = 0; aU < 3; aU++) tU[aU] = UU.base[aU] - FU[aU], tU[aU + 3] = UU.max[aU] - FU[aU];
+         var gU = [];
+         if (uU)
+           for (var pU of this.oV(uU)) {
+             var nU = this.sUU(pU.GV);
+             nU && vU(tU, nU.vgU) && gU.push(pU.GV)
+           } else
+             for (var NU = this.oV(this.names.position), dU = 0; dU < NU.length; dU++) vU(tU, NU[dU].vgU) && gU.push(NU[dU].GV);
+         return gU
+       }
+       add() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+ ... (23 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L661-L666` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1172-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1172-L1175) · [Before (L661-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L661-L666)

```diff
-     function xo(UU, oU) {
-       return new Date(UU).toLocaleDateString(oU, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       })
+     function qU(UU, uU, FU, tU, aU) {
+       var gU = UU[uU] + FU,
+         pU = UU[uU] + tU;
+       Math.abs(gU - Math.round(gU)) < .002 && (UU[uU] += .002), Math.abs(pU - Math.round(pU)) < .001 && (UU[uU] -= .001)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L669-L772` → after: `L1179-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1179-L1180) · [Before (L669-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L669-L772)

```diff
-     function No(UU) {
-       var oU;
-       let {
-         showing: yU,
-         className: qU
-       } = UU;
-       const {
-         t: RU,
-         selectedLanguage: DU
-       } = (0, MU.J)(), {
-         subscription: ZU,
-         loadFailed: TU,
-         busy: PU,
-         errorKey: pU,
-         change: mU,
-         openManagePage: CU
- ... (88 more removed lines; see GitHub link above)
+     function vU(UU, uU) {
+       return !(UU[0] > uU[3]) && (!(UU[1] > uU[4]) && (!(UU[2] > uU[5]) && (!(UU[3] < uU[0]) && (!(UU[4] < uU[1]) && !(UU[5] < uU[2])))))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L774-L811` → after: `L1182-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1182-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1182-L1228) · [Before (L774-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L774-L811)

```diff
-     var zo = yU(3392),
-       vo = yU(4053);
- 
-     function to(UU) {
-       const {
-         t: oU,
-         selectedLanguage: yU
-       } = (0, MU.J)(), {
-         userContext: RU
-       } = (0, KU.c)(), {
-         superRankInfo: DU
-       } = RU, VU = (0, no.usePurchasesAllowed)(), kU = UU && ((0, dU.gd)(DU) || RU.ranksMayChange) && VU, {
-         accountId: ZU,
-         data: nU
-       } = (0, vo.h)(Oo.d, kU);
-       if ((0, qU.useEffect)((() => {
- ... (22 more removed lines; see GitHub link above)
+     let iU = !1
+   },
+   40713: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => au,
+       f: () => Au,
+       j: () => Uu,
+       k: () => Fu,
+       m: () => mU,
+       p: () => wU,
+       t: () => VU,
+       w: () => HU,
+       x: () => YU,
+       B: () => ou,
+       C: () => DU,
+       G: () => uu
+ ... (31 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L820-L874` → after: `L1232-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1232-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1232-L1236) · [Before (L820-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L820-L874)

```diff
-     function So(UU) {
-       let {
-         showing: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)(), {
-         data: qU,
-         failed: RU
-       } = (0, vo.h)(Bo.d, oU);
-       return 0 === (null === qU || void 0 === qU ? void 0 : qU.length) || null === qU && !RU ? null : (0, hU.jsxs)("div", {
-         className: "SettingBox AccountSettingsPaymentHistory",
-         children: [(0, hU.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: yU("paymentHistory:title")
-         }), null === qU && RU && (0, hU.jsx)("div", {
- ... (39 more removed lines; see GitHub link above)
+     function WU(UU, uU, FU, tU, aU, gU) {
+       if ("number" !== typeof FU) {
+         for (let tU = 0; tU < FU.length; tU++)
+           if (!KU(UU[uU + tU], FU[tU])) return !1;
+         return !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L876-L911` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1238) · [Before (L876-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L876-L911)

```diff
-     };
- 
-     function Uy(UU) {
-       let {
-         warning: oU,
-         subscriptions: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return null !== yU && 0 === yU.length ? (0, hU.jsx)(hU.Fragment, {
-         children: qU(oU)
-       }) : (0, hU.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [qU(oU), null === yU && (0, hU.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
- ... (20 more removed lines; see GitHub link above)
+       return !!KU(UU[uU], FU) && (void 0 === tU || !!KU(UU[uU + 1], tU) && (void 0 === aU || !!KU(UU[uU + 2], aU) && (void 0 === gU || KU(UU[uU + 3], gU))))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L915-L988` → after: `L1241-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1241-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1241-L1243) · [Before (L915-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L915-L988)

```diff
-     function yy(UU) {
-       let {
-         showing: oU
-       } = UU;
-       const {
-         userContext: yU,
-         isUserContextUpdating: RU
-       } = (0, KU.c)(), {
-         t: DU
-       } = (0, MU.J)(), [VU, kU] = (0, qU.useState)(!1), [ZU, TU] = (0, qU.useState)(null), PU = (0, qU.useRef)(oU);
-       (0, qU.useEffect)((() => (PU.current = oU, () => {
-         PU.current = !1
-       })), [oU]);
-       const pU = RU || VU;
-       return (0, hU.jsxs)("div", {
-         className: "AccountSettingsDeleteAccountButtonContainer",
- ... (58 more removed lines; see GitHub link above)
+     function KU(UU, uU) {
+       const FU = Math.fround(uU);
+       return UU === FU && (0 !== FU || 1 / UU === 1 / FU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L991-L992` → after: `L1246-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1246-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1246-L1250) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L991-L992)

```diff
-     function qy(UU, oU) {
-       return (0, bU.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : UU ? "auth:deleteAccountLossWarning" : oU ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
+     function xU(UU, uU, FU, tU) {
+       const aU = UU.getBuffer();
+       if (!aU || !UU.isUpdatable()) return;
+       const gU = UU._engine;
+       gU.zL >= 2 ? (LU(gU, aU, uU, FU, tU), eU(gU)) : UU.updateDirectly(uU.subarray(FU, tU), FU)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L994-L1004` → after: `L1252-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1252-L1254) · [Before (L994-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L994-L1004)

```diff
-     async function Ry(UU) {
-       try {
-         const {
-           accountCreatedAt: oU
-         } = await (0, Po.i)(SU.b.getPlayerProfile(UU, {
-           lowerCaseName: UU.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== oU && Date.now() - oU >= 7 * dU.l
-       } catch (oU) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", oU), !0
-       }
+ 
+     function LU(UU, uU, FU, tU, aU) {
+       UU.bindArrayBuffer(uU), UU._gl.bufferSubData(UU._gl.ARRAY_BUFFER, tU * Float32Array.BYTES_PER_ELEMENT, FU, tU, aU - tU)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1011-L1059` → after: `L1258-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1258-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1258-L1275) · [Before (L1011-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1011-L1059)

```diff
-       let {
-         showing: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)(), {
-         data: qU,
-         failed: RU
-       } = (0, vo.h)(Dy.b, oU), DU = null === qU ? null : (0, Dy.c)(qU);
-       return (0, hU.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, hU.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: yU("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === DU && !RU && (0, hU.jsx)(JU.b, {}), null === DU && RU && (0, hU.jsxs)("div", {
-           className: "BlockedAndIgnoredPlayersError",
- ... (33 more removed lines; see GitHub link above)
+       UU._cachedVertexBuffers = null
+     }
+     class bU {
+       constructor(UU) {
+         this.engine = UU, this.pages = []
+       }
+       static forEngine(UU) {
+         const uU = UU;
+         if (!(uU.zL >= 2) || !qU.test(uU.getGlInfo().renderer)) return null;
+         let FU = CU.get(UU);
+         if (!FU) {
+           const tU = new bU(uU);
+           FU = tU, CU.set(UU, tU);
+           const aU = UU.UL.add((() => {
+             for (const UU of tU.pages) UU.restore()
+           }));
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1061-L1062` → after: `L1277-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1277-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1277-L1313) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1061-L1062)

```diff
-         })]
-       })
+         }
+         return FU
+       }
+       allocate(UU) {
+         const uU = Math.max(16, 16 * Math.ceil(UU / 16));
+         for (const tU of this.pages) {
+           const UU = tU.take(uU);
+           if (UU >= 0) return {
+             page: tU,
+             start: UU,
+             size: uU
+           }
+         }
+         const FU = new iU(this.engine, Math.max(65536, uU));
+         return this.pages.push(FU), {
+           page: FU,
+ ... (21 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1064-L1136` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1315-L1316) · [Before (L1064-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1064-L1136)

```diff
-     const Zy = (0, qU.memo)((function(UU) {
-       var oU, yU;
-       let {
-         showing: RU,
-         inGame: DU
-       } = UU;
-       const {
-         t: ZU,
-         selectedLanguage: TU
-       } = (0, MU.J)(), {
-         hideSocialLocationFrom: PU
-       } = (0, YU.q)(["hideSocialLocationFrom"]), pU = (0, no.usePurchasesAllowed)(), mU = (0, uo.f)();
-       (0, Zo.j)();
-       const CU = (0, wU.c)(),
-         {
-           userContext: FU,
- ... (57 more removed lines; see GitHub link above)
+     const qU = /Direct3D11|D3D11/,
+       CU = new WeakMap;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1138-L1139` → after: `L1318-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1318-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1318-L1321) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1138-L1139)

```diff
-       function xo(UU) {
-         UU !== sU && ((0, LU.m)(UU) ? (UU = (0, LU.q)(UU), QU(ZU("homePage:nameCharacters"))) : QU(null), Fo.current && (Fo.current.value = UU), rU(UU))
+     function vU(UU, uU, FU, tU, aU) {
+       if (!(aU <= tU)) {
+         if (uU < 0 || uU + (aU - tU) > UU.size) throw new Error(`ThinInstanceArena: write of ${aU-tU} floats at ${uU} overruns a ${UU.size}-float slot`);
+         UU.page.write(UU.start + uU, FU, tU, aU)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1395-L1411` → after: `L1324-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1324-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1324-L1377) · [Before (L1395-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1395-L1411)

```diff
-     var Ty = yU(36325),
-       hy = yU(4961),
-       Py = yU(1782),
-       py = yU(2385),
-       my = yU(10644),
-       Cy = yU(36330);
- 
-     function wy() {
-       const {
-         t: UU
-       } = (0, MU.J)();
-       return (0, py.i)("localPlayerAlive") ? (0, hU.jsx)(my.d, {
-         icon: "camera-alt",
-         title: UU("screenshotMode:title"),
-         sub: UU("screenshotMode:entrySub"),
-         onClick: Cy.f
- ... (1 more removed lines; see GitHub link above)
+     class iU {
+       constructor(UU, uU) {
+         this.engine = UU, this.data = void 0, this.buffer = void 0, this.free = void 0, this.runs = [], this.sorted = [], this.data = new Float32Array(uU), this.free = [0, uU], this.buffer = new((0, AU.c)().ArenaBuffer)(UU, this.data, !1, 0, !1, !0)
+       }
+       take(UU) {
+         const uU = this.free;
+         for (let FU = 0; FU < uU.length; FU += 2)
+           if (uU[FU + 1] >= UU) {
+             const tU = uU[FU];
+             return uU[FU + 1] === UU ? uU.splice(FU, 2) : (uU[FU] += UU, uU[FU + 1] -= UU), tU
+           } return -1
+       }
+       give(UU, uU) {
+         const FU = this.free;
+         let tU = 0;
+         for (; tU < FU.length && FU[tU] < UU;) tU += 2;
+ ... (38 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1413-L1416` → after: `L1379-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1379-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1379-L1439) · [Before (L1413-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1413-L1416)

```diff
-     var Ky = yU(36347);
-     const Fy = (0, qU.memo)((function(UU) {
-         let {
-           inGame: oU
+     const sU = "matrix";
+     class GU {
+       constructor(UU, uU, FU, tU, aU, gU) {
+         let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
+         this.callbacks = uU, this.initialCapacity = FU, this.capacityIsConst = tU, this.strides = aU, this.flushQueue = gU, this.nextId = 0, this.pickable = void 0, this.arena = void 0, this.idToMetadata = {}, this.meshVariations = {}, this.bounds = void 0, this.tempBuffers = {}, … [truncated]
+         const nU = UU.nD(),
+           NU = GU.tempVector.set(Math.abs(nU.minimum.x), Math.abs(nU.minimum.y), Math.abs(nU.minimum.z));
+         if (NU.maximizeInPlaceFromFloats(Math.abs(nU.maximum.x), Math.abs(nU.maximum.y), Math.abs(nU.maximum.z)), this.bounds = {
+             sphere: {
+               radius: NU.length()
+             }
+           }, UU.FL = !0, UU.oe = !1, UU.saU = !0, UU.gL = !0, UU.QG(!1), this.setPickable(!1), FU < 1 || !Number.isInteger(FU)) throw new Error(`Capacity must be a positive integer, not ${FU}`);
+         for (const dU in this.strides) {
+           const UU = this.strides[dU];
+           if (UU < 1 || UU > 16 || !Number.isInteger(UU)) throw new Error(`Invalid stride for ${dU}, expected a positive integer <= 16, not ${UU}`);
+           this.tempBuffers[dU] = new Float32Array(UU)
+ ... (45 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1419-L1547` → after: `L1471-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1471-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1471-L1563) · [Before (L1419-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1419-L1547)

```diff
-           t: yU,
-           selectedLanguage: qU
-         } = (0, MU.J)(), {
-           clientEscMenuOptions: RU,
-           showDebugOverlay: DU,
-           isTouchScreen: VU
-         } = (0, YU.q)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), kU = (0, FU.g)("hideCoordinates");
-         let ZU = "settingsMenu:showCoordinates",
-           nU = "settingsMenu:showChunkCoordinates";
- 
-         function TU(UU) {
-           const oU = new Intl.DisplayNames([UU], {
-             type: "language"
-           }).of(UU);
-           return oU.charAt(0).toUpperCase() + oU.slice(1)
-         }
- ... (113 more removed lines; see GitHub link above)
+           meshVariation: FU
+         } = uU;
+         return FU.getEnabled(UU)
+       }
+       countEnabled() {
+         let UU = 0;
+         for (const uU in this.meshVariations) {
+           UU += this.meshVariations[uU].numEnabled
+         }
+         return UU
+       }
+       set(UU, uU, FU, tU, aU, gU) {
+         const pU = this.idToMetadata[UU];
+         if (void 0 === pU) throw new Error(`ThinInstanceMesh.set: ${UU} not found`);
+         const nU = this.strides[uU];
+         hU(uU, nU, "number" !== typeof FU ? FU.length : arguments.length - 2);
+ ... (77 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1549-L1653` → after: `L1565-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1565-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1565-L1658) · [Before (L1549-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1549-L1653)

```diff
-           }), (0, hU.jsx)(GU.d, {
-             label: yU("settingsMenu:showTeamSymbols"),
-             checked: RU.showTeamSymbols,
-             onClick: UU => {
-               YU.e.setClientEscMenuOptions({
-                 showTeamSymbols: UU
-               })
-             },
-             circleInfoText: yU("settingsMenu:showTeamSymbolsInfo")
-           })]
-         })
-       })),
-       ey = (0, qU.memo)((function() {
-         const {
-           t: UU
-         } = (0, MU.J)(), {
- ... (89 more removed lines; see GitHub link above)
+             of this.batch.kinds) {
+             const aU = this.interleavedBuffer.createVertexBuffer(UU, uU, tU, FU, !0);
+             aU.hashCode += aU.byteOffset * 2 ** 24, this.babylon.setVerticesBuffer(aU)
+           }
+         }
+       }
+       get babylon() {
+         if ((0, nU.f)(this.mesh)) throw new Error(`${this.mesh.name}: a handle has no Babylon buffers`);
+         return this.mesh
+       }
+       arrayOf(UU) {
+         return UU === sU ? this.batch.matrices : this.batch.attributes
+       }
+       elementStart(UU, uU) {
+         return UU * (uU === sU ? this.strides[sU] : this.batch.rowStride) + this.baseOffsets[uU]
+       }
+ ... (78 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1655-L1693` → after: `L1660-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1660-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1660-L1680) · [Before (L1655-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1655-L1693)

```diff
-             return (0, hU.jsx)("li", {
-               children: UU(Jy[oU], {
-                 count: null !== (yU = null === RU || void 0 === RU ? void 0 : RU[oU]) && void 0 !== yU ? yU : 0
-               })
-             }, oU)
-           }))
-         }), null !== ZU && (0, hU.jsx)(nU.e, {
-           className: "PushNotificationSettingsButton",
-           loading: PU,
-           onClick: () => {
-             pU(!0), ZU().catch((UU => {
-               console.error("Failed to turn on push notifications:", UU)
-             })).finally((() => {
-               oU.current && (pU(!1), CU())
-             }))
-           },
- ... (23 more removed lines; see GitHub link above)
+             this.babylon.SFU(sU), null === (NU = this.interleavedBuffer) || void 0 === NU || NU.updateDirectly(nU, 0)
+           }
+           UU.stale.slots.fill(0), tU.min = uU
+         } else {
+           const FU = this.strides[sU];
+           if (this.matrixSlot) vU(this.matrixSlot, gU * FU, UU.matrices, gU * FU, pU * FU);
+           else if (this.YuU) this.YuU.matrixRows(gU, pU);
+           else {
+             const uU = this.mesh._thinInstanceDataStorage.matrixBuffer;
+             uU && xU(uU, UU.matrices, gU * FU, pU * FU)
+           }
+           if (nU) {
+             const uU = UU.stale;
+             uU.narrow(gU, pU);
+             const {
+               from: FU,
+ ... (5 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1695-L1722` → after: `L1682-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1682-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1682-L1705) · [Before (L1695-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1695-L1722)

```diff
-       }(UU).catch((UU => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", UU), null)))
-     }
- 
-     function Ny() {
-       return (0, ry.b)().then((UU => UU.app + UU.browser + UU.msnPlay > 0), (UU => (console.error("Couldn't tell where push notifications reach this account:", UU), !0)))
-     }
-     async function zy(UU) {
-       const oU = (0, Yy.r)({
-           remindersOn: !0
-         }),
-         yU = null === UU ? Promise.resolve() : UU(),
-         [qU, RU] = await Promise.allSettled([oU, yU]);
-       "rejected" === qU.status && console.error("Failed to turn on Lucky Skin Block reminders:", qU.reason), "rejected" === RU.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", RU.reason), "rejected" !== qU.status && "rejected" !== RU … [truncated]
-         translationKey: "dailyDrop:remindFailed"
-       })
-     }
- ... (12 more removed lines; see GitHub link above)
+         tU.max < pU && (tU.max = -1), aU.fill(0, gU, pU)
+       }
+       resize(UU) {
+         if (this.capacityIsConst) throw new Error(`Exceeding const capacity of ${this.batch.capacity}`);
+         const uU = this.indexToId;
+         this.indexToId = new Uint32Array(UU), this.indexToId.set(uU), this.batch.grow(UU), this.bindArrays(), this.mesh.iFU = this.batch.enabled, this.matrixSlot ? (this.moveToArena(), this.arena.upload()) : this.createInterleavedBuffer()
+       }
+       bindArrays() {
+         this.YuU ? this.YuU.attach(this.batch.matrices, this.batch.attributes) : this.babylon.IFU(sU, this.batch.matrices, this.strides[sU], this.capacityIsConst)
+       }
+       moveToArena() {
+         var UU, uU;
+         const FU = this.arena,
+           tU = this.batch,
+           {
+             attributes: aU,
+ ... (8 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1724-L1732` → after: `L1707-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1707-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1707-L1720) · [Before (L1724-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1724-L1732)

```diff
-       },
-       ty = {
-         remindersOn: {
-           label: "dailyDrop:settingReminders",
-           reportAs: "reminders"
-         },
-         hidden: {
-           label: "dailyDrop:settingHide",
-           reportAs: "hidden"
+         this.releaseSlots();
+         const NU = this.mesh._thinInstanceDataStorage;
+         null === (UU = NU.matrixBuffer) || void 0 === UU || UU.dispose(), NU.matrixBuffer = null;
+         const dU = this.strides[sU];
+         this.matrixSlot = pU, vU(pU, 0, tU.matrices, 0, tU.matrices.length);
+         for (let oU = 0; oU < 4; oU++) this.babylon.setVerticesBuffer(pU.page.buffer.createVertexBuffer(`world${oU}`, pU.start + 4 * oU, 4, dU, !0));
+         if (null === (uU = this.interleavedBuffer) || void 0 === uU || uU.dispose(), this.interleavedBuffer = null, nU) {
+           this.interleavedSlot = nU, vU(nU, 0, aU, 0, aU.length);
+           for (const {
+               name: UU,
+               offset: uU,
+               size: FU
+             }
+             of tU.kinds) this.babylon.setVerticesBuffer(nU.page.buffer.createVertexBuffer(UU, nU.start + uU, FU, gU, !0))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1734-L1772` → after: `L1722-L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1722-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1722-L1757) · [Before (L1734-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1734-L1772)

```diff
-       };
- 
-     function gy(UU) {
-       let {
-         setting: oU,
-         value: yU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)(), DU = (0, Oy.e)(), [kU, ZU] = (0, qU.useState)(null), [nU, TU] = (0, qU.useState)(!1), [PU, pU] = (0, qU.useState)(null);
-       return (0, qU.useEffect)((() => {
-         "remindersOn" === oU && (0, ay.g)().then((UU => {
-           DU.current && pU((() => UU))
-         }), (UU => {
-           console.error("Couldn't tell whether this device can take push notifications:", UU)
-         }))
- ... (23 more removed lines; see GitHub link above)
+       }
+       releaseSlots() {
+         this.matrixSlot && (this.arena.release(this.matrixSlot), this.matrixSlot = null), this.interleavedSlot && (this.arena.release(this.interleavedSlot), this.interleavedSlot = null)
+       }
+       switchBuffers() {
+         this.matrixSlot ? (this.releaseSlots(), this.babylon.IFU(sU, this.batch.matrices, this.strides[sU], this.capacityIsConst), this.mesh.iFU = this.batch.enabled, this.createInterleavedBuffer()) : this.moveToArena()
+       }
+       swapThinInstanceIndices(UU, uU) {
+         if (UU === uU) return;
+         const FU = this.indexToId[UU],
+           tU = this.indexToId[uU];
+         this.idToIndex[FU] = uU, this.idToIndex[tU] = UU, this.indexToId[UU] = tU, this.indexToId[uU] = FU, this.markIndexAsDirty(UU), this.markIndexAsDirty(uU);
+         const aU = this.batch.stale.slots;
+         aU[UU] = 1, aU[uU] = 1, this.batch.swapRows(UU, uU)
+       }
+       markIndexAsDirty(UU) {
+ ... (20 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1774` → after: `L1759-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1759-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1759-L1762) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1774)

```diff
-       })
+       }
+       assertKindExists(UU) {
+         if (!(UU in this.baseOffsets)) throw new Error(`Buffer kind ${UU} not found in list: [${Object.keys(this.baseOffsets).join(", ")}]`)
+       }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1830-L1960` → after: `L1765-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1765-L1766) · [Before (L1830-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1830-L1960)

```diff
-     function Uq() {
-       const {
-         t: UU
-       } = (0, MU.J)(), {
-         clientEscMenuOptions: oU
-       } = (0, YU.q)(["clientEscMenuOptions"]), yU = (0, fy.k)(cy.u), RU = (0, qU.useRef)({
-         landscape: !1,
-         portrait: !1
-       });
-       RU.current.landscape ||= (0, iy.c)(), RU.current.portrait ||= (0, iy.e)();
-       const DU = function(UU, oU, yU) {
-         return UU ? oU ? ["portrait", "landscape"] : ["portrait"] : yU ? ["landscape", "portrait"] : ["landscape"]
-       }(yU, RU.current.landscape, RU.current.portrait);
-       return (0, hU.jsx)(hU.Fragment, {
-         children: DU.map((yU => {
-           const qU = function(UU) {
- ... (115 more removed lines; see GitHub link above)
+     function hU(UU, uU, FU) {
+       if (FU !== uU) throw new Error(`Value length ${FU} does not match stride ${uU} for kind ${UU}`)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L1962-L1993` → after: `L1768-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1768-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1768-L1800) · [Before (L1962-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L1962-L1993)

```diff
- 
-     function mq(UU) {
-       var oU, RU, DU;
-       let {
-         minChunkAddDist: kU,
-         getValue: ZU,
-         onChange: nU,
-         setApplySettingsCallback: TU
-       } = UU;
-       const {
-         t: PU
-       } = (0, MU.J)(), {
-         clientEscMenuOptions: pU
-       } = (0, YU.q)(["clientEscMenuOptions", "showDistantNametags"]), mU = (0, qU.useRef)(ZU("showFog")), CU = (0, qU.useRef)(pU.antiAliasing), wU = (0, qU.useRef)(pU.useWebGpu), [KU, eU] = (0, qU.useState)(null), [sU, rU] = (0, qU.useState)(!1), [aU, OU] = (0, qU.useState)((() = … [truncated]
-       (0, qU.useEffect)((() => {
-         let UU = !1;
- ... (16 more removed lines; see GitHub link above)
+     var EU = FU(40827);
+     class yU {
+       constructor() {
+         this.count = 0, this.spheres = new Float64Array(256), this.ids = new Int32Array(64), this.flags = new Uint8Array(64), this.planes = new Float64Array(24), this.changed = []
+       }
+       add(UU) {
+         this.count === this.ids.length && this.grow();
+         const uU = this.count++;
+         return this.ids[uU] = UU, this.flags[uU] = 0, this.spheres.fill(0, 4 * uU, 4 * uU + 4), uU
+       }
+       remove(UU) {
+         const uU = --this.count;
+         return UU === uU ? -1 : (this.ids[UU] = this.ids[uU], this.flags[UU] = this.flags[uU], this.spheres.copyWithin(4 * UU, 4 * uU, 4 * uU + 4), this.ids[UU])
+       }
+       clear() {
+         this.count = 0
+ ... (17 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L2262-L2346` → after: `L1803-L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1803-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1803-L1813) · [Before (L2262-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L2262-L2346)

```diff
-           min: DU,
-           max: VU,
-           step: kU
-         } = lq.c[UU];
-         return (0, hU.jsx)(GU.g, {
-           name: yU,
-           min: DU,
-           max: VU,
-           step: kU,
-           initValue: oU[UU],
-           format: qU,
-           onChange: oU => {
-             RU(UU, oU)
-           }
-         }, UU)
-       }, VU = (UU, yU, DU) => (0, hU.jsx)(eq.e, {
- ... (69 more removed lines; see GitHub link above)
+           spheres: FU,
+           flags: tU,
+           ids: aU,
+           changed: gU
+         } = this;
+         gU.length = 0;
+         for (let pU = 0; pU < this.count; pU++) {
+           const UU = tU[pU];
+           0 !== (1 & UU) && this.inPlanes(FU, 4 * pU) === (0 !== (2 & UU)) && gU.push(aU[pU])
+         }
+         return gU
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L2348-L2372` → after: `L1815-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1815-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1815-L1835) · [Before (L2348-L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L2348-L2372)

```diff
-     }
- 
-     function tq(UU) {
-       return {
-         ...(() => {
-           switch (UU) {
-             case "sky":
-               return {
-                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
-               };
-             case "grass":
-               return vq(Aq);
-             case "stone":
-               return vq(Hq);
-             case "sand":
-               return vq(bq);
- ... (9 more removed lines; see GitHub link above)
+       inFrustum(UU) {
+         return this.inPlanes(this.spheres, 4 * UU)
+       }
+       inPlanes(UU, uU) {
+         const FU = UU[uU],
+           tU = UU[uU + 1],
+           aU = UU[uU + 2],
+           gU = -UU[uU + 3],
+           pU = this.planes;
+         for (let nU = 0; nU < 24; nU += 4)
+           if (pU[nU] * FU + pU[nU + 1] * tU + pU[nU + 2] * aU + pU[nU + 3] < gU) return !1;
+         return !0
+       }
+       grow() {
+         const UU = 2 * this.ids.length,
+           uU = new Float64Array(4 * UU);
+ ... (5 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L2375-L2560` → after: `L1838-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1838-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1838-L1847) · [Before (L2375-L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L2375-L2560)

```diff
- 
-     function gq(UU) {
-       return Object.freeze({
-         ...lq.f,
-         style: "shapes",
-         outline: 1,
-         lines: !1,
-         ...UU
-       })
-     }
-     const Lq = [{
-         id: "default",
-         settings: lq.f
-       }, {
-         id: "cross",
-         settings: gq({
- ... (170 more removed lines; see GitHub link above)
+     var cU = FU(40504),
+       zU = FU(40401);
+     let JU = 0,
+       SU = new Uint32Array(64),
+       ZU = new Uint32Array(64),
+       jU = new Float64Array(64);
+     class QU {
+       constructor(UU, uU) {
+         this.de = UU, this.callbacks = uU, this.nextObjectId = 0, this.nextThinMeshIndex = 0, this.types = {}, this.groups = {}, this.namedNodes = {}, this.nodeNames = {}, this.thinMeshes = [], this.flushQueue = new oU, this.arena = void 0, this.arenaEnabledSeen = !0, this.object … [truncated]
+           this.updateDirtyNodes(), this.cullObjects(), this.flushBuffersToGpu(), this.recordSceneStats()
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L2603-L2657` → after: `L1850-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1850-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1850-L1902) · [Before (L2603-L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L2603-L2657)

```diff
-     }
- 
-     function Eq(UU) {
-       let {
-         settings: oU,
-         touch: yU,
-         backdrop: qU,
-         className: RU,
-         children: DU,
-         label: kU
-       } = UU;
-       const MU = Xq(oU, ".CrosshairStageControls");
-       return (0, hU.jsxs)("div", {
-         className: VU()("CrosshairStage", RU),
-         style: tq(qU),
-         ...MU.handlers,
- ... (39 more removed lines; see GitHub link above)
+       newObjectType(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
+           capacity: 32,
+           capacityIsConst: !1,
+           strides: {
+             matrix: 16
+           },
+           armourStrides: void 0
+         };
+         const tU = [],
+           aU = {},
+           gU = FU.armourStrides ? [] : null,
+           pU = FU.armourStrides ? [] : null,
+           nU = FU.armourStrides ? [] : null,
+           NU = FU.armourStrides ? [] : null,
+           dU = FU.armourStrides ? [] : null,
+ ... (37 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L2659` → after: `L1904-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1904-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1904-L1920) · [Before (L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L2659)

```diff
-           return window.addEventListener("popstate", yU), () => {
+         AU(uU, null, null), this.defineType(UU, tU, aU, gU, pU, nU, NU, dU)
+       }
+       hasType(UU) {
+         return !!this.types[UU]
+       }
+       instantiate(UU) {
+         const uU = this.nextObjectId++,
+           FU = this.getTypeNodes(UU);
+         return this.objectData[uU] = {
+           type: UU,
+           yU: null,
+           pickable: !0,
+           visible: !0,
+           cull: !1,
+           cullSlot: -1,
+           attachmentsVersion: 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L2661-L2781` → after: `L1922-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1922-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1922-L1943) · [Before (L2661-L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L2661-L2781)

```diff
-             window.removeEventListener("popstate", yU), !UU && null !== (oU = window.history.state) && void 0 !== oU && oU[Wq] && window.history.back()
-           }
-         }), [])
-       }(pU);
-       const wU = (0, qU.useRef)(pU);
-       wU.current = pU, (0, qU.useEffect)((() => {
-         function UU(UU) {
-           "Escape" === UU.key && (UU.stopPropagation(), wU.current())
-         }
-         return window.addEventListener("keydown", UU, !0), () => {
-           window.removeEventListener("keydown", UU, !0)
-         }
-       }), []);
-       const KU = Xq(oU, ".CrosshairFullScreenPanel"),
-         [FU, eU] = (0, qU.useState)(!0),
-         lU = FU && TU;
- ... (105 more removed lines; see GitHub link above)
+             const tU = null === UU.thinMeshIndex ? null : this.thinMeshes[UU.thinMeshIndex],
+               aU = UU.matrix.clone(),
+               gU = null === UU.parent ? aU : UU.worldMatrix.clone();
+             return {
+               thinInstanceId: null !== (FU = null === tU || void 0 === tU ? void 0 : tU.instantiate(uU)) && void 0 !== FU ? FU : null,
+               enabled: null !== UU.parent,
+               GgU: !1,
+               position: UU.position.clone(),
+               rotationEuler: UU.rotationEuler.clone(),
+               rotationQuat: UU.rotationQuat.clone(),
+               eulerStale: !1,
+               scale: UU.scale.clone(),
+               matrix: aU,
+               worldMatrix: gU,
+               invWorldMatrix: UU.invWorldMatrix.clone(),
+               invWorldMatrixDirty: UU.invWorldMatrixDirty,
+ ... (6 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L2783-L2907` → after: `L1945-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1945-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1945-L1956) · [Before (L2783-L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L2783-L2907)

```diff
-           })]
-         }), PU && (0, hU.jsx)("input", {
-           className: "CrosshairCode",
-           readOnly: !0,
-           value: DU,
-           "aria-label": RU("crosshairSettings:copy"),
-           onFocus: UU => {
-             UU.currentTarget.select()
-           }
-         }), (0, hU.jsxs)("div", {
-           "aria-live": "polite",
-           children: [KU && (0, hU.jsx)("div", {
-             className: "CrosshairShareNote Error",
-             children: RU("crosshairSettings:pasteInvalid")
-           }), CU && !KU && (0, hU.jsx)("div", {
-             className: "CrosshairShareNote",
- ... (109 more removed lines; see GitHub link above)
+           })),
+           dirtyQueued: !1,
+           inDirtyBatch: !1,
+           dirtyNodeList: [],
+           dirtyNodeCount: 0,
+           parentThinObjectId: null,
+           parentNodeIndex: null,
+           tempMatrix: zU.e.Identity(),
+           indicesWithThinObjects: new Set,
+           nodeScaleGrowth: 1,
+           attachmentReach: 0
+         }, this.objectData[uU].cullSlot = this.cullSpheres.add(uU), this.setDirtyInternal(uU, this.objectData[uU], 0), uU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L2909-L3099` → after: `L1958-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1958-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1958-L1959) · [Before (L2909-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L2909-L3099)

```diff
-       return (0, hU.jsxs)("div", {
-         className: "SettingsMenuRightInner ReplayViewerCategory",
-         children: [(0, hU.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, hU.jsx)("div", {
-             className: "ReplayViewerCategoryRecordingRow",
-             children: oU ? (0, hU.jsxs)(hU.Fragment, {
-               children: [(0, hU.jsxs)(nU.L, {
-                 className: "ReplayViewerCategoryButton",
-                 onClick: wU,
-                 disabled: !pU,
-                 children: [(0, hU.jsx)("span", {
-                   children: "Stop Recording"
-                 }), (0, hU.jsx)(ZR.d, {
-                   noaAction: "recordGame"
-                 })]
- ... (175 more removed lines; see GitHub link above)
+       has(UU) {
+         return void 0 !== this.objectData[UU]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3101-L3156` → after: `L1961-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1961-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1961-L1967) · [Before (L3101-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3101-L3156)

```diff
-     };
- 
-     function CR() {
-       return Promise.all([yU.e(97), yU.e(157), yU.e(154), yU.e(150)]).then((() => yU(44423))).then((UU => ({
-         default: UU.ShaderPackCategory
-       })), (UU => (console.error("Failed to load the shader pack settings", UU), {
-         default: wR
-       })))
-     }
- 
-     function wR() {
-       const {
-         t: UU
-       } = (0, MU.J)();
-       return (0, hU.jsx)("div", {
-         className: "SettingsMenuRightInner",
- ... (40 more removed lines; see GitHub link above)
+       delete() {
+         let UU = null;
+         for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
+         for (const gU of FU) try {
+           this.deleteObject(gU, this.getObjectData(gU))
+         } catch (aU) {
+           UU ??= aU
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3158-L3164` → after: `L1969-L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1969-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1969-L1980) · [Before (L3158-L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3158-L3164)

```diff
-       });
-       for (let DU = oU.nextNode(); null !== DU; DU = oU.nextNode()) {
-         var yU;
-         const UU = (null !== (yU = DU.textContent) && void 0 !== yU ? yU : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== UU) {
-           var qU, RU;
-           return (null !== (qU = null === (RU = UU.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === RU ? void 0 : RU[0]) && void 0 !== qU ? qU : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
+         if (null !== UU) throw UU
+       }
+       clear() {
+         this.nextObjectId = 0, this.nextThinMeshIndex = 0;
+         for (const UU in this.groups) delete this.groups[UU];
+         for (const UU of this.thinMeshes) UU.clear();
+         this.thinMeshes.length = 0, this.flushQueue.clear();
+         for (const UU in this.objectData) {
+           const uU = this.objectData[UU],
+             FU = this.types[uU.type].typeNodes;
+           for (let UU = 0; UU < FU.length; UU++) this.disposeAllTransformNodesInternal(uU.nodes[UU]);
+           delete this.objectData[UU]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3167-L3249` → after: `L1985-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L1985-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L1985-L1996) · [Before (L3167-L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3167-L3249)

```diff
-       return ""
-     }
- 
-     function QR(UU, oU) {
-       const yU = JR(oU).slice(0, 40) || "blank";
-       return `${(JR(UU.toLowerCase())||"none").slice(0,Math.max(23,FR.S-1-yU.length))}:${yU}`.slice(0, FR.S)
-     }
- 
-     function AR(UU, oU) {
-       const yU = 10 ** oU;
-       return Math.round(UU * yU) / yU
-     }
- 
-     function HR(UU, oU) {
-       return `${AR(UU,1)}x${AR(oU,1)}`
-     }
- ... (67 more removed lines; see GitHub link above)
+       QG(UU, uU) {
+         this.setNodeEnabled(UU, 0, uU)
+       }
+       setNodeEnabled(UU, uU, FU) {
+         if ("boolean" !== typeof FU) throw new Error(`Object ${UU} node ${uU} given enabled ${FU}, not a boolean`);
+         const tU = this.getObjectData(UU),
+           aU = this.getObjectNode(tU, uU);
+         if (aU.enabled = FU, aU.GgU === FU) return;
+         const gU = this.types[tU.type].typeNodes[uU];
+         if (null !== gU.parent) {
+           const UU = FU && this.getObjectNode(tU, gU.parent).GgU;
+           if (aU.GgU === UU) return
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3252-L3271` → after: `L2001-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2001-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2001-L2004) · [Before (L3252-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3252-L3271)

```diff
-       return yU
-     }
-     var iR = yU(741),
-       fR = yU(1477),
-       UD = yU(1841),
-       oD = yU(2046),
-       yD = yU(4696),
-       qD = yU(1667),
-       RD = yU(801);
-     async function DD(UU, oU) {
-       let yU;
-       const qU = new Promise((UU => {
-         yU = setTimeout((() => {
-           UU(!1)
-         }), oU)
-       }));
- ... (4 more removed lines; see GitHub link above)
+       setGroupEnabled(UU, uU, FU) {
+         const tU = this.getObjectData(UU),
+           aU = this.getGroupIndices(tU, uU);
+         for (const gU of aU) this.setNodeEnabled(UU, gU, FU)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3273-L3365` → after: `L2006-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2006-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2006-L2008) · [Before (L3273-L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3273-L3365)

```diff
-     }
-     var VD = yU(794),
-       kD = yU(1676),
-       MD = yU(2175);
-     async function ZD(UU) {
-       const oU = jR,
-         qU = (0, RD.h)(),
-         RU = {
-           build: "" === qU ? String(iR.d) : `${iR.d}+${qU}`,
-           client: oq.B.client,
-           site: bU.siteUsed,
-           userAgent: navigator.userAgent.slice(0, oU.userAgentLength),
-           language: ao.e.get().getCurrentLanguageCode()
-         },
-         DU = (0, VD.peekVisitSessionId)();
-       null !== DU && (RU.visitSessionId = DU);
- ... (77 more removed lines; see GitHub link above)
+       rgU(UU, uU) {
+         const FU = this.getObjectData(UU);
+         return this.getObjectNode(FU, uU)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3367-L3387` → after: `L2010-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2010-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2010-L2050) · [Before (L3367-L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3367-L3387)

```diff
-     }
- 
-     function FD() {
-       return null !== pD || null !== hD || performance.now() < mD || (pD = (0, TD.k)(nD.q).catch((UU => (console.warn("The player reports flag couldn't be read", UU), null))).then((UU => {
-         if (pD = null, null === UU) return void(mD = performance.now() + 6e4);
-         const oU = wD();
-         hD = UU, wD() !== oU && KD()
-       }))), wD()
-     }
- 
-     function eD(UU) {
-       const {
-         maxAttachments: oU,
-         contentTypes: yU
-       } = function(UU) {
-         return UU ? {
- ... (5 more removed lines; see GitHub link above)
+       getCulledForEntity(UU, uU) {
+         const FU = this.getObjectData(UU);
+         return FU.cull && FU.yU === uU
+       }
+       getEnabled(UU) {
+         return this.getNodeEnabled(UU, 0)
+       }
+       getNodeEnabled(UU, uU) {
+         return this.rgU(UU, uU).enabled
+       }
+       getActuallyEnabled(UU) {
+         return this.getNodeActuallyEnabled(UU, 0)
+       }
+       getNodeActuallyEnabled(UU, uU) {
+         return this.rgU(UU, uU).GgU
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3397-L3452` → after: `L2053-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2053-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2053-L2201) · [Before (L3397-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3397-L3452)

```diff
-     }
- 
-     function lD() {
-       return eD(function() {
-         var UU;
-         const oU = null === (UU = xU.userContextManager.peekCurrentUserContext()) || void 0 === UU ? void 0 : UU.signedInAccountId();
-         return void 0 === oU || null === oU
-       }())
-     }
-     async function sD(UU, oU) {
-       const yU = new Set,
-         qU = new Set;
-       return await Promise.all(UU.map((async UU => {
-         const RU = oU[UU.index];
-         void 0 === RU || qU.has(UU.index) || (qU.add(UU.index), await async function(UU, oU) {
-           try {
- ... (40 more removed lines; see GitHub link above)
+       setNodeDisableColorWrite(UU, uU, FU, tU) {
+         const aU = this.getObjectData(UU),
+           gU = this.getObjectNode(aU, uU);
+         if (null === gU.thinInstanceId) return;
+         const pU = this.types[aU.type].typeNodes[uU],
+           nU = this.thinMeshes[pU.thinMeshIndex],
+           NU = FU ? "depthOnly" : GU.DEFAULT_MESH_VARIATION_NAME;
+         FU && !nU.hasMeshVariationBeenConfigured(NU) && nU.configureMeshVariation(NU, (UU => {
+           UU.material = tU(UU)
+         })), nU.setMeshVariation(gU.thinInstanceId, NU)
+       }
+       mC(UU) {
+         return this.getNodePosition(UU, 0)
+       }
+       getNodePosition(UU, uU) {
+         return this.rgU(UU, uU).position
+ ... (133 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3455-L3464` → after: `L2204-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2204-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2204-L2207) · [Before (L3455-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3455-L3464)

```diff
-       return 429 === UU.httpCode ? {
-         ok: !1,
-         reason: "rateLimited"
-       } : 413 === UU.httpCode || 400 === UU.httpCode ? {
-         ok: !1,
-         reason: "refused",
-         refusal: "invalid"
-       } : {
-         ok: !1,
-         reason: "failed"
+       getNodeWorldMatrix(UU, uU) {
+         const FU = this.getObjectData(UU),
+           tU = this.getObjectNode(FU, uU);
+         return this.catchUp(UU, FU), this.refreshStaleWorld(FU, uU), tU.worldMatrix
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3466-L3490` → after: `L2209-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2209-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2209-L2277) · [Before (L3466-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3466-L3490)

```diff
-     }
- 
-     function aD(UU) {
-       return (0, xU.postJsonWithMetricsCookiesAndJsonResponse)(`${Eo.clientSideServerUrls.indexUrl}/index/player-report/submit`, UU, {
-         retries: 0
-       })
-     }
-     async function OD(UU) {
-       try {
-         if (!1 === hD || PD) return {
-           ok: !1,
-           reason: "disabled"
-         };
-         const yU = {
-             ...UU,
-             text: UU.text.trim(),
- ... (9 more removed lines; see GitHub link above)
+       getObjectBounds(UU, uU, FU) {
+         this.updateDirtyNodes(), uU.xFU(1 / 0), FU.xFU(-1 / 0);
+         const tU = this.getObjectData(UU);
+         if (this.isDeferrable(tU)) return !1;
+         const aU = this.types[tU.type].typeNodes;
+         let gU = !1;
+         for (let pU = 0; pU < tU.nodes.length; pU++) {
+           const UU = tU.nodes[pU];
+           if (!UU.GgU || null === UU.thinInstanceId) continue;
+           const nU = this.thinMeshes[aU[pU].thinMeshIndex].getMesh(UU.thinInstanceId).nD().boundingBox,
+             NU = nU.center,
+             dU = nU.extendSize,
+             AU = UU.worldMatrix.m,
+             oU = NU.x * AU[0] + NU.y * AU[4] + NU.z * AU[8] + AU[12],
+             WU = NU.x * AU[1] + NU.y * AU[5] + NU.z * AU[9] + AU[13],
+             KU = NU.x * AU[2] + NU.y * AU[6] + NU.z * AU[10] + AU[14],
+ ... (53 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3492-L3501` → after: `L2279-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2279-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2279-L2303) · [Before (L3492-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3492-L3501)

```diff
-             if (!(yU in gR)) return "invalid";
-             if (!gR[yU].includes(qU)) return "badCategory";
-             if ("bug" === yU && (void 0 === RU || !LR.includes(RU))) return "badSeverity";
-             if (DU.length < oU.minTextLength) return "textTooShort";
-             if (DU.length > oU.maxTextLength) return "textTooLong";
-             if (VU.length > oU.maxFiles) return "tooManyAttachments";
-             for (const kU of VU) {
-               if (!oU.contentTypes.includes(kU.type)) return "attachmentTypeNotAllowed";
-               if (kU.size < 1) return "invalid";
-               if (kU.size > oU.maxFileBytes) return "attachmentTooLarge"
+           if ("number" !== typeof FU)
+             for (const tU of NU) this.set(tU, uU, FU);
+           else if (void 0 === tU)
+             for (const tU of NU) this.set(tU, uU, FU);
+           else if (void 0 === aU)
+             for (const aU of NU) this.set(aU, uU, FU, tU);
+           else if (void 0 === gU)
+             for (const gU of NU) this.set(gU, uU, FU, tU, aU);
+           else
+             for (const pU of NU) this.set(pU, uU, FU, tU, aU, gU)
+         }
+         this.setForAttachedTransformNodes(pU, uU, FU, tU, aU, gU)
+       }
+       setForAttachmentsIfDefined(UU, uU, FU) {
+         const tU = this.getObjectData(UU);
+         for (const aU of tU.indicesWithThinObjects)
+ ... (9 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3503-L3532` → after: `L2305-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2305-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2305-L2314) · [Before (L3503-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3503-L3532)

```diff
-             return null
-           }(yU, lD());
-         if (null !== qU) return {
-           ok: !1,
-           reason: "refused",
-           refusal: qU
-         };
-         const RU = yU.files.map((UU => ({
-             contentType: UU.type,
-             byteLength: UU.size
-           }))),
-           DU = await ZD(yU.game).catch((UU => (console.warn("A player report's context couldn't be read", UU), {}))),
-           VU = {
-             kind: yU.kind,
-             category: yU.category,
-             text: yU.text,
- ... (14 more removed lines; see GitHub link above)
+           }
+         this.setForAttachedTransformNodes(tU, uU, FU)
+       }
+       setForAttachedTransformNodes(UU, uU, FU, tU, aU, gU) {
+         for (const pU of UU.nodes)
+           for (const UU of pU.attachedTransformNodes)
+             for (const pU of UU.getChildMeshes(!1)) {
+               const UU = pU.pD,
+                 nU = null === UU || void 0 === UU ? void 0 : UU[uU];
+               void 0 !== nU && ("number" === typeof nU ? UU[uU] = "number" === typeof FU ? FU : FU[0] : "number" !== typeof FU ? nU.lFU(FU[0], FU[1], FU[2], FU[3]) : nU.lFU(FU, null !== tU && void 0 !== tU ? tU : 0, null !== aU && void 0 !== aU ? aU : 0, null !== gU && void 0 !== … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3534-L3536` → after: `L2316-L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2316-L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2316-L2335) · [Before (L3534-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3534-L3536)

```diff
-           }(VU)
-         } catch (oU) {
-           return rD(oU)
+       }
+       setDirty(UU, uU) {
+         const FU = this.getObjectData(UU);
+         this.getObjectNode(FU, uU);
+         this.setDirtyInternal(UU, FU, uU)
+       }
+       getRestRotation(UU, uU) {
+         return this.types[this.getType(UU)].typeNodes[uU].rotationQuat
+       }
+       getNodeParent(UU, uU) {
+         return this.types[this.getType(UU)].typeNodes[uU].parent
+       }
+       hasNamedNode(UU, uU) {
+         return null !== this.getNamedNodeOrNull(UU, uU)
+       }
+       getNamedNode(UU, uU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3538-L3544` → after: `L2337-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2337-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2337-L2374) · [Before (L3538-L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3538-L3544)

```diff
-         const MU = !0 === kU.attachmentsRefused,
-           ZU = MU ? [] : await sD(Array.isArray(kU.uploads) ? kU.uploads : [], yU.files);
-         return {
-           ok: !0,
-           reportId: String(kU.reportId),
-           attachmentsFailed: ZU.length,
-           attachmentsRefused: MU
+         return FU
+       }
+       getNamedNodeOrNull(UU, uU) {
+         var FU;
+         const tU = this.getType(UU),
+           aU = this.namedNodes[tU];
+         if (!aU) throw new Error(`Type ${tU} has no named nodes, cannot get named node ${uU}`);
+         return null !== (FU = aU[uU]) && void 0 !== FU ? FU : null
+       }
+       getNodeNames(UU) {
+         const uU = this.getType(UU),
+           FU = this.nodeNames[uU];
+         if (!FU) throw new Error(`Type ${uU} has no named nodes`);
+         return FU
+       }
+       getEntityId(UU) {
+ ... (22 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3546-L3549` → after: `L2376-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2376-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2376-L2385) · [Before (L3546-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3546-L3549)

```diff
-       } catch (yU) {
-         return console.warn("A player report couldn't be sent", yU instanceof Error ? yU.name : ""), {
-           ok: !1,
-           reason: "failed"
+       }
+       attachThinObject(UU, uU, FU) {
+         const tU = this.getObjectData(uU),
+           aU = this.getObjectNode(tU, FU),
+           gU = this.getObjectData(UU);
+         null !== gU.parentThinObjectId && this.detachThinObjectInternal(UU, gU), aU.attachedThinObjectIds.push(UU), tU.indicesWithThinObjects.add(FU), tU.attachmentsVersion++;
+         try {
+           this.refreshStaleWorld(tU, FU), this.QG(UU, this.nodeDrawn(tU, aU))
+         } finally {
+           gU.parentThinObjectId = uU, gU.parentNodeIndex = FU, this.deferredObjectIds.delete(UU), gU.nodes[0].worldMatrix = gU.tempMatrix, this.setDirtyInternal(UU, gU, 0)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3552-L3584` → after: `L2389-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2389-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2389-L2395) · [Before (L3552-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3552-L3584)

```diff
-     }
-     var JD = yU(1691),
-       GD = yU(4802);
-     const YD = {
-       kind: "bug",
-       categories: {
-         bug: null,
-         feedback: null
-       },
-       severity: "minor",
-       text: "",
-       game: ""
-     };
-     let QD = YD,
-       AD = null,
-       HD = 0;
- ... (17 more removed lines; see GitHub link above)
+       detachThinObject(UU) {
+         const uU = this.getObjectData(UU);
+         if (null === uU.parentThinObjectId) throw new Error(`Object ${UU} is not attached`);
+         this.detachThinObjectInternal(UU, uU)
+       }* iterateAttachedThinObjects(UU, uU) {
+         const FU = this.rgU(UU, uU);
+         for (let tU = FU.attachedThinObjectIds.length - 1; tU >= 0; tU--) yield FU.attachedThinObjectIds[tU]
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3586-L3646` → after: `L2397-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2397-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2397-L2407) · [Before (L3586-L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3586-L3646)

```diff
-     }
- 
-     function zD(UU, oU) {
-       QD = function(UU) {
-         let {
-           categories: oU,
-           text: yU,
-           game: qU
-         } = UU;
-         return null === oU.bug && null === oU.feedback && "" === yU && "" === qU
-       }(UU) ? YD : UU, AD = null !== oU && void 0 !== oU ? oU : bD()
-     }
- 
-     function vD() {
-       QD = YD, AD = null
-     }
- ... (45 more removed lines; see GitHub link above)
+       detachAllThinObjects(UU, uU) {
+         const FU = this.getObjectData(UU),
+           tU = this.rgU(UU, uU);
+         try {
+           for (const UU of tU.attachedThinObjectIds) {
+             const uU = this.getAttachedObjectDataOrNull(UU);
+             null !== uU && this.removeThinObjectParent(UU, uU)
+           }
+         } finally {
+           FU.indicesWithThinObjects.delete(uU), tU.attachedThinObjectIds.length = 0, this.updateAttachmentReach(FU)
+         }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3648-L3844` → after: `L2409-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2409-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2409-L2477) · [Before (L3648-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3648-L3844)

```diff
-     }
-     const uD = {
-       textTooShort: "feedback:tooShort",
-       textTooLong: "feedback:invalid",
-       badCategory: "feedback:invalid",
-       badSeverity: "feedback:invalid",
-       tooManyAttachments: "feedback:tooManyFiles",
-       attachmentTooLarge: "feedback:fileTooBig",
-       attachmentTypeNotAllowed: "feedback:fileTypeClips",
-       invalid: "feedback:invalid"
-     };
- 
-     function XD(UU, oU) {
-       return "attachmentTypeNotAllowed" !== UU || SD(oU) ? uD[UU] : "feedback:fileTypeImages"
-     }
-     var ED = yU(4972);
- ... (181 more removed lines; see GitHub link above)
+       disposeAllThinObjects(UU, uU) {
+         const FU = this.getObjectData(UU),
+           tU = this.rgU(UU, uU);
+         try {
+           this.disposeAllThinObjectsInternal(tU)
+         } finally {
+           FU.indicesWithThinObjects.delete(uU), tU.attachedThinObjectIds.length = 0, this.updateAttachmentReach(FU)
+         }
+       }
+       attachTransformNode(UU, uU, FU) {
+         const tU = this.getObjectData(uU),
+           aU = this.getObjectNode(tU, FU);
+         if (aU.attachedTransformNodes.push(UU), tU.attachmentsVersion++, this.refreshStaleWorld(tU, FU), UU.QG(this.nodeDrawn(tU, aU)), aU.tempTransformNode) {
+           if ((0, nU.f)(UU) !== (0, nU.f)(aU.tempTransformNode)) throw new Error(`${UU.name} and ${aU.tempTransformNode.name} are not both handles`)
+         } else if ((0, nU.f)(UU)) aU.tempTransformNode = UU.carrier(`${UU.name}TransformNode`, aU.worldMatrix.m);
+         else {
+ ... (53 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3846-L3855` → after: `L2479-L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2479-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2479-L2484) · [Before (L3846-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3846-L3855)

```diff
-           const kU = function(UU, oU) {
-             switch (UU.reason) {
-               case "rateLimited":
-                 return "feedback:rateLimited";
-               case "disabled":
-                 return "feedback:disabled";
-               case "refused":
-                 return XD(UU.refusal, oU);
-               default:
-                 return "feedback:failed"
+           const nU = this.types[gU.type].typeNodes;
+           for (let FU = 0; FU < nU.length; FU++) {
+             const pU = gU.nodes[FU];
+             if (pU.GgU && null !== pU.thinInstanceId) {
+               const gU = nU[FU];
+               this.pickInstance(aU, gU.thinMeshIndex, pU.thinInstanceId, pU, UU, uU, tU)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3857-L3872` → after: `L2486-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2486-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2486-L2495) · [Before (L3857-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3857-L3872)

```diff
-           }(RU, DU);
-           AU.current = !1, aU(!1), GU(kU)
-         }, BU = bU ? vR.map((UU => ({
-           value: UU,
-           label: yU(gD[UU])
-         }))) : tR.map((UU => ({
-           value: UU,
-           label: yU(LD[UU])
-         })));
-       return (0, hU.jsxs)(JD.g, {
-         className: "PlayerFeedbackForm",
-         title: "feedback:title",
-         confirm: {
-           text: "feedback:send",
-           onClick: () => {
-             IU()
+           }
+         }
+         if (-1 === tU.thinMeshIndex || -1 === tU.thinInstanceId) return null;
+         const aU = this.thinMeshes[tU.thinMeshIndex],
+           gU = this.getEntityId(tU.rY);
+         return {
+           result: {
+             distance: Math.sqrt(tU.sqrDistance),
+             pickedPoint: tU.position,
+             pickedMesh: aU.getMesh(tU.thinInstanceId)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L3874-L3999` → after: `L2497-L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2497-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2497-L2770) · [Before (L3874-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L3874-L3999)

```diff
-           disabled: !vU,
-           loading: rU
-         },
-         cancel: {
-           text: "feedback:close",
-           onClick: oU
-         },
-         padStartsOn: "content",
-         children: [(0, hU.jsx)("fieldset", {
-           className: "PlayerFeedbackFieldset",
-           disabled: rU,
-           children: (0, hU.jsxs)("div", {
-             className: "PlayerFeedbackFields",
-             children: [(0, hU.jsx)("div", {
-               className: "PlayerFeedbackRow",
-               children: (0, hU.jsx)(GD.d, {
- ... (110 more removed lines; see GitHub link above)
+           eId: gU
+         }
+       }
+       defineType(UU, uU, FU, tU, aU, gU, pU, nU) {
+         if (!UU) throw new Error(`Falsy type name: ${UU}`);
+         if (this.hasType(UU)) throw new Error(`Type ${UU} already defined`);
+         this.validateTypeMeshes(UU, uU);
+         let NU = 0;
+         for (const dU of uU) {
+           const UU = dU.thinMeshIndex;
+           if (null === UU) continue;
+           const uU = this.thinMeshes[UU],
+             FU = QU.TEMP_SPHERE_SCALE,
+             tU = QU.TEMP_SPHERE_OFFSET;
+           dU.worldMatrix.decompose(FU, void 0, tU);
+           const aU = Math.max(Math.abs(FU.x), Math.abs(FU.y), Math.abs(FU.z)),
+ ... (258 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4001` → after: `L2772-L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2772-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2772-L2855) · [Before (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4001)

```diff
-           NR = xR()
+           this.flushQueue.flush()
+         } finally {
+           var UU;
+           null === (UU = this.arena) || void 0 === UU || UU.upload()
+         }
+       }
+       recordSceneStats() {
+         const UU = window.y;
+         UU && "object" === typeof UU && (UU.mat = this.de.materials.length, UU.mesh = this.de.meshes.length, UU.node = this.de.transformNodes.length, UU.tex = this.de.textures.length, UU.thin = this.thinMeshes.reduce(((UU, uU) => UU + uU.count()), 0), UU.thinEnabled = this.thinMe … [truncated]
+       }
+       pickInstance(UU, uU, FU, tU, aU, gU, pU) {
+         const nU = this.thinMeshes[uU];
+         if (!nU.getPickable()) return;
+         const NU = QU.TEMP_CANDIDATE_POS,
+           AU = QU.TEMP_SPHERE_SCALE;
+         tU.worldMatrix.decompose(AU, void 0, NU);
+ ... (68 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4003` → after: `L2857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2857) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4003)

```diff
-           NR = null, console.warn("The player report's viewport wasn't read", UU)
+           tU ??= pU
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4005-L4066` → after: `L2859-L2867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2859-L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2859-L2867) · [Before (L4005-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4005-L4066)

```diff
-       }(), yo.NotificationProvider.showCustomPopup({
-         body: UU => (0, hU.jsx)(oV, {
-           close: UU
-         }),
-         middleScreenPopupClassName: "PlayerFeedbackPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         aboveTouchKeyboard: !0,
-         unlockPointerKey: "playerFeedbackForm"
-       })
-     }
-     const RV = (0, qU.lazy)((() => yU.e(336).then((() => yU(44411))).then((UU => ({
-         default: UU.BloxdInformation
-       }))))),
-       DV = (0, qU.lazy)(CR);
- 
- ... (46 more removed lines; see GitHub link above)
+         for (let nU = 0; nU < FU.length; nU++) {
+           const UU = uU.nodes[nU],
+             {
+               thinInstanceId: gU
+             } = UU;
+           if (null !== gU) try {
+             this.thinMeshes[FU[nU].thinMeshIndex].delete(gU)
+           } catch (pU) {
+             tU ??= pU
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4068-L4125` → after: `L2869-L2885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2869-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2869-L2885) · [Before (L4068-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4068-L4125)

```diff
-         }));
-         (0, sy.i)("toggleFullCoordinateOverlay", (() => {
-           const UU = Dq("showCoordinates") && Dq("showChunkCoordinates") && Dq("showFPS");
-           Vq("showCoordinates", !UU), Vq("showChunkCoordinates", !UU), Vq("showFPS", !UU), TU()
-         })), (0, sy.i)("updatedChunkLoadDist", (() => {
-           TU()
-         })), (0, qU.useEffect)((() => {
-           if (QU(null), null === YU.e.get("openSettingsCategory")) {
-             const UU = (0, KR.n)() ? kV.get(mU) : void 0;
-             JU(UU && gU.includes(UU) ? UU : VV(mU))
-           }
-         }), [oU]), (0, qU.useEffect)((() => {
-           if (oU && vU.current) return function(UU) {
-             if (lR) return () => {};
-             let oU = null,
-               yU = null;
- ... (42 more removed lines; see GitHub link above)
+           try {
+             this.disposeAllThinObjectsInternal(UU)
+           } catch (pU) {
+             tU ??= pU
+           }
+           try {
+             this.disposeAllTransformNodesInternal(UU)
+           } catch (pU) {
+             tU ??= pU
+           }
+           try {
+             var aU;
+             null === (aU = UU.tempTransformNode) || void 0 === aU || aU.dispose()
+           } catch (pU) {
+             tU ??= pU
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4127-L4229` → after: `L2887-L3015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L2887-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L2887-L3015) · [Before (L4127-L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4127-L4229)

```diff
-         return (0, qU.useEffect)((() => {
-           yU((() => LU))
-         }), [LU, yU]), (0, hU.jsxs)("div", {
-           className: "SettingsMenu Menu",
-           style: oU ? {} : {
-             display: "none"
-           },
-           children: [(0, hU.jsx)(CU, {
-             columnRef: vU,
-             shown: oU,
-             items: gU.map((UU => {
-               const oU = mR[UU].icon;
-               return {
-                 id: UU,
-                 faIcon: "string" === typeof oU ? oU : void 0,
-                 iconElement: "string" === typeof oU ? void 0 : (0, hU.jsx)(oU, {}),
- ... (87 more removed lines; see GitHub link above)
+         const gU = this.cullSpheres.remove(uU.cullSlot);
+         if (-1 !== gU && (this.objectData[gU].cullSlot = uU.cullSlot), delete this.objectData[UU], this.deferredObjectIds.delete(UU), this.reachQueue.delete(uU), null !== tU) throw tU
+       }
+       detachThinObjectInternal(UU, uU) {
+         const FU = this.objectData[uU.parentThinObjectId];
+         if (void 0 === FU) console.warn(`Thin object ${UU} is attached to deleted object ${uU.parentThinObjectId}`);
+         else {
+           const tU = this.getObjectNode(FU, uU.parentNodeIndex),
+             aU = tU.attachedThinObjectIds.indexOf(UU); - 1 !== aU && (tU.attachedThinObjectIds[aU] = tU.attachedThinObjectIds.at(-1), tU.attachedThinObjectIds.pop(), 0 === tU.attachedThinObjectIds.length && FU.indicesWithThinObjects.delete(uU.parentNodeIndex))
+         }
+         this.removeThinObjectParent(UU, uU), this.updateChildEnabled(UU, 0, uU, !0), void 0 !== FU && this.updateAttachmentReach(FU)
+       }
+       getAttachedObjectDataOrNull(UU) {
+         const uU = this.objectData[UU];
+         return void 0 === uU ? (console.warn(`Thin object ${UU} was deleted while still listed as attached`), null) : uU
+       }
+ ... (113 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4231-L4275` → after: `L3017-L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3017-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3017-L3021) · [Before (L4231-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4231-L4275)

```diff
-     function mV(UU) {
-       var oU, yU, RU;
-       let {
-         show: DU
-       } = UU;
-       const {
-         userContext: VU
-       } = (0, KU.c)(), kU = (0, no.usePurchasesAllowed)(), MU = (0, qU.useRef)(null);
-       var ZU, nU;
-       VU !== xU.NULL_USER_CONTEXT && (null === (oU = MU.current) || void 0 === oU ? void 0 : oU.whamm) !== VU.whamm && (MU.current = {
-         whamm: VU.whamm,
-         mountKey: (null !== (ZU = null === (nU = MU.current) || void 0 === nU ? void 0 : nU.mountKey) && void 0 !== ZU ? ZU : -1) + 1
-       });
-       const [TU, PU] = (0, qU.useState)("characters");
-       if ((0, sy.i)(pV, PU), !DU) return null;
-       const pU = null !== (0, nV.j)(Date.now()),
- ... (29 more removed lines; see GitHub link above)
+     function rU(UU, uU, FU, tU) {
+       const aU = 0 !== tU.x ? UU / tU.x : 1,
+         gU = 0 !== tU.y ? uU / tU.y : 1,
+         pU = 0 !== tU.z ? FU / tU.z : 1;
+       return Math.max(Math.abs(aU), Math.abs(gU), Math.abs(pU)) + Math.max(Math.abs(1 - aU), Math.abs(1 - gU), Math.abs(1 - pU))
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4279-L4285` → after: `L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3071) · [Before (L4279-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4279-L4285)

```diff
-       const {
-         t: UU
-       } = (0, MU.J)();
-       return (0, hU.jsx)("div", {
-         className: "CharacterCustomisationNoWebGl SmallTextBold",
-         children: UU((0, hV.f)((0, hV.e)()))
-       })
+       this.ZAU = !1, this.eId = null, this.Km = null, this[Au] = !1, this[HU] = void 0, this[mU] = void 0, this[wU] = void 0, this[YU] = void 0, this[gU.f] = void 0, this[VU] = void 0, this[DU] = void 0, this[Uu] = void 0, this[uu] = void 0, this[Fu] = void 0
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4287-L4318` → after: `L3073-L3090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3073-L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3073-L3090) · [Before (L4287-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4287-L4318)

```diff
-     const wV = (0, hU.jsx)(CV, {});
-     var KV = yU(1823),
-       FV = yU(1831),
-       eV = yU(36417),
-       lV = yU(5897),
-       sV = yU(5274),
-       rV = yU(5381),
-       aV = yU(10528),
-       OV = yU(36426),
-       JV = yU(36442),
-       GV = yU(2325),
-       YV = yU(6381);
- 
-     function QV(UU) {
-       let {
-         item: oU,
- ... (16 more removed lines; see GitHub link above)
+     class au {
+       constructor(UU, uU, FU) {
+         uU = Object.assign({}, TU, uU), this.XW = UU, this.SAU = !!uU.SAU, this.sL = !!uU.sL, this.Yx = uU.KgU, this.Vx = uU.xgU, this.jAU = 6, this.engine = null, this.de = null, this.camera = null, this.qdU = null, this.idU = null, this.QAU = null, this.rAU = null, this.iL = uU … [truncated]
+           var UU = document.createElement("div");
+           UU.id = "noa_fps", UU.style.position = "absolute", UU.style.top = "0", UU.style.right = "0", UU.style.zIndex = "0", UU.style.color = "white", UU.style.backgroundColor = "rgba(0,0,0,0.5)", UU.style.font = "14px monospace", UU.style.textAlign = "center", UU.style.minWidth … [truncated]
+           var uU = 1e3,
+             FU = 0,
+             tU = 0,
+             aU = performance.now(),
+             gU = aU;
+           Lu = function() {
+             FU++;
+             var pU = performance.now();
+             if (pU - gU > tU && (tU = pU - gU), gU = pU, !(pU - aU < uU)) {
+               var nU = Math.round(FU / (pU - aU) * 1e3),
+                 NU = Math.round(1 / tU * 1e3);
+ ... (2 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4320-L4349` → after: `L3092-L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3092-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3092-L3224) · [Before (L4320-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4320-L4349)

```diff
-         })
-       });
-       var VU, MU, ZU;
-       if ((0, GV.f)(qU)) return yU ? (0, hU.jsx)("div", {
-         className: "ShopBlock",
-         style: {
-           minWidth: `${yU.width}rem`,
-           height: "0",
-           minHeight: `${yU.height}rem`
-         },
-         children: (0, hU.jsx)(GV.d, {
-           itemName: qU,
-           amount: null !== (VU = oU.amount) && void 0 !== VU ? VU : 0,
-           amountFontSize: yU.height / 4 + "rem",
-           enchantmentTier: null === (MU = oU.enchant) || void 0 === MU ? void 0 : MU.tier
-         })
- ... (14 more removed lines; see GitHub link above)
+         }(), this.ZY = new QU(this.de, {
+           cAU: UU => {
+             this.tV(UU)
+           },
+           JdU: this.hdU.JdU
+         }), this.iL && this.iL.attach(this)
+       }
+       cL() {
+         return this.TAU
+       }
+       bdU(UU, uU) {
+         this.engine = this.iL?.jaU || this.hdU.egU(UU, uU), this.iL || (UU.addEventListener("webglcontextlost", (uU => {
+           uU.preventDefault();
+           const FU = function(UU, uU, FU) {
+             const tU = {
+                 timestamp: (new Date).toISOString(),
+ ... (117 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4351-L4352` → after: `L3226-L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3226-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3226-L3233) · [Before (L4351-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4351-L4352)

```diff
-       })
-     }
+         uU && (UU.fY(), UU.nL && UU.nL(), UU.gL = !0), UU.oe = tU;
+         var gU = !XU.g.mY(UU);
+         gU && this.qdU.npU(UU, uU, FU), XU.g.npU(this, UU), UU.EY.add((() => {
+           gU && this.qdU.VY(UU), UU.metadata[Au] = !1
+         }))
+       }
+     };
+     var Au = "noa_added_to_scene";
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4355-L4374` → after: `L3236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3236) · [Before (L4355-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4355-L4374)

```diff
-       let {
-         image: oU,
-         width: yU
-       } = UU;
-       const {
-         gameNameWithVariation: qU
-       } = (0, py.i)("connectedGame"), RU = oU.endsWith(".jpg");
-       return (0, hU.jsx)("img", {
-         className: VU()({
-           ShopPixelImage: !RU
-         }),
-         style: void 0 === yU ? void 0 : {
-           width: `${RU?1.6*yU:yU}rem`,
-           height: "auto",
-           fontSize: "1.25rem"
-         },
- ... (4 more removed lines; see GitHub link above)
+       return !!(UU.parent || UU.saU || UU.infiniteDistance || "__root__" === UU.name)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4380-L4387` → after: `L3240-L3247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3240-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3240-L3247) · [Before (L4380-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4380-L4387)

```diff
-       return Array.isArray(UU) ? UU.map((UU => "object" === typeof UU && "style" in UU && UU.style ? {
-         ...UU,
-         style: {
-           ...UU.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : UU)) : UU
+       (0, fU.m)(UU), UU.hdU.vdU(UU);
+       var uU = UU.XW.camera.RUU(),
+         FU = UU.XW.aK,
+         tU = Math.floor(uU[0] + FU[0]),
+         aU = Math.floor(uU[1] + FU[1]),
+         gU = Math.floor(uU[2] + FU[2]),
+         pU = UU.XW.ZC(tU, aU, gU);
+       Ku(UU, pU)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4390-L4414` → after: `L3250-L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3250-L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3250-L3360) · [Before (L4390-L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4390-L4414)

```diff
-     function NV(UU) {
-       var oU, yU;
-       let {
-         title: qU,
-         buttonText: RU,
-         onClick: DU
-       } = UU;
-       return (0, hU.jsxs)("div", {
-         className: "ShopHyperOffer",
-         "data-pad-focusable": !0,
-         onClick: DU,
-         children: [(0, hU.jsx)(bV.c, {
-           className: "ShopHyperOfferLogo"
-         }), (0, hU.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, hU.jsx)(HV.c, {
- ... (9 more removed lines; see GitHub link above)
+     function Ku(UU, uU) {
+       var FU = UU.XW.xG.cameraTint;
+       FU && Array.isArray(FU) && FU.length >= 4 ? UU.mAU = !0 : UU.mAU && (UU.mAU = !1, UU.PgU = -1);
+       const tU = uU !== UU.PgU;
+       if (!UU.mAU && tU && 0 !== uU) {
+         const tU = UU.XW.Co.XuU(uU, 0);
+         if (tU) {
+           const uU = UU.XW.Co.QL(tU),
+             aU = uU.color,
+             gU = uU.alpha;
+           aU && gU && gU < 1 && (FU = [aU[0], aU[1], aU[2], gU])
+         }
+       }
+       UU.PgU = uU, (tU || UU.mAU) && (FU ? (! function(UU, uU) {
+         const {
+           emissiveColor: FU,
+ ... (95 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4437-L4445` → after: `L3364-L3372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3364-L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3364-L3372) · [Before (L4437-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4437-L4445)

```diff
-       for (const {
-           threshold: oU,
-           suffix: yU
-         }
-         of BV)
-         if (UU >= oU) {
-           const qU = UU / oU;
-           return qU >= 100 ? `${Math.floor(qU)}${yU}` : qU >= 10 ? `${qU.toFixed(1).replace(/\.0$/,"")}${yU}` : `${qU.toFixed(2).replace(/\.?0+$/,"")}${yU}`
-         } return String(UU)
+       const uU = UU[0],
+         FU = UU[1],
+         tU = UU[2],
+         aU = Math.atan2(uU, tU),
+         gU = Math.sqrt(uU * uU + tU * tU);
+       return {
+         Ko: aU,
+         maU: Math.atan2(-FU, gU)
+       }
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4447-L4464` → after: `L3374-L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3374-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3374-L3423) · [Before (L4447-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4447-L4464)

```diff
-     const SV = {
-         normal: "0.8em",
-         big: "1em"
-       },
-       dV = (0, qU.memo)((function(UU) {
-         let {
-           item: oU,
-           amount: yU = 0,
-           size: qU = "normal",
-           tier: RU = null
-         } = UU;
-         return (0, hU.jsx)("div", {
-           className: VU()("SmpSlot", `SmpSlot-${qU}`),
-           children: oU && (0, hU.jsx)(GV.d, {
-             itemName: oU,
-             amount: yU > 1 ? yU : 0,
- ... (2 more removed lines; see GitHub link above)
+     FU.d(uU, {
+       b: () => tU,
+       e: () => aU
+     })
+   },
+   41719: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => CU,
+       e: () => GU
+     });
+     var tU = FU(3281),
+       aU = FU.n(tU),
+       gU = FU(4703),
+       pU = FU(4682),
+       nU = FU(41722),
+       NU = FU(41725),
+ ... (34 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4466-L4467` → after: `L3425-L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3425-L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3425-L3475) · [Before (L4466-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4466-L4467)

```diff
-         })
-       }));
+         }
+         var nU = this.ze;
+         if (FU.length !== nU.length || !FU.every(((UU, uU) => UU.i === nU[uU].i && UU.j === nU[uU].j && UU.k === nU[uU].k))) {
+           for (var NU of FU) {
+             var dU = KU(nU, NU.i, NU.j, NU.k);
+             dU && (NU.HNU = dU.HNU)
+           }
+           for (var AU of nU) !KU(FU, AU.i, AU.j, AU.k) && this.soU.length < 16 && this.soU.push(AU);
+           this.ze = FU
+         }
+       }
+       isActive() {
+         return this.ze.length > 0 || this.soU.length > 0
+       }
+       yoU(UU, uU, FU) {
+         this.ze.length > 0 && this.AL.set(UU + "|" + uU + "|" + FU, performance.now() + 5e3)
+ ... (35 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4469-L4484` → after: `L3477-L3478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3477-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3477-L3478) · [Before (L4469-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4469-L4484)

```diff
-     function uV(UU) {
-       let {
-         amount: oU,
-         exact: yU = !1,
-         className: qU
-       } = UU;
-       return (0, hU.jsxs)("span", {
-         className: VU()("SmpGold", qU),
-         children: [(0, hU.jsx)("span", {
-           className: "SmpCoin",
-           children: (0, hU.jsx)(GV.d, {
-             itemName: "Gold Coin",
-             amount: 0
-           })
-         }), yU ? oU.toLocaleString("en-US") : jV(oU)]
-       })
+     function KU(UU, uU, FU, tU) {
+       return UU.find((UU => UU.i === uU && UU.j === FU && UU.k === tU))
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4487-L4508` → after: `L3481-L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3481-L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3481-L3482) · [Before (L4487-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4487-L4508)

```diff
-     function XV(UU) {
-       let {
-         count: oU = 5,
-         grid: yU = !1
-       } = UU;
-       return (0, hU.jsx)("div", {
-         className: yU ? "SmpCardGrid" : "SmpList",
-         "aria-hidden": "true",
-         children: Array.from({
-           length: oU
-         }, ((UU, oU) => (0, hU.jsxs)("div", {
-           className: VU()(yU ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
-           children: [(0, hU.jsx)("div", {
-             className: VU()("SmpSlot", yU ? "SmpSlot-big" : "SmpSlot-normal")
-           }), (0, hU.jsxs)("div", {
-             className: "SmpRowText",
- ... (6 more removed lines; see GitHub link above)
+     function xU(UU, uU, FU) {
+       for (var tU = 0; tU < UU.length; tU++) FU(uU.i + UU[tU][0], uU.j + UU[tU][1], uU.k + UU[tU][2])
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4511-L4523` → after: `L3485-L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3485-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3485-L3490) · [Before (L4511-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4511-L4523)

```diff
-     function EV(UU) {
-       let {
-         title: oU,
-         children: yU
-       } = UU;
-       return (0, hU.jsxs)("div", {
-         className: "SmpEmpty",
-         children: [(0, hU.jsx)("b", {
-           children: oU
-         }), yU && (0, hU.jsx)("small", {
-           children: yU
-         })]
-       })
+     function LU(UU, uU, FU, tU, aU) {
+       for (var gU = 0; gU < 3; gU++) {
+         var pU = 1 === gU ? 1 : 0,
+           nU = FU[pU] - tU[pU] * aU;
+         UU.min[gU] = Math.ceil((uU[gU] - nU) / aU), UU.max[gU] = Math.floor((uU[gU] + nU) / aU)
+       }
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4526-L4537` → after: `L3493-L3516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3493-L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3493-L3516) · [Before (L4526-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4526-L4537)

```diff
-     function WV(UU) {
-       let {
-         entry: oU
-       } = UU;
-       return (0, hU.jsx)(EV, {
-         title: (0, hU.jsx)(HV.c, {
-           text: oU.item.customTitle
-         }),
-         children: (0, hU.jsx)(HV.c, {
-           text: oU.item.description
-         })
-       })
+     function eU(UU, uU, FU, tU) {
+       return uU >= UU.min[0] && uU <= UU.max[0] && FU >= UU.min[1] && FU <= UU.max[1] && tU >= UU.min[2] && tU <= UU.max[2]
+     }
+ 
+     function bU(UU, uU, FU) {
+       UU.empty();
+       for (var tU = 0; tU <= uU[0]; tU++)
+         for (var aU = 0; aU <= tU; aU++)
+           for (var gU = 0; gU <= uU[1]; gU++) FU(tU, gU, aU) && UU.add(tU, gU, aU)
+     }
+     var qU = {
+       Eo: 32,
+       WG: [2, 2],
+       jR: [3, 3],
+       VtU: !1,
+       FgU: !1,
+ ... (8 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4541-L4545` → after: `L3644-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3644-L3645) · [Before (L4541-L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4541-L4545)

```diff
-       return (0, hU.jsx)(GD.d, {
-         ...UU,
-         className: VU()("SmpChoice", UU.className),
-         reselectable: !0
-       })
+       var uU = UU.split("|");
+       return [parseInt(uU.shift()), parseInt(uU.shift()), parseInt(uU.shift()), uU.join("|")]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4548-L4552` → after: `L3677-L3700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3677-L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3677-L3700) · [Before (L4548-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4548-L4552)

```diff
-     function iV() {
-       return (0, hU.jsx)("span", {
-         className: "SmpLoader",
-         children: (0, hU.jsx)(JU.b, {})
-       })
+     function sU(UU, uU, FU, tU) {
+       let [aU, gU, pU, nU, NU, dU] = tU;
+       return UU >= aU && uU >= gU && FU >= pU && UU <= nU && uU <= NU && FU <= dU
+     }
+ 
+     function GU(UU, uU, FU, tU, aU, gU, pU, nU) {
+       if (!aU && 0 === nU.length) return !1;
+       if (gU.has(tU)) return !1;
+       for (const NU of pU)
+         if (sU(UU, uU, FU, NU)) return !1;
+       for (const NU of nU)
+         if (sU(UU, uU, FU, NU)) return !0;
+       return aU || !1
+     }
+ 
+     function PU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
+ ... (8 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4556-L4571` → after: `L3704-L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3704-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3704-L3815) · [Before (L4556-L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4556-L4571)

```diff
-       let {
-         value: oU,
-         onChange: yU,
-         min: RU = 1,
-         max: DU,
-         step: VU = 1,
-         label: kU
-       } = UU;
-       const MU = (0, qU.useRef)(null),
-         ZU = (0, qU.useRef)(oU);
-       ZU.current = oU;
-       const [nU, TU] = (0, qU.useState)(null), PU = UU => Math.max(RU, Math.min(DU, Math.floor(UU))), pU = UU => {
-         const oU = ZU.current,
-           qU = "function" === typeof VU ? VU(oU, UU) : VU,
-           RU = PU(oU + qU * UU);
-         ZU.current = RU, yU(RU)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.XW.entities.mC(UU.XW.pY);
+       var [FU, tU, aU] = uU;
+       return UU.RgU(Math.floor(FU), Math.floor(tU), Math.floor(aU))
+     }
+     CU.prototype.StU = function(UU, uU, FU) {
+       return this.XW.xG.canChange ? PU(UU, uU, FU, this.aUU(UU, uU, FU), this.AgU, this.ngU, this.ogU, this.NgU, this.WgU, this.dgU, !1) : PU(UU, uU, FU, this.aUU(UU, uU, FU), this.ngU, this.AgU, this.NgU, this.ogU, this.dgU, this.WgU, !0)
+     }, CU.prototype.Bo = function() {
+       var UU = performance.now(),
+         uU = this.XW.entities.mC(this.XW.pY),
+         [FU, tU, aU] = hU(this, uU),
+         gU = this.roU;
+       if ((FU !== gU[0] || tU !== gU[1] || aU !== gU[2]) && (this.emit("playerEnteredChunk", FU, tU, aU), this.roU = [FU, tU, aU], this.IoU = 0, this.gWU()), this.RoU.size > 0 && function(UU, uU) {
+           var FU = !1;
+           UU.RoU.forEach(((tU, aU) => {
+             uU - tU >= 1e3 && (UU.RoU.delete(aU), FU = !0)
+           })), FU && (UU.IoU = 0)
+ ... (96 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4573-L4632` → after: `L3817-L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3817-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3817-L3823) · [Before (L4573-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4573-L4632)

```diff
-       (0, qU.useEffect)((() => {
-         if (null === nU) return;
-         let UU;
-         const oU = () => {
-             TU(null)
-           },
-           yU = setTimeout((() => {
-             UU = setInterval((() => {
-               pU(nU);
-               const UU = ZU.current;
-               (nU > 0 ? UU >= DU : UU <= RU) && oU()
-             }), 70)
-           }), 380);
-         return window.addEventListener("pointerup", oU), window.addEventListener("pointercancel", oU), window.addEventListener("blur", oU), () => {
-           clearTimeout(yU), clearInterval(UU), window.removeEventListener("pointerup", oU), window.removeEventListener("pointercancel", oU), window.removeEventListener("blur", oU)
-         }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function JU(UU, uU, FU, tU) {
+       var aU = UU.ie.pM(uU, FU, tU);
+       if (aU) {
+         var [gU, pU, nU] = aU;
+         gU === uU && pU === FU && nU === tU || (UU.haU.remove(gU, pU, nU), UU.EaU.remove(gU, pU, nU), UU.mL.remove(gU, pU, nU), MU(UU, gU, pU, nU))
+       }
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4636` → after: `L3828-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3828-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3828-L3846) · [Before (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4636)

```diff
-       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, UU))) - 1))
+       var uU = UU.haU;
+       if (uU.zo()) return !0;
+       var FU = UU.EaU.count(),
+         tU = UU.yaU.count();
+       if (FU >= UU.AaU) return !0;
+       if (tU >= UU.oaU) return !0;
+       var [aU, gU, pU] = uU.pop();
+       return function(UU, uU, FU, tU) {
+         var aU = UU.yo,
+           gU = UU.vL.nWU(),
+           pU = UU.XW.dtU,
+           nU = [uU, FU, tU, pU].join("|"),
+           NU = uU * aU,
+           dU = FU * aU,
+           AU = tU * aU,
+           oU = UU.EaU.pM(uU, FU, tU);
+ ... (3 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4645-L4647` → after: `L3849-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3849-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3849-L3853) · [Before (L4645-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4645-L4647)

```diff
-     function Vk(UU, oU) {
-       var yU;
-       return oU && (null === (yU = UU[oU]) || void 0 === yU ? void 0 : yU.smp) || null
+     function jU(UU) {
+       var uU = UU.mL;
+       if (uU.zo() && (uU = UU.HL), uU.zo()) return !0;
+       var [FU, tU, aU] = uU.pop();
+       return MU(UU, FU, tU, aU), uU.zo()
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4651-L4659` → after: `L3857-L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3857-L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3857-L3868) · [Before (L4651-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4651-L4659)

```diff
-       const yU = [];
-       for (const RU of (0, IV.p)(UU)) {
-         var qU;
-         const DU = UU[RU];
-         (null === (qU = DU.smp) || void 0 === qU ? void 0 : qU.kind) === oU && yU.push({
-           key: RU,
-           item: DU,
-           meta: DU.smp
-         })
+       var FU = UU.zaU.xo,
+         tU = FU.length > 0 ? FU[FU.length - 1] : null,
+         aU = tU ? UU.ML.XL(tU[0], tU[1], tU[2]) : null;
+       if (UU.XW.dJ.jL(!(aU && aU.qL))) return !0;
+       var gU = UU.zaU;
+       if (gU.zo() && (gU = UU.caU), gU.zo() && !uU && (gU = UU.yaU), gU.zo()) return !0;
+       var [pU, nU, NU] = gU.pop();
+       if (!UU.HL.includes(pU, nU, NU)) {
+         var dU = UU.ML.XL(pU, nU, NU);
+         dU && function(UU, uU) {
+           rU(UU, uU.i, uU.j, uU.k), uU.Rk(), Uu("mesh")
+         }(UU, dU)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4664-L4666` → after: `L3872-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3872-L3873) · [Before (L4664-L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4664-L4666)

```diff
-     function Mk(UU, oU) {
-       var yU;
-       return null !== (yU = kk(UU, oU)[0]) && void 0 !== yU ? yU : null
+     function rU(UU, uU, FU, tU) {
+       UU.yaU.remove(uU, FU, tU), UU.caU.remove(uU, FU, tU), UU.zaU.remove(uU, FU, tU)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4683-L4691` → after: `L3876-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3876-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3876-L3887) · [Before (L4683-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4683-L4691)

```diff
-     function Tk(UU) {
-       const oU = UU - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
-       for (const {
-           divisor: yU,
-           suffix: qU
-         }
-         of nk)
-         if (oU >= yU) return `${Math.floor(oU/yU)}${qU}`;
-       return "<1s"
+     function IU(UU, uU, FU) {
+       if (!uU.kL && !uU.bZ) return !1;
+       if (UU.zaU.includes(uU.i, uU.j, uU.k)) return !1;
+       if (FU) return UU.yaU.remove(uU.i, uU.j, uU.k), UU.caU.remove(uU.i, uU.j, uU.k), UU.zaU.add(uU.i, uU.j, uU.k), !0;
+       if (UU.yaU.includes(uU.i, uU.j, uU.k)) return !1;
+       if (UU.caU.includes(uU.i, uU.j, uU.k)) return !1;
+       var tU = 26 === uU.sZ ? UU.caU : UU.yaU;
+       if (tU.add(uU.i, uU.j, uU.k), UU.koU++, UU.koU > 20) {
+         var [aU, gU, pU] = hU(UU);
+         UU.loU.coU(tU, mU, aU, gU, pU), UU.koU = 0
+       }
+       return !0
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4694-L4708` → after: `L3890-L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3890-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3890-L3891) · [Before (L4694-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4694-L4708)

```diff
-     function hk(UU) {
-       const oU = UU.map(aV.g),
-         yU = [];
-       return oU.forEach(((UU, qU) => {
-         const RU = function(UU) {
-             const oU = UU.match(/\d+/);
-             return oU ? Number(oU[0]) : 0
-           }(UU),
-           DU = qU === oU.length - 1;
-         (DU || 1 === RU || 10 === RU || 100 === RU) && yU.push({
-           label: UU,
-           quantity: RU,
-           isAll: DU
-         })
-       })), yU
+     function kU(UU, uU) {
+       return UU.vL.release(uU), !1
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4710` → after: `L3893-L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3893-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3893-L3904) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4710)

```diff
-     let Pk = null;
+     CU.prototype.ugU = function() {
+       for (this.mL.XM(this.ie), this.HL.empty(), this.haU.empty(), this.yaU.empty(), this.caU.empty(), this.zaU.empty(), this.YoU.clear(), this.RoU.clear(), this.foU.clear(), this.YL = !1; !jU(this););
+       this.IoU = 0
+     };
+     var BU = [
+       [-1, 0, 0],
+       [0, -1, 0],
+       [0, 0, -1],
+       [1, 0, 0],
+       [0, 1, 0],
+       [0, 0, 1]
+     ];
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4712-L4727` → after: `L3906-L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3906-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3906-L3910) · [Before (L4712-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4712-L4727)

```diff
-     function pk(UU, oU) {
-       const yU = oU.trim().toLowerCase();
-       if (!yU) return [];
-       const qU = UU => {
-           if (UU === yU) return 0;
-           if (UU.startsWith(yU)) return 1;
-           const oU = UU.indexOf(yU);
-           return -1 === oU ? -1 : 2 + oU
-         },
-         RU = [];
-       for (const kU of UU) {
-         const UU = [qU(kU.lowerLabel), qU(kU.lowerName)].filter((UU => -1 !== UU));
-         UU.length && RU.push({
-           item: kU,
-           rank: Math.min(...UU)
-         })
+     function MU(UU, uU, FU, tU) {
+       var aU = UU.ML.XL(uU, FU, tU);
+       if (aU) {
+         var gU = aU.NK;
+         UU.emit("chunkBeingRemoved", aU.aL, aU.NK, aU.kS), UU.XW.Io.uoU(aU), aU.dispose(), UU.vL.release(gU), Uu("dispose"), wU(UU, uU, FU, tU, null)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4729-L4739` → after: `L3912-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3912-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3912-L3922) · [Before (L4729-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4729-L4739)

```diff
-       if (RU.length > 0) return RU.sort(((UU, oU) => UU.rank - oU.rank)).map((UU => UU.item));
-       const DU = [...yU],
-         VU = UU => {
-           let oU = 0;
-           for (const yU of DU) {
-             if (oU = UU.indexOf(yU, oU), -1 === oU) return !1;
-             oU++
-           }
-           return !0
-         };
-       return UU.filter((UU => VU(UU.lowerLabel) || VU(UU.lowerName)))
+       UU.ML.gM(uU, FU, tU), UU.ie.remove(uU, FU, tU), UU.foU.size > 0 && UU.foU.delete(uU + "|" + FU + "|" + tU), UU.HL.remove(uU, FU, tU), rU(UU, uU, FU, tU),
+         function(UU, uU, FU, tU) {
+           var aU = uU + "|" + tU,
+             gU = UU.YoU.get(aU);
+           if (void 0 === gU) return;
+           if (FU < gU) return;
+           var pU = null;
+           UU.ie.xo.forEach((function(UU) {
+             UU[0] === uU && UU[2] === tU && UU[1] !== FU && (null === pU || UU[1] > pU) && (pU = UU[1])
+           })), null !== pU ? UU.YoU.set(aU, pU) : UU.YoU.delete(aU)
+         }(UU, uU, FU, tU), UU.XW.vtU()
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4742-L4744` → after: `L3925-L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3925-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3925-L3926) · [Before (L4742-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4742-L4744)

```diff
-     function mk(UU, oU) {
-       var yU;
-       return null !== (yU = null === UU || void 0 === UU ? void 0 : UU[oU]) && void 0 !== yU ? yU : oU
+     function XU(UU, uU, FU) {
+       return [this.ToU(UU), this.ToU(uU), this.ToU(FU)]
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4747-L4754` → after: `L3929-L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3929-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3929-L3930) · [Before (L4747-L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4747-L4754)

```diff
-     function Ck(UU, oU) {
-       const yU = UU.userInput;
-       return void 0 !== oU && "dropdown" === (null === yU || void 0 === yU ? void 0 : yU.type) && yU.dropdownOptions.map(aV.g).includes(oU) ? oU : function(UU) {
-         const oU = UU.userInput;
-         if ("dropdown" !== (null === oU || void 0 === oU ? void 0 : oU.type) || 0 === oU.dropdownOptions.length) return null;
-         const yU = oU.dropdownOptions.map(aV.g);
-         return oU.initialValue && yU.includes(oU.initialValue) ? oU.initialValue : yU[yU.length - 1]
-       }(UU)
+     function RU(UU, uU, FU) {
+       return [this.HoU(UU), this.HoU(uU), this.HoU(FU)]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4758` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3934) · [Before (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4758)

```diff
-       return void 0 === UU ? "" : JSON.stringify(UU)
+       return 0 | Math.floor(UU / this.yo)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4762-L4936` → after: `L3937-L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3937-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3937-L3940) · [Before (L4762-L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4762-L4936)

```diff
-     function Fk() {
-       return (0, qU.useContext)(Kk)
-     }
-     var ek = yU(4187);
-     const lk = (0, qU.memo)((function(UU) {
-         let {
-           name: oU,
-           label: yU,
-           onPick: qU
-         } = UU;
-         return (0, hU.jsxs)("button", {
-           type: "button",
-           className: "SmpCatalogueTile",
-           title: yU,
-           onClick: () => {
-             qU(oU)
- ... (159 more removed lines; see GitHub link above)
+     function lU(UU) {
+       var uU = this.yo,
+         FU = UU % uU | 0;
+       return FU < 0 && (FU += uU), FU
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4940-L4967` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3944) · [Before (L4940-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4940-L4967)

```diff
-       let {
-         browser: oU,
-         children: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)(), RU = Fk();
-       return (0, hU.jsxs)("div", {
-         className: "SmpTopBar",
-         children: [(0, hU.jsx)("div", {
-           className: "SmpSearch",
-           children: (0, hU.jsx)(OU.d, {
-             className: "SmpSearchInput",
-             placeholderText: qU("smpShop:searchPlaceholder"),
-             defaultValue: oU.query,
-             onValueChange: UU => {
- ... (12 more removed lines; see GitHub link above)
+       return UU >> this.moU
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4971-L4993` → after: `L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3948) · [Before (L4971-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4971-L4993)

```diff
-       let {
-         browser: oU,
-         recentLabel: yU,
-         children: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)();
-       return (0, hU.jsxs)("div", {
-         className: "SmpViewBar",
-         children: [(0, hU.jsx)(cV, {
-           options: [{
-             value: "recent",
-             label: yU
-           }, {
-             value: "browse",
- ... (7 more removed lines; see GitHub link above)
+       return UU & this.woU
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4996-L5024` → after: `L3951-L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3951-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3951-L3953) · [Before (L4996-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L4996-L5024)

```diff
-     function Jk(UU) {
-       let {
-         item: oU,
-         names: yU,
-         summary: qU,
-         onBack: RU,
-         children: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, MU.J)();
-       return (0, hU.jsxs)("div", {
-         className: "SmpItemHeader",
-         children: [(0, hU.jsx)(nU.c, {
-           className: "SmpBackButton",
-           onClick: RU,
- ... (13 more removed lines; see GitHub link above)
+     function HU(UU, uU, FU, tU, aU) {
+       let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       void 0 === FU && ([FU, tU, aU] = hU(UU)), uU.YM(((UU, uU, gU) => mU(FU - UU, tU - uU, aU - gU)), gU)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5027-L5063` → after: `L3957-L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3957-L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3957-L3968) · [Before (L5027-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5027-L5063)

```diff
-     function Gk(UU) {
-       let {
-         browser: oU,
-         className: yU,
-         action: qU,
-         above: RU,
-         list: DU,
-         summary: kU,
-         recentLabel: MU,
-         listControls: ZU,
-         onBack: nU
-       } = UU;
-       return (0, hU.jsxs)("div", {
-         className: VU()("SmpScreen", yU),
-         children: [(0, hU.jsx)(ak, {
-           browser: oU,
- ... (21 more removed lines; see GitHub link above)
+     function wU(UU, uU, FU, tU, aU) {
+       for (var gU = !aU || aU && !aU.Bx, pU = -1; pU <= 1; pU++)
+         for (var nU = -1; nU <= 1; nU++)
+           for (var NU = -1; NU <= 1; NU++)
+             if (0 !== (pU | nU | NU)) {
+               var dU = UU.ML.XL(uU + pU, FU + nU, tU + NU);
+               if (dU) {
+                 gU && (dU.kL = !0, dU.fL = !0, UU.XW.dJ.eL(dU)), aU && !aU.lx.get(pU, nU, NU) && (aU.sZ++, aU.lx.set(pU, nU, NU, dU));
+                 var AU = dU.lx.get(-pU, -nU, -NU);
+                 aU && !AU && (dU.sZ++, dU.lx.set(-pU, -nU, -NU, aU), 26 === dU.sZ && IU(UU, dU)), !aU && AU && (dU.sZ--, dU.lx.set(-pU, -nU, -NU, null))
+               }
+             }
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5067-L5073` → after: `L3972-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3972-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3972-L3977) · [Before (L5067-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5067-L5073)

```diff
-       const yU = UU.map((UU => {
-         let {
-           meta: oU
-         } = UU;
-         return oU.pricePerItem
-       }));
-       return "min" === oU ? Math.min(...yU) : Math.max(...yU)
+       var FU = UU * UU,
+         tU = uU * uU;
+       return UU === uU ? (UU, uU, tU) => UU * UU + uU * uU + tU * tU <= FU : UU > uU ? (UU, tU, aU) => !(Math.abs(tU) > uU) && UU * UU + tU * tU + aU * aU <= FU : (UU, uU, aU) => {
+         var gU = UU * UU + aU * aU;
+         return !(gU > FU) && gU + uU * uU <= tU
+       }
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5075-L5076` → after: `L3979-L4027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L3979-L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L3979-L4027) · [Before (L5075-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5075-L5076)

```diff
-     var Qk = yU(8068);
-     const Ak = (0, qU.memo)((function(UU) {
+ 
+     function VU(UU, uU, FU, tU) {
+       var aU = 0,
+         gU = 0,
+         pU = 0,
+         nU = 0,
+         NU = [];
+       FU.forEach((uU => {
+         var FU = UU.ML.XL(uU[0], uU[1], uU[2]);
+         FU && (pU++, NU.push(FU.Ce), FU.jx && aU++, FU.Bx && gU++, 26 === FU.sZ && nU++)
+       }));
+       var dU = FU.length.toString().padEnd(8);
+       if (dU += ("exist: " + pU).padEnd(12), dU += ("full: " + aU).padEnd(12), dU += ("empty: " + gU).padEnd(12), dU += ("surr: " + nU).padEnd(12), tU) {
+         var AU = NU.reduce(((UU, uU) => UU + uU), 0),
+           oU = NU.reduce(((UU, uU) => Math.max(UU, uU)), 0),
+           WU = NU.reduce(((UU, uU) => Math.min(UU, uU)), 0);
+ ... (33 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5079-L5124` → after: `L4030-L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4030-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4030-L4060) · [Before (L5079-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5079-L5124)

```diff
-         t: yU
-       } = (0, MU.J)(), qU = null === UU.seller, RU = UU.quantity * UU.pricePerItem;
-       return (0, hU.jsxs)("div", {
-         className: UU.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
-         children: [(0, hU.jsx)(dV, {
-           item: UU.item,
-           amount: UU.quantity,
-           size: UU.grid ? "big" : "normal",
-           tier: UU.tier
-         }), (0, hU.jsxs)("div", {
-           className: "SmpRowText",
-           children: [(0, hU.jsx)("b", {
-             children: (0, hU.jsx)(HV.c, {
-               text: null !== (oU = UU.title) && void 0 !== oU ? oU : `${UU.quantity}x ${UU.item}`
-             })
-           }), (0, hU.jsxs)("small", {
- ... (30 more removed lines; see GitHub link above)
+         isTouchScreen: uU,
+         clientEscMenuOptions: FU,
+         scriptedCameraFacing: gU,
+         crosshairShownOverride: LU,
+         crosshairGameView: bU
+       } = (0, nU.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), qU = (0, NU.i)("gunshotOrigin"), CU = (0, tU.useRef)(null), vU = (0, tU.useRef)(!1), [iU, GU] = (0, tU.useState)(eU);
+       (0, aU.d)("cameraZoomSet", GU), (0, tU.useEffect)((() => {
+         GU(eU())
+       }), []);
+       const PU = (0, pU.h)("heldItemAim"),
+         EU = PU.gun,
+         yU = (0, KU.h)(),
+         cU = (0, tU.useRef)(yU);
+       cU.current = yU;
+       const [zU, JU] = (0, tU.useState)(!1);
+       (0, tU.useEffect)((() => (0, AU.d)("crosshairAccuracy", sU)), []), (0, aU.d)("mouseState", (UU => {
+ ... (15 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5126` → after: `L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4062) · [Before (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5126)

```diff
-       })
+       }) : null
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5129-L5155` → after: `L4065-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4065-L4066) · [Before (L5129-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5129-L5155)

```diff
-     function Hk(UU) {
-       let {
-         view: oU,
-         onChange: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return (0, hU.jsx)(GD.d, {
-         className: "SmpChoice SmpViewToggle",
-         ariaLabel: qU("smpShop:layout"),
-         options: [{
-           value: "list",
-           label: (0, hU.jsx)(kU.c, {
-             name: "list"
-           }),
- ... (11 more removed lines; see GitHub link above)
+     function eU() {
+       return gU.gameBridge.lookup("cameraZoom", null)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5159-L5206` → after: `L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4087) · [Before (L5159-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5159-L5206)

```diff
-       let {
-         entries: oU,
-         view: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)(), RU = Fk(), DU = "grid" === yU;
-       return (0, hU.jsxs)(hU.Fragment, {
-         children: [!DU && (0, hU.jsxs)("div", {
-           className: "SmpColumns",
-           "aria-hidden": "true",
-           children: [(0, hU.jsx)("span", {}), (0, hU.jsx)("span", {
-             children: qU("smpShop:columnItem")
-           }), (0, hU.jsx)("span", {
-             children: qU("smpShop:columnPriceEach")
-           }), (0, hU.jsx)("span", {
- ... (32 more removed lines; see GitHub link above)
+       iU = UU, bU[0].current || qU.current || CU.current ? PU(UU) : vU = UU
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5212-L5427` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4091) · [Before (L5212-L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5212-L5427)

```diff
-       var oU, yU, RU, DU, ZU, TU, PU, pU, mU, CU;
-       const {
-         t: wU
-       } = (0, MU.J)(), KU = Fk(), {
-         creator: FU,
-         mode: eU
-       } = UU, [lU, sU] = (0, qU.useState)(null !== (oU = null === FU || void 0 === FU ? void 0 : FU.meta.item) && void 0 !== oU ? oU : null), [rU, aU] = (0, qU.useState)(1), [JU, GU] = (0, qU.useState)(0), [YU, QU] = (0, qU.useState)(""), [AU, HU] = (0, qU.useState)(0), bU = (0,  … [truncated]
-       (0, qU.useEffect)((() => {
-         UU.searching || null === vU || vU === bU.current || (bU.current = vU, xU.current = !1, sU(vU), GU(0), aU("list" === eU ? Math.max(1, tU) : 1))
-       }), [vU, UU.searching]);
-       const gU = !!FU && !!lU && FU.meta.item === lU,
-         LU = gU ? FU.meta.owned : null !== (DU = null === (ZU = UU.inventory) || void 0 === ZU || null === (TU = ZU.find((UU => UU.item === lU))) || void 0 === TU ? void 0 : TU.quantity) && void 0 !== DU ? DU : 0,
-         IU = "list" === eU ? Math.max(1, LU) : 45954,
-         BU = null !== (PU = UU.prices[0]) && void 0 !== PU ? PU : null,
-         jU = UU.prices.length ? Math.round(UU.prices.reduce(((UU, oU) => UU + oU), 0) / UU.prices.length) : null,
-         SU = null === (pU = UU.inventory) || void 0 === pU || null === (mU = pU.find((UU => UU.item === lU))) || void 0 === mU ? void 0 : mU.sellPrice;
- ... (200 more removed lines; see GitHub link above)
+       return ((0, dU.i)(UU) - (0, dU.i)(0)) * window.innerHeight / 100
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5430` → after: `L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4094) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5430)

```diff
-     function vk() {
+     function PU(UU) {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5432-L5532` → after: `L4096-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4096-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4096-L4100) · [Before (L5432-L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5432-L5532)

```diff
-       const {
-         t: oU
-       } = (0, MU.J)(), yU = Fk(), RU = null === (UU = yU.shopInfo[yU.categoryKey]) || void 0 === UU ? void 0 : UU.items, DU = Mk(RU, "search"), VU = Mk(RU, "creator"), kU = kk(RU, "enchantedCreator"), ZU = kk(RU, "listing"), TU = Mk(RU, "empty"), PU = rk(DU, ZU.length > 0 || null … [truncated]
-         searched: pU,
-         shown: mU,
-         loading: CU
-       } = PU, [wU, KU] = (0, qU.useState)(!1), [FU, eU] = function() {
-         const [UU, oU] = (0, Qk.d)("smpMarketView", "list");
-         return ["grid" === UU ? "grid" : "list", oU]
-       }(), lU = "grid" === FU, sU = (0, qU.useMemo)((() => ZU.filter((UU => {
-         let {
-           meta: oU
-         } = UU;
-         return null !== oU.seller && oU.item === pU
-       })).map((UU => {
-         let {
- ... (85 more removed lines; see GitHub link above)
+       if (null === (uU = CU.current) || void 0 === uU || uU.call(CU, GU(UU)), bU[0].current) {
+         const uU = `${(0,dU.i)(UU)}vh`;
+         bU[0].current.style.transform = `translateX(calc(0px - ${uU}))`, bU[1].current.style.transform = `translateX(calc(0px + ${uU}))`, bU[2].current.style.transform = `translateY(calc(0px - ${uU}))`, bU[3].current.style.transform = `translateY(calc(0px + ${uU}))`
+       }
+       qU.current && (qU.current.style.filter = `blur(${Math.round(UU/10)}px)`)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5537` → after: `L4105-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4105-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4105-L4106) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5537)

```diff
-         entries: oU
+         custom: uU,
+         touch: FU
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5539-L5573` → after: `L4108-L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4108-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4108-L4166) · [Before (L5539-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5539-L5573)

```diff
-       const {
-         t: yU
-       } = (0, MU.J)(), RU = Fk(), [DU, VU] = (0, qU.useState)({});
-       return (0, hU.jsx)("div", {
-         className: "SmpList",
-         children: oU.map((UU => {
-           var oU, qU, kU;
-           let {
-             key: MU,
-             item: ZU,
-             meta: TU
-           } = UU;
-           const PU = null !== (oU = DU[MU]) && void 0 !== oU ? oU : 1;
-           return (0, hU.jsxs)("div", {
-             className: "SmpRow",
-             children: [(0, hU.jsx)(dV, {
- ... (19 more removed lines; see GitHub link above)
+       const gU = (0, aU.h)("aimingOverlay", "none"),
+         pU = "1.2vh",
+         nU = "0.3vh";
+       (0, tU.useEffect)((() => {
+         vU && PU(vU)
+       }), []);
+       const NU = (0, tU.useRef)(null !== uU);
+       return (0, tU.useLayoutEffect)((() => {
+         var UU;
+         uU ? null === (UU = CU.current) || void 0 === UU || UU.call(CU, GU(iU)) : NU.current && PU(iU);
+         NU.current = null !== uU
+       }), [uU]), (0, xU.jsxs)(xU.Fragment, {
+         children: ["sniper" === gU && (0, xU.jsxs)("div", {
+           ref: qU,
+           className: "GunCrosshairOverlayWrapper",
+           children: [(0, xU.jsx)("div", {
+ ... (43 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5575-L5581` → after: `L4168-L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4168-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4168-L4175) · [Before (L5575-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5575-L5581)

```diff
-               max: 9999999,
-               step: Uk,
-               label: yU("smpShop:pricePerItem")
-             }), (0, hU.jsxs)(nU.q, {
-               loading: RU.isPending(MU),
-               onClick: () => {
-                 RU.act(MU, String(PU))
+               ref: bU[2]
+             }), (0, xU.jsx)("div", {
+               className: "GunCrosshair",
+               style: {
+                 width: nU,
+                 height: pU,
+                 top: "49.4vh",
+                 left: "calc(50vw - 0.15vh)"
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5583-L5585` → after: `L4177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4177) · [Before (L5583-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5583-L5585)

```diff
-               children: [yU("smpShop:list"), " ", (0, hU.jsx)(uV, {
-                 amount: PU
-               })]
+               ref: bU[3]
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5587-L5615` → after: `L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4179) · [Before (L5587-L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5587-L5615)

```diff
-           }, MU)
-         }))
-       })
-     }
-     const gk = (0, qU.memo)((function(UU) {
-       let {
-         itemKey: oU,
-         item: yU,
-         quantity: qU,
-         pricePerItem: RU,
-         tier: DU,
-         selected: kU,
-         onSelect: MU
-       } = UU;
-       return (0, hU.jsxs)("button", {
-         type: "button",
- ... (13 more removed lines; see GitHub link above)
+           })]
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5618-L5638` → after: `L4182-L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4182-L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4182-L4248) · [Before (L5618-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5618-L5638)

```diff
-     }));
- 
-     function Lk() {
-       var UU;
-       const {
-         t: oU
-       } = (0, MU.J)(), yU = Fk(), RU = null === (UU = yU.shopInfo[yU.categoryKey]) || void 0 === UU ? void 0 : UU.items, DU = kk(RU, "sell"), kU = Mk(RU, "empty"), [ZU, nU] = (0, qU.useState)(null), [TU, PU] = (0, qU.useState)({}), pU = DU.find((UU => {
-         let {
-           key: oU
-         } = UU;
-         return oU === ZU
-       }));
-       return 0 === DU.length ? (0, hU.jsx)("div", {
-         className: "SmpScreen",
-         children: (0, hU.jsx)(EV, {
-           title: kU ? (0, hU.jsx)(HV.c, {
- ... (5 more removed lines; see GitHub link above)
+     }
+   },
+   36691: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => LU,
+       f: () => xU
+     });
+     FU(36698);
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(55),
+       pU = FU(36682);
+ 
+     function nU(UU, uU) {
+       return Math.max(1, Math.round(UU * uU))
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5640-L5679` → after: `L4250-L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4250-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4250-L4274) · [Before (L5640-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5640-L5679)

```diff
-       }) : (0, hU.jsxs)("div", {
-         className: "SmpScreen SmpInstantSellTab",
-         children: [(0, hU.jsx)("div", {
-           className: "SmpInventoryGrid",
-           children: DU.map((UU => {
-             var oU, yU;
-             let {
-               key: qU,
-               item: RU,
-               meta: DU
-             } = UU;
-             return (0, hU.jsx)(gk, {
-               itemKey: qU,
-               item: DU.item,
-               quantity: DU.quantity,
-               pricePerItem: DU.pricePerItem,
- ... (24 more removed lines; see GitHub link above)
+       }
+       const KU = WU.map((UU => ({
+         ...UU,
+         x: UU.x - NU,
+         y: UU.y - NU,
+         w: UU.w + 2 * NU,
+         h: UU.h + 2 * NU
+       })));
+       let xU = null,
+         LU = null;
+       if (UU.circle) {
+         const uU = nU(UU.circleThickness, FU),
+           gU = function(UU, uU) {
+             return UU + (UU % 2 === uU ? 0 : 1)
+           }(dU(UU, FU), tU),
+           pU = (aU - gU) / 2;
+ ... (9 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5682-L5739` → after: `L4277-L4278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4277-L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4277-L4278) · [Before (L5682-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5682-L5739)

```diff
-     function Ik(UU) {
-       var oU, yU, qU, RU;
-       let {
-         entry: DU,
-         choice: VU,
-         onChoose: kU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, MU.J)(), TU = Fk(), {
-         key: PU,
-         item: pU,
-         meta: mU
-       } = DU, CU = hk("dropdown" === (null === (oU = pU.userInput) || void 0 === oU ? void 0 : oU.type) ? pU.userInput.dropdownOptions : []), wU = null === VU ? 0 : -(0, aV.e)(pU, VU);
-       return (0, hU.jsxs)(hU.Fragment, {
-         children: [(0, hU.jsx)(dV, {
- ... (42 more removed lines; see GitHub link above)
+     function dU(UU, uU) {
+       return Math.round(UU.circleRadius * uU * 2 + nU(UU.circleThickness, uU))
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5745-L5767` → after: `L4281-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4281-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4281-L4282) · [Before (L5745-L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5745-L5767)

```diff
-     function dk(UU) {
-       let {
-         count: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)(), qU = (0, KU.c)().userContext.getPlayerRanks().includes(uU.g.rank), RU = (0, jk.d)(), DU = qU ? Bk.l : Bk.f;
-       return (0, hU.jsxs)("h3", {
-         className: "SmpSectionTitle SmpListingsTitle",
-         children: [yU(oU > DU ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
-           count: oU,
-           limit: DU
-         }), !qU && RU && (0, hU.jsxs)("button", {
-           type: "button",
-           className: "SmpLink SmpHyperLimit",
-           onClick: () => {
- ... (7 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       return Math.max(2 - uU, 2 * Math.round((UU - uU) / 2) + uU)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5770-L5866` → after: `L4285-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4285-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4285-L4299) · [Before (L5770-L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5770-L5866)

```diff
-     function uk() {
-       var UU;
-       const {
-         t: oU
-       } = (0, MU.J)(), yU = Fk(), qU = null === (UU = yU.shopInfo[yU.categoryKey]) || void 0 === UU ? void 0 : UU.items, RU = kk(qU, "collect"), DU = kk(qU, "myListing"), VU = (UU, oU) => yU.isPending(UU) || !1 === oU.canBuy;
-       return (0, hU.jsxs)("div", {
-         className: "SmpScreen",
-         children: [(0, hU.jsx)("h3", {
-           className: "SmpSectionTitle",
-           children: oU("smpShop:readyToCollect")
-         }), RU.length > 0 ? (0, hU.jsx)("div", {
-           className: "SmpList",
-           children: RU.map((UU => {
-             var qU, RU;
-             let {
-               key: DU,
- ... (81 more removed lines; see GitHub link above)
+     function oU(UU, uU, FU) {
+       const tU = 2 * FU >= uU - 1;
+       return {
+         x: UU,
+         y: UU,
+         size: uU,
+         border: Math.min(FU, Math.floor(uU / 2)),
+         filled: tU
+       }
+     }
+     var WU = FU(1548);
+     const KU = 1.4;
+ 
+     function xU(UU, uU) {
+       return UU && uU ? `scale(${KU})` : "scale(1)"
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5870-L5880` → after: `L4303-L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4303-L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4303-L4306) · [Before (L5870-L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5870-L5880)

```diff
-       let {
-         done: oU,
-         of: yU
-       } = UU;
-       return (0, hU.jsx)("span", {
-         className: "SmpProgress",
-         children: (0, hU.jsx)("i", {
-           style: {
-             width: `${Math.min(100,oU/Math.max(1,yU)*100)}%`
-           }
-         })
+       return "classic" === UU.settings.style ? (0, WU.jsx)(qU, {
+         ...UU
+       }) : (0, WU.jsx)(hU, {
+         ...UU
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5887-L5889` → after: `L4327-L4332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4327-L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4327-L4332) · [Before (L5887-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5887-L5889)

```diff
-         entry: RU,
-         choice: DU,
-         onChoose: VU
+         settings: uU,
+         touch: FU,
+         inPreview: tU,
+         inEditor: gU,
+         pressed: pU = !1,
+         pressRef: nU
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5891-L5981` → after: `L4334-L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4334-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4334-L4338) · [Before (L5891-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5891-L5981)

```diff
-       const {
-         t: kU
-       } = (0, MU.J)(), ZU = Fk(), {
-         key: TU,
-         item: PU,
-         meta: pU
-       } = RU, mU = "dropdown" === (null === (oU = PU.userInput) || void 0 === oU ? void 0 : oU.type) ? PU.userInput.dropdownOptions : [], CU = !0 === pU.processing, wU = null !== pU.creator && (pU.owned > 0 || CU), KU = wU && pU.owned > 0 ? hk(mU) : [], FU = null === DU ? 0 : nul … [truncated]
-       return (0, hU.jsxs)("div", {
-         className: "SmpRow SmpOrderRow",
-         children: [(0, hU.jsx)(dV, {
-           item: pU.item
-         }), (0, hU.jsxs)("div", {
-           className: "SmpRowText",
-           children: [(0, hU.jsx)("b", {
-             children: (0, hU.jsx)(HV.c, {
-               text: PU.customTitle
- ... (75 more removed lines; see GitHub link above)
+       return (0, WU.jsx)("div", {
+         className: aU()("Crosshair", {
+           Touch: FU,
+           CrosshairInPreview: tU,
+           CrosshairInEditor: gU || tU
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5983-L5984` → after: `L4340-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4340-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4340-L4343) · [Before (L5983-L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5983-L5984)

```diff
-         onBack: () => {
-           pU(!1)
+         ref: nU,
+         style: {
+           transform: xU(pU, uU.growOnClick),
+           ...bU(uU, FU)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L5986-L6071` → after: `L4345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4345) · [Before (L5986-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L5986-L6071)

```diff
-         summary: kU.length > 0 && oU(1 === kU.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
-           count: kU.length,
-           price: jV(Yk(kU, "max"))
-         }),
-         list: TU.loading ? (0, hU.jsx)(XV, {}) : kU.length > 0 ? (0, hU.jsx)(ek.e, {
-           lazyLoadedClassName: "SmpList",
-           observerRoot: "SmpBody",
-           rootMargin: Zk,
-           observerUpdateDeps: [kU.length],
-           children: kU.map((UU => (0, hU.jsx)(Ek, {
-             entry: UU,
-             choice: Ck(UU.item, mU[UU.key]),
-             onChoose: oU => {
-               CU({
-                 ...mU,
-                 [UU.key]: oU
- ... (70 more removed lines; see GitHub link above)
+         children: "+"
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6084-L6087` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4350) · [Before (L6084-L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6084-L6087)

```diff
-       let yU = !1;
-       const qU = {};
-       for (const RU in UU) oU(RU, UU[RU]) ? qU[RU] = UU[RU] : yU = !0;
-       return yU ? qU : UU
+       return UU / uU + "px"
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6090-L6281` → after: `L4353-L4359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4353-L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4353-L4359) · [Before (L6090-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6090-L6281)

```diff
-     function oM(UU) {
-       var oU, yU, RU, DU;
-       const {
-         show: ZU,
-         shopInfo: nU,
-         selectedCategoryKey: TU
-       } = UU, {
-         t: PU
-       } = (0, MU.J)(), pU = null !== TU && void 0 !== TU ? TU : "", mU = Vk(nU, pU), CU = null === (oU = nU[pU]) || void 0 === oU ? void 0 : oU.items, wU = null !== mU, [KU, FU] = (0, qU.useState)({}), [eU, lU] = (0, qU.useState)([]), [sU, rU] = (0, qU.useState)(!1), [aU, OU] = ( … [truncated]
-         items: CU,
-         pending: KU,
-         shopInfo: nU,
-         active: wU,
-         show: ZU,
-         canAfford: UU.canAfford,
-         buy: UU.buy
- ... (176 more removed lines; see GitHub link above)
+     function vU(UU, uU, FU, tU) {
+       return {
+         ...GU(UU, uU, FU),
+         width: CU(UU.w, FU),
+         height: CU(UU.h, FU),
+         background: tU
+       }
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6287-L6294` → after: `L4362-L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4362-L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4362-L4370) · [Before (L6287-L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6287-L6294)

```diff
-     function DM(UU) {
-       const oU = [];
-       for (const yU in UU) {
-         const qU = UU[yU].loadout;
-         qU && oU.push({
-           categoryKey: yU,
-           config: qU
-         })
+     function iU(UU, uU, FU) {
+       return {
+         left: CU(UU.x, uU),
+         top: CU(UU.y, uU),
+         width: CU(UU.size, uU),
+         height: CU(UU.size, uU),
+         borderWidth: CU(UU.border, uU),
+         borderColor: FU,
+         background: UU.filled ? FU : void 0
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6299-L6300` → after: `L4380-L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4380-L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4380-L4385) · [Before (L6299-L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6299-L6300)

```diff
-     function VM(UU) {
-       return "gun" === UU.slot ? 0 : UU.tier
+     function GU(UU, uU, FU) {
+       const [tU, aU] = UU.arm ? sU[UU.arm] : [0, 0], gU = Math.round(uU * FU);
+       return {
+         left: CU(UU.x + tU * gU, FU),
+         top: CU(UU.y + aU * gU, FU)
+       }
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6304-L6306` → after: `L4389-L4393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4389-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4389-L4393) · [Before (L6304-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6304-L6306)

```diff
-       const oU = [];
-       for (const yU of (0, IV.p)(UU)) UU[yU].loadout ? oU.includes(RM) || oU.push(RM) : oU.push(yU);
-       return oU
+       return UU.arm ? {
+         "data-arm": UU.arm,
+         "data-x": UU.x,
+         "data-y": UU.y
+       } : {}
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6309-L6316` → after: `L4396-L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4396-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4396-L4504) · [Before (L6309-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6309-L6316)

```diff
-     function MM(UU, oU) {
-       const yU = [];
-       for (const qU in UU) {
-         const RU = UU[qU].loadout;
-         (null === RU || void 0 === RU ? void 0 : RU.kind) === oU && yU.push({
-           key: qU,
-           item: UU[qU],
-           meta: RU
+     function hU(UU) {
+       let {
+         settings: uU,
+         inPreview: FU,
+         inEditor: tU,
+         pressed: nU = !1,
+         spread: dU,
+         spreadRef: AU
+       } = UU;
+       const oU = (0, gU.useRef)(null),
+         {
+           box: xU,
+           dpr: LU
+         } = function(UU) {
+           const [uU, FU] = (0, gU.useState)({
+             box: {
+ ... (93 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6318-L6322` → after: `L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4506) · [Before (L6318-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6318-L6322)

```diff
-       }
-       return yU.sort(((UU, oU) => {
-         const yU = nM(UU.meta) - nM(oU.meta);
-         return 0 !== yU ? yU : UU.meta.free !== oU.meta.free ? UU.meta.free ? -1 : 1 : UU.key.localeCompare(oU.key)
-       }))
+       })
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6324` → after: `L4508-L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4508-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4508-L4522) · [Before (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6324)

```diff
-     const ZM = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];
+   },
+   36700: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => AU,
+       e: () => eU,
+       h: () => LU
+     });
+     var tU = FU(36682);
+     const aU = "XH1-",
+       gU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
+       pU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
+       nU = ["color", "outlineColor"],
+       NU = 1 + 3 * nU.length + pU.length + 1,
+       dU = Math.ceil(8 * NU / Math.log2(62)),
+       AU = aU.length + dU;
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6327` → after: `L4525-L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4525-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4525-L4527) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6327)

```diff
-       return "gun" === UU.kind ? ZM.indexOf(UU.gunClass) : 0
+       let uU = 90;
+       for (const FU of UU) uU = 31 * uU + FU & 255;
+       return uU
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6329` → after: `L4529-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4529-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4529-L4530) · [Before (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6329)

```diff
-     const TM = ["damage", "fireRate", "accuracy"];
+     const WU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
+       KU = BigInt(WU.length);
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6332-L6343` → after: `L4533-L4537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4533-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4533-L4537) · [Before (L6332-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6332-L6343)

```diff
-       var yU, qU, RU;
-       const DU = qM.b[UU];
-       if (!DU) return null;
-       const VU = {
-         ...DU,
-         ...oU
-       };
-       return {
-         damage: VU.damage * (null !== (yU = VU.shotPelletCount) && void 0 !== yU ? yU : 1),
-         fireRate: PM(VU.fireRate, null !== (qU = VU.burstCount) && void 0 !== qU ? qU : 1, null !== (RU = VU.burstDelay) && void 0 !== RU ? RU : 0),
-         accuracy: -(VU.altInaccuracyStanding + VU.altInaccuracyFromShot),
-         clipSize: VU.clipSize
+       let FU = 0n;
+       for (const aU of UU) {
+         const UU = WU.indexOf(aU);
+         if (UU < 0) return null;
+         FU = FU * KU + BigInt(UU)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6347-L6354` → after: `L4545-L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4545-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4545-L4568) · [Before (L6347-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6347-L6354)

```diff
-     function PM(UU, oU, yU) {
-       return 6e4 * oU / (6e4 / UU + (oU - 1) * yU)
-     }
- 
-     function pM(UU, oU, yU, qU) {
-       if ("accuracy" !== UU) return yU <= 0 ? 1 : oU / yU;
-       const RU = Math.sqrt(-qU) - Math.sqrt(-yU);
-       return RU <= 0 ? 1 : 1 - (Math.sqrt(-oU) - Math.sqrt(-yU)) / RU * .94
+     function LU(UU) {
+       let uU = "shapes" === UU.style ? 1 : 0;
+       gU.forEach(((FU, tU) => {
+         UU[FU] && (uU |= 1 << tU + 1)
+       }));
+       const FU = [uU];
+       for (const aU of nU) {
+         const uU = (0, tU.e)(aU, UU[aU]);
+         FU.push(uU >> 16 & 255, uU >> 8 & 255, 255 & uU)
+       }
+       for (const aU of pU) {
+         const {
+           min: uU,
+           step: gU
+         } = tU.b[aU];
+         FU.push(Math.round(((0, tU.e)(aU, UU[aU]) - uU) / gU))
+ ... (8 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6358-L6367` → after: `L4572-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4572-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4572-L4576) · [Before (L6358-L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6358-L6367)

```diff
-       let {
-         iconName: oU
-       } = UU;
-       return sU.gameBridge.lookup("isItemName", oU) ? (0, hU.jsx)(GV.d, {
-         itemName: oU,
-         amount: 1
-       }) : (0, hU.jsx)(kU.c, {
-         name: oU,
-         className: "2x"
-       })
+       for (const uU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${dU}})`, "gi"))) {
+         const UU = bU(xU(uU[1], NU));
+         if (UU) return UU
+       }
+       return null
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6371-L6385` → after: `L4580-L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4580-L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4580-L4598) · [Before (L6371-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6371-L6385)

```diff
-       let {
-         currency: oU,
-         className: yU,
-         iconRef: qU
-       } = UU;
-       return (0, hU.jsx)("span", {
-         ref: qU,
-         className: yU,
-         style: {
-           color: oU.iconColour
-         },
-         children: (0, hU.jsx)(mM, {
-           iconName: oU.icon
-         })
-       })
+       if (!UU || UU.length !== NU || oU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
+       const uU = UU[0],
+         FU = {
+           ...tU.d,
+           style: 1 & uU ? "shapes" : "classic"
+         };
+       gU.forEach(((UU, tU) => {
+         FU[UU] = 0 !== (uU & 1 << tU + 1)
+       }));
+       let aU = 1;
+       for (const tU of nU) FU[tU] = UU[aU] << 16 | UU[aU + 1] << 8 | UU[aU + 2], aU += 3;
+       for (const gU of pU) {
+         const {
+           min: uU,
+           step: pU
+         } = tU.b[gU];
+ ... (3 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6388-L6511` → after: `L4613-L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4613-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4613-L4688) · [Before (L6388-L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6388-L6511)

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
-     function KM(UU) {
-       let {
-         entry: oU,
-         stats: yU,
-         bars: qU,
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

#### 167. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6513-L6519` → after: `L4690-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4690-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4690-L4691) · [Before (L6513-L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6513-L6519)

```diff
-     function eM(UU) {
-       let {
-         entry: oU,
-         buy: yU,
-         canAfford: qU,
-         currency: RU
-       } = UU;
+     function gU(UU, uU) {
+       var FU;
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6521-L6561` → after: `L4693-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4693-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4693-L4700) · [Before (L6521-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6521-L6561)

```diff
-         t: DU
-       } = (0, MU.J)(), {
-         meta: ZU,
-         item: TU
-       } = oU, PU = () => {
-         yU(oU.key, TU)
-       };
-       return (0, hU.jsxs)("div", {
-         className: "LoadoutCardFoot",
-         children: [ZU.equipped && (0, hU.jsxs)("span", {
-           className: "LoadoutCardState LoadoutCardStateEquipped",
-           children: [(0, hU.jsx)(kU.c, {
-             name: "check"
-           }), DU("loadoutShop:equipped")]
-         }), ZU.unlocked && !ZU.equipped && (0, hU.jsxs)(hU.Fragment, {
-           children: [(0, hU.jsx)("span", {
- ... (25 more removed lines; see GitHub link above)
+         min: gU,
+         max: pU,
+         step: nU
+       } = tU[UU];
+       if (!Number.isFinite(uU)) return aU[UU];
+       const NU = (null !== (FU = String(nU).split(".")[1]) && void 0 !== FU ? FU : "").length,
+         dU = Number((Math.round(uU / nU) * nU).toFixed(NU));
+       return Math.min(pU, Math.max(gU, dU))
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6564-L6643` → after: `L4703-L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4703-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4703-L4708) · [Before (L6564-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6564-L6643)

```diff
-     function lM(UU) {
-       let {
-         shopInfo: oU,
-         selectedCategoryKey: yU,
-         selectCategory: RU,
-         buy: DU,
-         canAfford: VU,
-         currencyAmounts: kU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, MU.J)(), nU = DM(oU), {
-         loadout: TU,
-         items: PU
-       } = oU[yU], pU = UU => VU(UU, (0, aV.e)(UU, null)), mU = {
-         buy: (UU, oU) => {
- ... (64 more removed lines; see GitHub link above)
+     function pU(UU, uU, FU) {
+       const tU = "number" === typeof FU ? gU(uU, FU) : FU;
+       return {
+         ...UU,
+         [uU]: tU
+       }
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6647` → after: `L4712-L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4712-L4713) · [Before (L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6647)

```diff
-       return oU.currency ? null === UU || void 0 === UU ? void 0 : UU[oU.currency] : void 0
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       return Object.keys(aU).every((tU => FU.includes(tU) || UU[tU] === uU[tU]))
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6651-L6675` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4717) · [Before (L6651-L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6651-L6675)

```diff
-       let {
-         points: oU,
-         reached: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return (0, hU.jsxs)("div", {
-         className: VU()("LoadoutStep", {
-           LoadoutStepReached: yU
-         }),
-         title: qU("loadoutShop:pointsTooltip", {
-           points: oU
-         }),
-         children: [(0, hU.jsx)(kU.c, {
-           name: "arrow-right",
- ... (9 more removed lines; see GitHub link above)
+       return nU(UU, aU)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6679-L6721` → after: `L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4721) · [Before (L6679-L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6679-L6721)

```diff
-       let {
-         slot: oU,
-         items: yU,
-         selected: qU,
-         onClick: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, MU.J)(), {
-         config: ZU
-       } = oU, nU = "gun" === ZU.slot ? OM(MM(yU, "gun")) : OM(MM(yU, "perk")), TU = "gun" === ZU.slot ? DU("loadoutShop:gun") : DU("loadoutShop:tier", {
-         tier: ZU.tier
-       });
-       return (0, hU.jsxs)("button", {
-         type: "button",
-         className: VU()("LoadoutSlot", {
- ... (27 more removed lines; see GitHub link above)
+       return `#${UU.toString(16).padStart(6,"0")}`
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6725-L6726` → after: `L4725-L4726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4725-L4726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4725-L4726) · [Before (L6725-L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6725-L6726)

```diff
-       var oU;
-       return null !== (oU = UU.find((UU => UU.meta.equipped))) && void 0 !== oU ? oU : null
+       const uU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
+       return uU ? parseInt(uU[1], 16) : null
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6729-L6745` → after: `L4742-L4746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4742-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4742-L4746) · [Before (L6729-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6729-L6745)

```diff
-     function JM(UU) {
-       let {
-         items: oU,
-         buy: yU,
-         affordable: qU,
-         currencyAmounts: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, MU.J)(), VU = MM(oU, "gun"), kU = OM(VU), ZU = {};
-       for (const {
-           meta: MU
-         }
-         of VU) {
-         const UU = yM.d.get(`${MU.gun}GunStats`),
-           oU = hM(MU.gun, UU);
- ... (1 more removed lines; see GitHub link above)
+     function AU() {
+       if (null === NU) {
+         var UU;
+         const uU = aU.g.getItem(nU);
+         NU = null !== (UU = "string" === typeof uU ? (0, gU.e)(uU) : null) && void 0 !== UU ? UU : pU.d
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6747-L6784` → after: `L4748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4748) · [Before (L6747-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6747-L6784)

```diff
-       const nU = function(UU) {
-           const oU = {},
-             yU = {};
-           for (const RU of TM) {
-             oU[RU] = -1 / 0, yU[RU] = 1 / 0;
-             for (const qU in UU) oU[RU] = Math.max(oU[RU], UU[qU][RU]), yU[RU] = Math.min(yU[RU], UU[qU][RU])
-           }
-           const qU = {};
-           for (const RU in UU) {
-             qU[RU] = {};
-             for (const DU of TM) qU[RU][DU] = Math.max(.06, pM(DU, UU[RU][DU], oU[DU], yU[DU]))
-           }
-           return qU
-         }(ZU),
-         TU = kU ? ZU[kU.meta.gun] : void 0,
-         [PU, pU] = DU("loadoutShop:comparing", {
- ... (22 more removed lines; see GitHub link above)
+       return NU
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6794-L6854` → after: `L4752-L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4752-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4752-L4753) · [Before (L6794-L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6794-L6854)

```diff
-       let {
-         scrollerRef: oU
-       } = UU;
-       const yU = (0, qU.useRef)(null),
-         RU = (0, qU.useRef)(null);
-       (0, qU.useEffect)((() => {
-         const UU = oU.current,
-           qU = yU.current,
-           DU = RU.current;
-         if (!UU || !qU || !DU) return;
-         const VU = () => {
-           const oU = UU.clientHeight / Math.max(1, UU.scrollHeight);
-           qU.classList.toggle("BedwarsShopScrollbarIdle", UU.scrollHeight - UU.clientHeight <= 1);
-           const yU = Math.max(28, Math.round(qU.clientHeight * Math.min(1, oU))),
-             RU = Math.max(1, UU.scrollHeight - UU.clientHeight);
-           DU.style.height = `${yU}px`, DU.style.transform = `translateY(${Math.round((qU.clientHeight-yU)*UU.scrollTop/RU)}px)`
- ... (45 more removed lines; see GitHub link above)
+       NU = UU, (0, pU.g)(UU) ? aU.g.removeItem(nU) : aU.g.setItem(nU, (0, gU.h)(UU));
+       for (const uU of dU) uU()
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6858-L6890` → after: `L4756-L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4756-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4756-L4766) · [Before (L6858-L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6858-L6890)

```diff
-     function xM(UU) {
-       let {
-         item: oU,
-         state: yU,
-         currency: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)();
-       if ("done" === yU || "lost" === yU) {
-         var DU;
-         const UU = null === (DU = oU.bedwars) || void 0 === DU ? void 0 : DU.tiers,
-           qU = void 0 !== UU && UU.owned >= UU.total;
-         return (0, hU.jsxs)("span", {
-           className: "BedwarsTilePrice",
-           children: [(0, hU.jsx)(kU.c, {
- ... (17 more removed lines; see GitHub link above)
+     function WU() {
+       const [UU, uU] = (0, tU.useState)(AU);
+       return (0, tU.useEffect)((() => {
+         const UU = () => {
+           uU(AU())
+         };
+         return UU(), FU = UU, dU.add(FU), () => {
+           dU.delete(FU)
+         };
+         var FU
+       }), []), UU
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L6894-L7008` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4789) · [Before (L6894-L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L6894-L7008)

```diff
-       var oU, yU, RU, DU, kU;
-       let {
-         itemKey: MU,
-         item: ZU,
-         state: nU,
-         currency: TU,
-         waiting: PU,
-         actions: pU
-       } = UU;
-       const mU = (0, qU.useRef)(null),
-         CU = (0, qU.useRef)({
-           itemKey: MU,
-           state: nU,
-           actions: pU
-         });
-       CU.current = {
- ... (99 more removed lines; see GitHub link above)
+       return UU * (1 - nU) / (1 - nU * UU)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7010-L7012` → after: `L4791-L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4791-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4791-L4792) · [Before (L7010-L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7010-L7012)

```diff
-     var zM = yU(36495),
-       vM = yU(36478),
-       tM = yU(36487);
+     const AU = .08,
+       oU = 4;
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7014-L7031` → after: `L4794-L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4794-L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4794-L4809) · [Before (L7014-L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7014-L7031)

```diff
-     function gM(UU) {
-       let {
-         currencyAmounts: oU,
-         fx: yU,
-         onFxEnd: qU
-       } = UU;
-       return (0, hU.jsx)("div", {
-         className: "BedwarsShopWallet",
-         children: oU && LM(Object.keys(oU)).map((UU => {
-           const RU = oU[UU];
-           return RU.hidden ? null : (0, hU.jsx)(IM, {
-             currency: UU,
-             info: RU,
-             fx: yU.filter((oU => oU.currency === UU)),
-             onFxEnd: qU
-           }, UU)
- ... (2 more removed lines; see GitHub link above)
+     function WU() {
+       const UU = aU,
+         uU = gU,
+         FU = UU - uU / 2,
+         tU = (2 * UU - 2 * uU) / (2 * oU - 1),
+         pU = [];
+       for (const aU of [-FU, FU])
+         for (const gU of [-FU, FU])
+           for (let FU = 0; FU < oU; FU++) {
+             const nU = -UU + uU + tU * (2 * FU + .5);
+             pU.push([tU, uU, uU, nU, aU, gU]), pU.push([uU, tU, uU, aU, nU, gU]), pU.push([uU, uU, tU, aU, gU, nU])
+           }
+       for (const aU of [-FU, FU])
+         for (const UU of [-FU, FU])
+           for (const tU of [-FU, FU]) pU.push([uU, uU, uU, aU, UU, tU]);
+       return pU
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7034-L7039` → after: `L4823-L4824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4823-L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4823-L4824) · [Before (L7034-L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7034-L7039)

```diff
-     function LM(UU) {
-       const oU = UU => {
-         const oU = tM.e.indexOf(UU);
-         return -1 === oU ? tM.e.length : oU
-       };
-       return [...UU].sort(((UU, yU) => oU(UU) - oU(yU)))
+     function dU() {
+       return "visible" === document.visibilityState && "inGame" === tU.d.get("gameState") && (0, gU.C)()
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7042-L7068` → after: `L4827-L4842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4827-L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4827-L4842) · [Before (L7042-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7042-L7068)

```diff
-     function IM(UU) {
-       var oU;
-       let {
-         currency: yU,
-         info: RU,
-         fx: DU,
-         onFxEnd: kU
-       } = UU;
-       const MU = (0, qU.useRef)(null),
-         ZU = (0, qU.useRef)(null);
-       (0, vM.h)(yU, ZU);
-       const nU = (0, vM.i)(yU, RU.amount),
-         TU = null === (oU = DU.findLast((UU => null === UU.amount))) || void 0 === oU ? void 0 : oU.id;
-       return (0, qU.useEffect)((() => {
-         var UU;
-         void 0 !== TU && (null === (UU = MU.current) || void 0 === UU || UU.animate([{
- ... (11 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       (0, pU.s)() || function(UU, uU, FU) {
+         let tU = 0;
+         const aU = setInterval((() => {
+           uU() && (tU += NU, tU >= UU && (clearInterval(aU), FU()))
+         }), NU)
+       }(nU, dU, (() => {
+         uU().then((() => {
+           UU(`saved for the player after ${nU/1e3} s of play`), (0, pU.E)(), aU.h.ao("chat", {
+             content: [{
+               str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
+               style: {
+                 color: "#ffd84a"
+               }
+             }]
+           })
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7070-L7089` → after: `L4844-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4844-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4844-L4849) · [Before (L7070-L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7070-L7089)

```diff
-       }), [TU]), (0, hU.jsxs)("span", {
-         ref: MU,
-         className: VU()("BedwarsShopChip", {
-           BedwarsShopChipEmpty: 0 === nU
-         }),
-         title: yU,
-         children: [(0, hU.jsx)(CM, {
-           currency: RU,
-           className: "BedwarsShopChipIcon",
-           iconRef: ZU
-         }), (0, hU.jsx)("b", {
-           children: (0, zM.c)(nU, 4)
-         }), DU.map((UU => (0, hU.jsx)("i", {
-           className: null === UU.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
-           onAnimationEnd: () => {
-             kU(UU.id)
- ... (4 more removed lines; see GitHub link above)
+       }))
+     }
+   },
+   36568: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(uU * UU.length))]
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7093-L7161` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4853) · [Before (L7093-L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7093-L7161)

```diff
-       let {
-         entry: oU,
-         actions: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)(), {
-         stat: RU,
-         itemKey: DU,
-         prices: ZU,
-         owned: nU,
-         item: TU,
-         state: PU,
-         currency: pU
-       } = oU;
-       return (0, hU.jsxs)("div", {
- ... (53 more removed lines; see GitHub link above)
+       return UU.toFixed(1)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7163-L7177` → after: `L4855-L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4855-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4855-L4872) · [Before (L7163-L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7163-L7177)

```diff
-     const jM = {
-         quickBuy: "thumbs-up",
-         blocks: "cubes",
-         combat: "sword",
-         utility: "gear",
-         upgrades: "arrow-up",
-         lucky: "clover",
-         luckyUpgrades: "angles-up"
-       },
-       SM = new Map([
-         [GM.e, "shield-halved"],
-         [GM.i, "gavel"],
-         [GM.l, "hammer"]
-       ]),
-       dM = ["upgrades", "luckyUpgrades"];
+     FU.d(uU, {
+       d: () => aU,
+       h: () => tU
+     })
+   },
+   41275: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => dU,
+       i: () => AU,
+       m: () => vU,
+       n: () => CU,
+       r: () => qU
+     });
+     var tU = FU(6263),
+       aU = FU(36568),
+       gU = FU(4437);
+ ... (2 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7180-L7440` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4875) · [Before (L7180-L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7180-L7440)

```diff
-       var oU, yU, RU;
-       const {
-         shopInfo: DU,
-         selectedCategoryKey: nU,
-         selectCategory: PU,
-         canAfford: pU,
-         currencyAmounts: mU,
-         awaitingPurchase: CU,
-         message: wU,
-         renderCategoryRows: KU,
-         manageLobby: FU
-       } = UU, {
-         t: eU
-       } = (0, MU.J)(), {
-         isTouchScreen: lU
-       } = (0, YU.q)(["isTouchScreen"]), sU = !0 === (null === (oU = (0, AM.g)()) || void 0 === oU ? void 0 : oU.goldDot), rU = (0, qU.useContext)(YM), aU = (0, fy.k)(TU.d) ? QM.b : QM.d, OU = (0, QM.r)(DU, aU), JU = OU > aU.maxRows, GU = (0, qU.useRef)(null), QU = (0, qU.useRef)( … [truncated]
- ... (245 more removed lines; see GitHub link above)
+       return [...UU].sort(((UU, uU) => UU - uU))
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7443-L7475` → after: `L4879-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4879-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4879-L4880) · [Before (L7443-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7443-L7475)

```diff
-     function XM(UU) {
-       let {
-         currency: oU,
-         info: yU,
-         smaller: RU,
-         show: DU
-       } = UU;
-       const kU = (0, qU.useRef)(null);
-       (0, vM.h)(oU, kU, DU);
-       const MU = (0, vM.i)(oU, yU.amount);
-       return (0, hU.jsxs)("div", {
-         className: VU()("ShopCurrencyDiv", {
-           SmallText: RU
-         }),
-         children: [(0, hU.jsxs)("div", {
-           className: "ShopCurrencyDetails",
- ... (17 more removed lines; see GitHub link above)
+     function AU(UU, uU, FU) {
+       return `${UU},${uU},${FU}`
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7478-L7479` → after: `L4883-L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4883-L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4883-L4884) · [Before (L7478-L7479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7478-L7479)

```diff
-       constructor(UU) {
-         this.info = UU
+       constructor() {
+         this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrip … [truncated]
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7481-L7495` → after: `L4886-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4886-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4886-L4908) · [Before (L7481-L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7481-L7495)

```diff
-       static fromShopInfo(UU) {
-         const oU = {};
-         for (const yU in UU) {
-           const qU = !0 === UU[yU].redDot && !0 !== UU[yU].forceRemoveRedDot;
-           oU[yU] = {
-             redDot: qU,
-             items: {}
-           };
-           for (const RU in UU[yU].items) {
-             const qU = UU[yU].items[RU],
-               DU = !0 === qU.redDot && !0 !== qU.forceRemoveRedDot;
-             oU[yU].items[RU] = {
-               redDot: DU
-             }
-           }
+       edit(UU, uU) {
+         var FU;
+         const tU = null !== (FU = this.pending.get(UU)) && void 0 !== FU ? FU : [];
+         tU.push({
+           editAt: uU,
+           meshJobId: 0
+         }), this.pending.set(UU, tU)
+       }
+       frame(UU) {
+         this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, UU - this.lastFrameAt)), this.lastFrameAt = UU, this.frames++, UU - this.windowStart >= 1e3 && this.summarise(UU)
+       }
+       sent(UU, uU, FU, tU, aU, gU, pU) {
+         this.jobs.set(uU, {
+           sentAt: pU,
+           receivedAt: 0,
+           ahead: FU,
+ ... (7 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7499-L7502` → after: `L4911-L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4911-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4911-L4984) · [Before (L7499-L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7499-L7502)

```diff
-       anyCategoryHasRedDots() {
-         for (const UU in this.info)
-           if (this.categoryHasRedDot(UU)) return !0;
-         return !1
+       received(UU, uU, FU) {
+         const tU = this.jobs.get(UU);
+         void 0 !== tU && (this.roundTrips.push(FU - tU.sentAt), tU.receivedAt = FU, tU.jobMs = uU)
+       }
+       failed(UU) {
+         this.jobs.delete(UU)
+       }
+       reassign(UU, uU, FU) {
+         this.jobs.delete(uU);
+         for (const aU of null !== (tU = this.pending.get(UU)) && void 0 !== tU ? tU : []) {
+           var tU;
+           aU.meshJobId === uU && (aU.meshJobId = FU)
+         }
+       }
+       applied(UU, uU, FU) {
+         const tU = this.jobs.get(uU);
+ ... (58 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7504-L7505` → after: `L4986-L4988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4986-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4986-L4988) · [Before (L7504-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7504-L7505)

```diff
-       doesCategoryExist(UU) {
-         return !(0, Ey.P)(this.info[UU])
+       dump() {
+         const UU = this.edits.map((UU => nU.map((uU => Math.round(10 * UU[uU]) / 10)).join(",")));
+         return [this.stats(), nU.join(","), ...UU].join("\n")
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7507-L7508` → after: `L4990-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4990-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4990-L4993) · [Before (L7507-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7507-L7508)

```diff
-       categoryHasRedDot(UU) {
-         return !0 === this.info[UU].redDot
+     }
+     class WU {
+       constructor(UU, uU) {
+         this.log = UU, this.XW = uU
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7510-L7511` → after: `L4995-L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4995-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4995-L4997) · [Before (L7510-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7510-L7511)

```diff
-       updateCategoryRedDot(UU, oU) {
-         this.info[UU].redDot = oU
+       edit(UU, uU, FU) {
+         const [tU, aU, gU] = this.XW.fo.RgU(UU, uU, FU), pU = this.XW.fo.ML.XL(tU, aU, gU);
+         pU && pU.kL && this.log.edit(AU(tU, aU, gU), performance.now())
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7513-L7514` → after: `L4999-L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4999-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L4999-L5000) · [Before (L7513-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7513-L7514)

```diff
-       doesItemExist(UU, oU) {
-         return this.doesCategoryExist(UU) && !(0, Ey.P)(this.info[UU].items[oU])
+       sent(UU, uU, FU, tU, aU) {
+         this.log.sent(AU(UU.i, UU.j, UU.k), uU, FU, tU, aU, dU, performance.now())
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7516-L7517` → after: `L5002-L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5002-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5002-L5003) · [Before (L7516-L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7516-L7517)

```diff
-       itemHasRedDot(UU, oU) {
-         return !0 === this.info[UU].items[oU].redDot
+       received(UU) {
+         this.log.received(UU.meshJobId, UU.jobMs, performance.now())
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7519-L7520` → after: `L5005-L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5005-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5005-L5006) · [Before (L7519-L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7519-L7520)

```diff
-       updateItemRedDot(UU, oU, yU) {
-         this.info[UU].items[oU].redDot = yU
+       failed(UU) {
+         this.log.failed(UU)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7522-L7523` → after: `L5008-L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5008-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5008-L5009) · [Before (L7522-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7522-L7523)

```diff
-       shallowCopy() {
-         return new EM(this.info)
+       applied(UU, uU) {
+         this.log.applied(AU(UU.i, UU.j, UU.k), uU, performance.now())
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7527-L7528` → after: `L5017-L5020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5017-L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5017-L5020) · [Before (L7527-L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7527-L7528)

```diff
-     function WM(UU, oU) {
-       return `${UU}\x1f${oU}`
+     function bU() {
+       return new Promise((UU => {
+         null !== KU && KU.reported >= pU ? UU() : xU = UU
+       }))
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7531-L7543` → after: `L5023-L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5023-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5023-L5029) · [Before (L7531-L7543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7531-L7543)

```diff
-     function cM(UU, oU, yU) {
-       const qU = EM.fromShopInfo(UU);
-       for (const kU in UU) {
-         var RU;
-         if (yU.doesCategoryExist(kU)) {
-           (null === (RU = oU[kU]) || void 0 === RU ? void 0 : RU.redDot) === UU[kU].redDot && qU.updateCategoryRedDot(kU, yU.categoryHasRedDot(kU));
-           for (const RU in UU[kU].items) {
-             var DU, VU;
-             yU.doesItemExist(kU, RU) && ((null === (DU = oU[kU]) || void 0 === DU || null === (VU = DU.items[RU]) || void 0 === VU ? void 0 : VU.redDot) === UU[kU].items[RU].redDot && qU.updateItemRedDot(kU, RU, yU.itemHasRedDot(kU, RU)))
-           }
-         }
-       }
-       return qU
+     function qU() {
+       const UU = new oU;
+       return KU = UU, (0, gU.k)("remesh", (() => UU.dump())), (0, gU.c)("remeshStats", (() => {
+         console.log(UU.stats())
+       })), LU || (LU = !0, (0, tU.b)((UU => {
+         (0, gU.l)("remesh", UU)
+       }), bU)), UU
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7546-L7552` → after: `L5032-L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5032-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5032-L5036) · [Before (L7546-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7546-L7552)

```diff
-     function iM(UU, oU, yU, qU, RU) {
-       if (null !== oU && !qU) return oU;
-       if (null === yU || !UU[yU] || RU && !qU) {
-         const oU = (0, QM.m)(UU);
-         return oU.length > 0 ? oU[0] : null
-       }
-       return yU
+     function CU(UU) {
+       const uU = qU();
+       eU = new WU(uU, UU), UU.dJ.meshProbe = eU, UU.on("beforeRender", (() => {
+         uU.frame(performance.now())
+       }))
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7556-L7583` → after: `L5040-L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5040-L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5040-L5182) · [Before (L7556-L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7556-L7583)

```diff
-       if ((0, Ey.P)(UU) || 0 === Object.keys(UU).length) return {
-         shopInfo: {},
-         redDotInfo: EM.fromShopInfo({}),
-         selectedCategoryKey: null
-       };
-       const {
-         shopInfo: qU,
-         autoSelectCategory: RU
-       } = function(UU) {
-         const oU = bU.siteUsedData[bU.siteUsed].adConfig.showRewardedAds,
-           yU = {};
-         let qU = null;
-         for (const RU in UU) {
-           const DU = UU[RU],
-             VU = {};
-           let kU = !1;
- ... (12 more removed lines; see GitHub link above)
+       var tU;
+       null === (tU = eU) || void 0 === tU || tU.edit(UU, uU, FU)
+     }
+   },
+   41533: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => AU
+     });
+     var tU = FU(41540),
+       aU = FU(41351),
+       gU = FU(2823),
+       pU = FU(2944),
+       nU = FU(39648),
+       NU = FU(2841),
+       dU = FU(41530);
+     let AU;
+ ... (127 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7585-L7589` → after: `L5184-L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5184-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5184-L5187) · [Before (L7585-L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7585-L7589)

```diff
-       }(UU);
-       return {
-         shopInfo: qU,
-         redDotInfo: cM(qU, oU.shopInfo, oU.redDotInfo),
-         selectedCategoryKey: iM(qU, RU, oU.selectedCategoryKey, yU, (0, QM.q)(qU) && !(0, QM.q)(oU.shopInfo))
+       }
+       if (!(0, tU.Q)(uU.ya)) {
+         const FU = UU.isEmitting();
+         uU.ya && !FU ? UU.start() : !uU.ya && FU && UU.stop()
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7593-L7627` → after: `L5191-L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5191-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5191-L5237) · [Before (L7593-L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7593-L7627)

```diff
-     function UZ(UU, oU, yU, qU, RU) {
-       const DU = {},
-         VU = (UU, oU, VU, kU) => {
-           var MU, ZU;
-           const nU = WM(UU, oU),
-             TU = null !== (MU = yU[nU]) && void 0 !== MU ? MU : yU[oU];
-           if (null !== (ZU = kU.userInput) && void 0 !== ZU && ZU.type) switch (kU.userInput.type) {
-             case "dropdown": {
-               var hU;
-               const UU = !TU || !kU.userInput.dropdownOptions.some((UU => (0, aV.g)(UU) === TU)),
-                 oU = kU.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === VU || void 0 === VU || null === (hU = VU.userInput) || void 0 === hU ? void 0 : hU.type) || JSON.stringify(VU.userInput.dropdownOptions) !== JSON.stringify(kU.userInput.dropdownOpti … [truncated]
-                 yU = kU.userInput,
-                 qU = !(0, Ey.P)(yU.initialValue) && yU.dropdownOptions.some((UU => (0, aV.g)(UU) === yU.initialValue));
-               var PU;
-               if (UU || oU)
-                 if (qU) DU[nU] = null !== (PU = kU.userInput.initialValue) && void 0 !== PU ? PU : null;
- ... (19 more removed lines; see GitHub link above)
+     function oU(UU, uU) {
+       const FU = UU.aK;
+       uU.worldOffset.x = -FU[0], uU.worldOffset.y = -FU[1], uU.worldOffset.z = -FU[2]
+     }
+ 
+     function WU(UU, uU) {
+       const FU = UU.maxEmitBox.x - UU.minEmitBox.x;
+       UU.minEmitBox.x = uU[0], UU.minEmitBox.y = uU[1], UU.minEmitBox.z = uU[2], UU.maxEmitBox.x = uU[0] + FU, UU.maxEmitBox.y = uU[1] + FU, UU.maxEmitBox.z = uU[2] + FU
+     }
+ 
+     function KU(UU, uU, FU) {
+       UU.minEmitBox.x = uU[0], UU.minEmitBox.y = uU[1], UU.minEmitBox.z = uU[2], UU.maxEmitBox.x = FU[0], UU.maxEmitBox.y = FU[1], UU.maxEmitBox.z = FU[2]
+     }
+   },
+   41379: (UU, uU, FU) => {
+     FU.d(uU, {
+ ... (31 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7629-L7634` → after: `L5239-L5297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5239-L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5239-L5297) · [Before (L7629-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7629-L7634)

```diff
-         };
-       for (const MU in UU)
-         for (const yU in UU[MU].items) {
-           var kU;
-           const qU = UU[MU].items[yU];
-           VU(MU, yU, null === (kU = oU[MU]) || void 0 === kU ? void 0 : kU.items[yU], qU)
+           of this.CU.values()) UU(uU[0], uU[1], uU[2])
+       }
+       addUnconfirmed(UU, uU, FU) {
+         this.add(UU, uU, FU, FU, !1)
+       }
+       removeIfUnconfirmed(UU, uU, FU) {
+         var tU;
+         0 !== this.CU.size && !1 === (null === (tU = this.CU.get(oU(UU, uU, FU))) || void 0 === tU ? void 0 : tU.confirmed) && this.remove(UU, uU, FU)
+       }
+       applyServerUpdate(UU) {
+         let {
+           CU: uU,
+           oU: FU
+         } = UU;
+         for (const tU of FU) this.remove(tU[0], tU[1], tU[2]);
+         for (const {
+ ... (43 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7636-L7678` → after: `L5299-L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5299-L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5299-L5316) · [Before (L7636-L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7636-L7678)

```diff
-       return DU
-     }
-     const oZ = (0, qU.memo)((function(UU) {
-       let {
-         show: oU
-       } = UU;
-       const yU = (0, py.g)("players", DZ),
-         RU = (0, py.g)("players", VZ),
-         DU = (0, gV.d)(),
-         [kU, MU] = (0, qU.useState)({
-           shopInfo: {},
-           userInputsPerItem: {},
-           redDotInfo: EM.fromShopInfo({}),
-           currencyAmounts: {},
-           selectedCategoryKey: null,
-           onBoughtInfo: null,
- ... (27 more removed lines; see GitHub link above)
+         if (pU().Zp(NU.Gy.mC(NU.pY), UU) > 64) return;
+         const eU = AU.k.itemsClient[uU].getGrowingMesh(),
+           bU = {
+             position: eU.position.clone(),
+             rotation: eU.rotation.clone(),
+             Qo: eU.Qo.clone()
+           };
+         (0, dU.e)(bU, uU);
+         const qU = [.5 + bU.position.x, .5 + bU.position.y, .5 + bU.position.z];
+         eU.rotation.set(bU.rotation.x, bU.rotation.y, bU.rotation.z), (0, nU.q)(eU, 0, 0, 0);
+         const CU = NU.Gy.add([UU[0], UU[1], UU[2]], 1, 1);
+         NU.Gy.cV(CU, NU.Gy.names.mesh, {
+           mesh: eU,
+           offset: qU
+         });
+         const vU = NU.Co.Y5(uU),
+ ... (2 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7680-L7705` → after: `L5318-L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5318-L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5318-L5413) · [Before (L7680-L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7680-L7705)

```diff
-           awaitingPurchase: !1
-         } : UU)))
-       }), [oU]), (0, qU.useEffect)((() => () => {
-         sU.gameBridge.send("setShopOpen", !1), clearTimeout(CU.current)
-       }), []), (0, qU.useEffect)((() => {
-         var UU;
-         KU.current = kU, (0, AM.c)((null !== (UU = eU.current) && void 0 !== UU ? UU : kU).shopInfo, kU.currencyAmounts)
-       }), [kU]), (0, qU.useEffect)((() => {
-         if (null === aU) return;
-         return (0, vV.d)("pointerdown", (UU => {
-           const oU = UU.target;
-           null !== oU && void 0 !== oU && oU.closest(".ShopItem") || OU(null)
-         }))
-       }), [aU]);
-       const bU = UU => {
-           MU((oU => ({
- ... (10 more removed lines; see GitHub link above)
+           centreOffsetY: qU[1],
+           halfHeight: iU
+         }), this.CU.set(xU, {
+           pos: [UU[0], UU[1], UU[2]],
+           iA: uU,
+           eId: CU,
+           landsAtMs: KU.endsAtMs,
+           confirmed: gU,
+           disposeAt: null
+         })
+       }
+       removeAll() {
+         for (const UU of [...this.CU.values()]) this.remove(UU.pos[0], UU.pos[1], UU.pos[2])
+       }
+     }
+   },
+ ... (80 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7707-L7722` → after: `L5415-L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5415-L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5415-L5439) · [Before (L7707-L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7707-L7722)

```diff
-           }), IV.d);
-           TU.current = UU, bU({
-             onBoughtInfo: {
-               text: UU,
-               timeout: yU,
-               categoryKey: PU.current
-             }
-           })
-         },
-         NU = UU => {
-           const oU = fM(UU, kU, !0);
-           return (0 === Object.keys(oU.shopInfo).length || lU.current && !(0, QM.q)(oU.shopInfo)) && YU.e.set({
-             openEverythingMenuName: null
-           }), {
-             ...oU,
-             userInputsPerItem: UZ(oU.shopInfo, kU.shopInfo, kU.userInputsPerItem, yU, RU)
+           };
+         for (let UU = -1; UU <= 1; UU++)
+           for (let uU = -1; uU <= 1; uU++) xU([nU[0] + UU, nU[1], nU[2] + uU]);
+         for (let UU = 1; UU < 8; UU++) {
+           for (let uU = -1; uU <= 1; uU++) xU([nU[0] - 1, nU[1] + UU, nU[2] + uU]), xU([nU[0] + 1, nU[1] + UU, nU[2] + uU]), xU([nU[0] + uU, nU[1] + UU, nU[2] - 1]), xU([nU[0] + uU, nU[1] + UU, nU[2] + 1]);
+           xU([nU[0], nU[1] + UU, nU[2]], KU)
+         }
+         for (let UU = -3; UU <= 3; UU++)
+           for (let uU = -3; uU <= 3; uU++) 0 !== UU || 0 !== uU ? xU([nU[0] + UU, nU[1] + 8, nU[2] + uU]) : xU([nU[0] + UU, nU[1] + 8, nU[2] + uU], KU);
+         for (let UU = 8; UU < 10; UU++)
+           for (let uU = -3; uU <= 3; uU++) uU % 2 && (xU([nU[0] + uU, nU[1] + UU, nU[2] - 3]), xU([nU[0] + uU, nU[1] + UU, nU[2] + 3]), xU([nU[0] - 3, nU[1] + UU, nU[2] + uU]), xU([nU[0] + 3, nU[1] + UU, nU[2] + uU]));
+         return aU
+       },
+       cU = {
+         "Floor Creator": {
+           block: "Block of Gold",
+ ... (9 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7725-L7727` → after: `L5442-L5444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5442-L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5442-L5444) · [Before (L7725-L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7725-L7727)

```diff
-         zU = () => {
-           var UU;
-           return null !== (UU = eU.current) && void 0 !== UU ? UU : kU
+         "Ice Bridge": {
+           block: "Melting Ice",
+           makeGetPositions: EU
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7729-L7734` → after: `L5446-L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5446-L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5446-L5448) · [Before (L7729-L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7729-L7734)

```diff
-         vU = UU => {
-           const oU = zU(),
-             yU = fM(UU, oU, !1);
-           eU.current = yU, (0, AM.c)(yU.shopInfo, KU.current.currencyAmounts);
-           const qU = yU.redDotInfo.anyCategoryHasRedDots();
-           qU !== oU.redDotInfo.anyCategoryHasRedDots() && Wy.m.MT("showShopIconRedDot", qU, !0)
+         "Maple Planks Bridge": {
+           block: "Maple Wood Planks",
+           makeGetPositions: EU
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7736-L7745` → after: `L5450-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5450-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5450-L5452) · [Before (L7736-L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7736-L7745)

```diff
-         tU = () => {
-           const UU = eU.current;
-           null !== UU && (eU.current = null, MU((oU => {
-             const qU = UZ(UU.shopInfo, oU.shopInfo, oU.userInputsPerItem, yU, RU);
-             return {
-               ...oU,
-               ...UU,
-               userInputsPerItem: qU
-             }
-           })))
+         "Messy Stone Bridge": {
+           block: "Messy Stone",
+           makeGetPositions: EU
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7747-L7754` → after: `L5454-L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5454-L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5454-L5574) · [Before (L7747-L7754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7747-L7754)

```diff
-         gU = (UU, oU, yU) => {
-           const qU = kU.selectedCategoryKey,
-             RU = WM(qU, UU),
-             DU = null !== yU && void 0 !== yU ? yU : kU.userInputsPerItem[RU],
-             VU = {
-               categoryKey: qU,
-               itemKey: UU,
-               userInput: DU
+         ...NU.Rc.reduce(((UU, uU) => (UU[`${uU} Popup Tower`] = {
+           block: `${uU} Wool`,
+           makeGetPositions: yU
+         }, UU)), {})
+       },
+       zU = Object.fromEntries(Object.entries(cU).map((UU => {
+         let [uU, {
+           block: FU,
+           makeGetPositions: tU
+         }] = UU;
+         return [uU, {
+           block: FU,
+           getPositions: tU(FU)
+         }]
+       }))),
+       JU = ["Updraft", "Snowdash", ...Object.keys(zU)];
+ ... (105 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7756-L7791` → after: `L5576-L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5576-L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5576-L5583) · [Before (L7756-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7756-L7791)

```diff
-           if (PU.current = qU, oU.isRewardedAd) {
-             if (Date.now() - mU.current < 5e3) return;
-             (0, Wo.$)((() => {
-               var yU, qU, DU;
-               console.log("bought rewarded ad");
-               const kU = eU.current,
-                 MU = (null !== kU && void 0 !== kU ? kU : KU.current).shopInfo,
-                 ZU = VU.categoryKey ? null === (yU = MU[VU.categoryKey]) || void 0 === yU ? void 0 : yU.items[UU] : null;
-               if (!ZU || !ZU.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
-               if (!((null === (qU = oU.userInput) || void 0 === qU ? void 0 : qU.type) === (null === ZU || void 0 === ZU || null === (DU = ZU.userInput) || void 0 === DU ? void 0 : DU.type))) return void console.warn("Shop item input type changed, early out");
-               const {
-                 shopInfo: nU,
-                 userInputsPerItem: TU
-               } = KU.current, hU = BU.current;
-               VU.userInput = (null === kU ? TU : UZ(kU.shopInfo, nU, TU, hU.playerIds, hU.localPlayerId))[RU], sU.gameBridge.send("buyShopItem", VU), oU.onBoughtMessage && xU(oU.onBoughtMessage)
-             })), mU.current = Date.now()
- ... (20 more removed lines; see GitHub link above)
+             (0, eU.e)().gb(...UU, FU);
+             const uU = this.bloxd.client.inventoryPrediction.predict(this.XW.xG.creative ? null : SU.e.replace(this.selectedSlot, this.Fy.name, "Bucket", {}));
+             return (0, CU.sendColyMessage)(vU.Ki, {
+               Wd: UU,
+               Np: uU
+             }), iU.d.play((0, sU.f)("bucketEmpty"), 1), {
+               tookAction: !0,
+               preventAttack: !0
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7862-L7863` → after: `L5587-L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5587-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5587-L5588) · [Before (L7862-L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7862-L7863)

```diff
-             ...UU,
-             ...oU
+             tookAction: !1,
+             preventAttack: !1
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7865-L8180` → after: `L5590-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR5590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L5590-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L5590-L6084) · [Before (L7865-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L7865-L8180)

```diff
-         })) : vU(zU().shopInfo))
-       }), [yU, RU]);
-       const jU = kU.selectedCategoryKey,
-         SU = (0, jk.d)(),
-         uU = (UU, oU) => (0, IV.e)(kU.currencyAmounts, UU, oU),
-         XU = (UU, oU) => {
-           var yU, qU, RU;
-           const DU = WM(jU, UU),
-             MU = kU.shopInfo[jU].items[UU],
-             TU = SU ? MU : function(UU) {
-               var oU, yU, qU, RU, DU;
-               const VU = UU.ifHyperRankUnsold;
-               if (!VU) return UU;
-               return {
-                 ...UU,
-                 canBuy: null !== (oU = VU.canBuy) && void 0 !== oU ? oU : UU.canBuy,
- ... (300 more removed lines; see GitHub link above)
+         }, this.XW = (0, eU.i)(), this.bloxd = (0, eU.e)(), this.inven = this.XW.Gy.baU(this.XW.pY), this.selectedSlot = this.inven.getSelectedSlotIndex()
+       }
+       performPrimaryFire() {
+         const UU = [this.checkThrowables];
+         for (const uU of UU) {
+           const UU = uU.call(this);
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
+ ... (479 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8183-L8201` → after: `L6089-L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L6089-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L6089-L6265) · [Before (L8183-L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8183-L8201)

```diff
-     function qZ(UU) {
-       let {
-         item: oU,
-         currInput: yU,
-         updateInput: RU,
-         onSubmit: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, MU.J)(), kU = (0, qU.useRef)(null);
-       if ((0, qU.useEffect)((() => {
-           const UU = kU.current;
-           UU && UU.value !== yU && document.activeElement !== UU && (UU.value = null !== yU && void 0 !== yU ? yU : "")
-         }), [yU]), !oU.userInput) return null;
-       let ZU = oU.userInput;
-       if (lU.featureFlags.sanitizeShopInput && "text" === oU.userInput.type && (ZU = {
- ... (3 more removed lines; see GitHub link above)
+     function au() {}
+ 
+     function gu() {
+       gu = function() {}
+     }
+     "DcMJta9" in au && function(...UU) {
+       UU[tu[0]] = tu[1]
+     }(), (() => {
+       let UU = tu[1];
+       Fu = (...uU) => {
+         if (gu(uU[tu[0]] = tu[2], uU[tu[2]] = uU[tu[1]].getItemId(uU[tu[3]] === tu[4] || void 0 === uU[tu[3]] ? void 0 : uU[tu[3]].name), uU[tu[2]] = uU[tu[2]] << tu[6]), (0, CU.isInitSendColyMessage)(CU.sendColyMessage)) {
+           function FU(...UU) {
+             gu(UU[tu[0]] = tu[1], UU[tu[5]] = function(UU) {
+               var uU, FU, tU, aU, gU, pU, nU = tu[1];
+               for (gu(uU = {}, FU = tu[1], tU = tu[1], aU = tu[1], gU = UU.length), pU = tu[1]; pU < gU; pU++) {
+                 var NU;
+ ... (161 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8203-L8218` → after: `L6267-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L6267-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L6267-L6269) · [Before (L8203-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8203-L8218)

```diff
-         console.assert(void 0 !== yU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(oU)}`);
-         const UU = "text" === ZU.type && ZU.wordCharsOnly;
-         return (0, hU.jsx)("div", {
-           className: "ShopItemUserInput ShopItemUserInputTextWrapper",
-           children: (0, hU.jsx)(OU.d, {
-             className: "ShopItemUserInputText",
-             placeholderText: VU(ZU.placeholderText),
-             defaultValue: yU,
-             domRef: kU,
-             onValueChange: (oU, yU) => {
-               !0 === UU && (oU = (0, fR._)(oU)), kU.current.value = oU, RU(oU)
-             },
-             onEnter: DU,
-             type: ZU.type
-           }, (null !== (nU = ZU.initialValue) && void 0 !== nU ? nU : "") + (null !== (TU = ZU.placeholderText) && void 0 !== TU ? TU : ""))
-         })
+         if (this._playerEId !== this.XW.pY || 0 === this.XW.camera.PUU) return null;
+         const FU = null !== (UU = null === (uU = this.XW.Io.EgU()) || void 0 === uU ? void 0 : uU.eye) && void 0 !== UU ? UU : this.XW.Io.camera.globalPosition.opU();
+         return aU().GL(FU[0], FU[1], FU[2])
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8220-L8233` → after: `L6271-L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L6271-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L6271-L6280) · [Before (L8220-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8220-L8233)

```diff
-       if ("dropdown" === ZU.type) {
-         console.assert(void 0 !== yU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(oU)}`);
-         const UU = ZU.autoSubmit;
-         return (0, hU.jsx)("div", {
-           className: "ShopItemUserInput ShopItemUserInputDropdown",
-           children: (0, hU.jsx)(hy.c, {
-             revealOnOpen: !0,
-             options: ZU.dropdownOptions.map((UU => (0, aV.g)(UU))),
-             value: yU,
-             onChange: oU => {
-               let {
-                 value: yU
-               } = oU;
-               RU(yU), UU && DU(yU)
+       pickWeaponRaycast(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         switch (UU.gunshotOrigin) {
+           case "default":
+             return {
+               ...this.doPickAction(uU, FU, tU), localRayOrigin: UU.localOrigin, globalRayOrigin: UU.globalOrigin
+             };
+           case "head":
+             return {
+               ...this._tryDoPick(UU.localOrigin, uU, FU, !0 === tU.visualiseRaycasts ? bU : null), localRayOrigin: UU.localOrigin, globalRayOrigin: UU.globalOrigin
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8235` → after: `L6282-L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L6282-L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L6282-L6453) · [Before (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8235)

```diff
-           })
+         }
+       }
+       getHeadRay() {
+         if (this._playerEId === this.XW.pY && this.XW.camera.GUU < .01) return this.getDefaultWeaponRay();
+         if (!this.XW.Gy.wdU(this._playerEId)) return null;
+         const UU = this.XW.Gy.daU(this._playerEId),
+           uU = null === UU || void 0 === UU ? void 0 : UU.rY;
+         if (null === uU || void 0 === uU) return null;
+         const FU = this.XW.Io.ZY;
+         if (!FU.has(uU)) return null;
+         const tU = FU.getNamedNodeOrNull(uU, "HeadMesh");
+         if (null === tU) return null;
+         const gU = FU.getNodeWorldMatrix(uU, tU),
+           pU = gU.getTranslation(),
+           nU = WU.tL.TransformNormal(new WU.tL(0, 0, 1), gU);
+         if (0 === nU.lengthSquared()) return null;
+ ... (156 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8238-L8252` → after: `L6456-L34627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L6456-L34627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L6456-L34627) · [Before (L8238-L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8238-L8252)

```diff
-       return "player" === ZU.type ? (0, hU.jsx)(RZ, {
-         userInput: ZU,
-         currInput: yU,
-         updateInput: RU
-       }) : "color" === ZU.type ? (0, hU.jsx)("div", {
-         className: "ShopItemUserInput ShopItemUserInputColor",
-         children: (0, hU.jsx)("input", {
-           type: "color",
-           value: yU,
-           onChange: UU => {
-             RU(UU.target.value)
-           }
-         })
-       }) : null
-     }
+       _getNoaPickResult(UU, uU, FU) {
+         const tU = this.XW.fo;
+         return this.XW.R7(UU, uU, FU, ((UU, uU, FU, aU) => tU.gUU(uU, FU, aU)))
+       }
+       _getVectorsApproxEqual(UU, uU) {
+         const FU = .15;
+         return Math.abs(UU[0] - uU[0]) <= FU && Math.abs(UU[1] - uU[1]) <= FU && Math.abs(UU[2] - uU[2]) <= FU
+       }
+       _visualiseRay(UU, uU, FU, tU) {
+         const aU = new WU.tL(UU[0], UU[1], UU[2]),
+           gU = new WU.tL(uU[0], uU[1], uU[2]);
+         if (0 === gU.lengthSquared()) return;
+         gU.normalize();
+         const pU = aU.add(gU.scale(FU)),
+           nU = (0, LU.l)(this.XW.Io, "gunRaycastTrace_" + qU++, {
+             positions: [...aU.opU(), ...pU.opU()],
+ ... (28156 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8254-L8284` → after: `L34629-L34632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34629-L34632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34629-L34632) · [Before (L8254-L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8254-L8284)

```diff
-     function RZ(UU) {
-       let {
-         userInput: oU,
-         currInput: yU,
-         updateInput: qU
-       } = UU;
-       const RU = (0, py.i)("players"),
-         DU = (0, py.i)("hiddenPlayerNames"),
-         VU = (0, aV.j)(RU.ids, RU.localId, oU);
-       return (0, hU.jsx)("div", {
-         className: "ShopItemUserInput ShopItemUserInputDropdown",
-         children: (0, hU.jsx)(hy.c, {
-           revealOnOpen: !0,
-           options: VU.map((UU => {
-             const {
-               name: oU
- ... (15 more removed lines; see GitHub link above)
+     function oU(UU, uU, FU, tU) {
+       var aU, gU, pU;
+       const nU = AU[UU];
+       return null !== (aU = null === nU || void 0 === nU || null === (gU = nU.isDisabled) || void 0 === gU ? void 0 : gU.call(nU, uU)) && void 0 !== aU && aU || !FU || !tU && null !== (pU = null === nU || void 0 === nU ? void 0 : nU.devOnly) && void 0 !== pU && pU
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8287-L8291` → after: `L34639-L34640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34639-L34640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34639-L34640) · [Before (L8287-L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8287-L8291)

```diff
-     function DZ(UU) {
-       let {
-         ids: oU
-       } = UU;
-       return oU
+     function WU() {
+       return Object.fromEntries(gU.v.map((UU => [(0, pU.ic)(UU), xU(UU, [`Mob ${UU} Spawn Egg`])])))
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8294-L8298` → after: `L34643-L34644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34643-L34644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34643-L34644) · [Before (L8294-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8294-L8298)

```diff
-     function VZ(UU) {
-       let {
-         localId: oU
-       } = UU;
-       return oU
+     function KU() {
+       return Object.fromEntries(gU.v.map((UU => [(0, pU.lc)(UU), xU(UU, [`${UU} Mob Spawner Block`])])))
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8309-L8313` → after: `L34647-L34653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34647-L34653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34647-L34653) · [Before (L8309-L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8309-L8313)

```diff
-     function TZ(UU) {
-       let {
-         show: oU
-       } = UU;
-       return oU ? (0, hU.jsx)(hZ, {}) : null
+     function xU(UU, uU) {
+       const FU = gU.k.includes(UU);
+       return {
+         altNames: uU,
+         showOnlyInSearch: FU,
+         isDisabled: FU ? dU : void 0
+       }
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8316-L8328` → after: `L34741-L34742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34741-L34742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34741-L34742) · [Before (L8316-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8316-L8328)

```diff
-     function hZ() {
-       const UU = (0, gV.d)();
-       return (0, hU.jsxs)(hU.Fragment, {
-         children: [(0, hU.jsx)(MZ, {}), (0, hU.jsxs)(qU.Suspense, {
-           fallback: (0, hU.jsx)("div", {
-             className: "CharacterCustomisationLoading",
-             children: (0, hU.jsx)(JU.b, {})
-           }),
-           children: [UU && (0, hU.jsx)(nZ, {
-             leaderboard: (0, hU.jsx)(ZZ, {})
-           }), !UU && (0, hU.jsx)(ZZ, {})]
-         })]
-       })
+     function NU(UU, uU) {
+       return UU in nU ? nU[UU] : dU(UU, uU)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8341-L8349` → after: `L34745-L34754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34745-L34754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34745-L34754) · [Before (L8341-L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8341-L8349)

```diff
-     function rZ() {
-       try {
-         const UU = Hy.k.getItem(lZ);
-         return Array.isArray(UU) ? UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && UU.name.length > 0)).map((UU => ({
-           name: UU.name,
-           cosmetics: UU.cosmetics && "object" === typeof UU.cosmetics ? UU.cosmetics : null
-         }))) : []
-       } catch {
-         return []
+     function dU(UU, uU) {
+       if (UU in pU) return pU[UU];
+       const FU = UU.indexOf("|");
+       if (-1 !== FU) {
+         var tU;
+         const aU = null !== (tU = null === uU || void 0 === uU ? void 0 : uU.rootName) && void 0 !== tU ? tU : UU.substring(0, FU);
+         if (aU in pU) {
+           const tU = uU ? uU.metaStr ? `|${uU.metaStr}` : "" : UU.substring(FU);
+           return `${pU[aU]}${tU}`
+         }
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8354-L8361` → after: `L34760-L34771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34760-L34771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34760-L34771) · [Before (L8354-L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8354-L8361)

```diff
-       var yU;
-       const [RU, DU] = (0, qU.useState)(""), [VU, kU] = (0, qU.useState)("search"), [MU, ZU] = (0, qU.useState)(null), [nU, TU] = (0, qU.useState)(null), hU = (0, qU.useRef)(null), PU = (0, qU.useRef)(null);
-       (0, qU.useEffect)((() => () => {
-         hU.current && clearTimeout(hU.current)
-       }), []), (0, qU.useEffect)((() => {
-         oU || CU()
-       }), [oU]);
-       const pU = null !== (yU = null === MU || void 0 === MU ? void 0 : MU.name) && void 0 !== yU ? yU : null;
+       if (!uU) return void(UU.amount = null);
+       const FU = UU.amount;
+       null === FU || void 0 === FU ? UU.amount = 1 : Number.isInteger(FU) || (UU.amount = function(UU) {
+         const uU = "number" === typeof UU || "string" === typeof UU || "boolean" === typeof UU ? Number(UU) : NaN;
+         return uU > 0 && uU !== 1 / 0 ? Math.max(1, Math.floor(uU)) : 0
+       }(FU))
+     }
+     var oU = FU(40334),
+       WU = FU(41342),
+       KU = FU(40125),
+       xU = FU(221),
+       LU = FU(41137);
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8363-L8365` → after: `L34773-L34775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34773-L34775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34773-L34775) · [Before (L8363-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8363-L8365)

```diff
-       function mU() {
-         hU.current && (clearTimeout(hU.current), hU.current = null)
-       }
+     function eU(UU) {
+       return UU && JSON.parse(JSON.stringify(UU))
+     }
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8367-L8376` → after: `L34777-L34815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34777-L34815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34777-L34815) · [Before (L8367-L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8367-L8376)

```diff
-       function CU() {
-         mU(), DU(""), kU("search"), ZU(null)
-       }(0, qU.useEffect)((() => {
-         if (null === pU || UU === xU.NULL_USER_CONTEXT) return;
-         const oU = pU.toLowerCase();
-         if (oU === UU.getPlayerName().toLowerCase()) return void TU({
-           name: pU,
-           result: {
-             giftRecipientFound: !1,
-             giftRecipientError: "store:giftRecipientIsYou"
+     function bU(UU, uU) {
+       return (0, WU.e)(oU.o[UU], uU)
+     }
+     class qU {
+       constructor(UU, uU, FU) {
+         this.XW = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.XW = UU, this.state = uU, this.numSlots = FU, this.items = new Array(this.numSlots) … [truncated]
+       }
+       stringify() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length;
+         const FU = [];
+         for (let aU = UU; aU < uU; aU++)
+           if (this.items[aU]) {
+             var tU;
+             const {
+               name: UU,
+ ... (23 more added lines; see GitHub link above)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8378-L8398` → after: `L34817-L34820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34817-L34820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34817-L34820) · [Before (L8378-L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8378-L8398)

```diff
-         });
-         const yU = sZ.get(oU);
-         if (yU) return void TU({
-           name: pU,
-           result: yU
-         });
-         let qU = !1;
-         return async function(UU, oU) {
-           try {
-             const yU = await (0, xU.postJsonWithMetricsCookiesAndJsonResponse)(`${Eo.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
-               giftRecipientName: oU
-             }, {
-               retries: 1
-             }, UU.getMetricsCookies());
-             if ("boolean" !== typeof(null === yU || void 0 === yU ? void 0 : yU.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(yU)}`);
-             return yU
- ... (5 more removed lines; see GitHub link above)
+           UU.name = aU(UU.name, null === (pU = this.XW.bloxd.Co.metadatas[UU.name]) || void 0 === pU ? void 0 : pU.meta);
+           if (AU(UU, void 0 !== this.XW.bloxd.Co.metadatas[UU.name] && this.XW.bloxd.getItemTypeObj(UU.name).stackable), !this.checkItem(UU)) {
+             this.items[nU] = null;
+             continue
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8400-L8404` → after: `L34822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34822) · [Before (L8400-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8400-L8404)

```diff
-         }(UU, pU).catch((UU => (console.error("Gift recipient lookup failed:", UU), {
-           giftRecipientFound: !1,
-           giftRecipientError: "store:giftRecipientLookupFailed"
-         }))).then((UU => {
-           !0 !== UU.giftRecipientFound && "store:giftRecipientLookupFailed" === UU.giftRecipientError || sZ.set(oU, UU), qU || TU({
+           const {
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8406-L8409` → after: `L34824-L34831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34824-L34831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34824-L34831) · [Before (L8406-L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8406-L8409)

```diff
-             result: UU
-           })
-         })), () => {
-           qU = !0
+             amount: FU
+           } = UU, gU = bU(uU, UU.attributes);
+           gU.customAttributes || (gU.customAttributes = {}), this.items[nU] = {
+             name: uU,
+             amount: FU,
+             attributes: gU,
+             typeObj: this.XW.bloxd.getItemTypeObj(uU)
+           }
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8411-L8415` → after: `L34833-L34841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34833-L34841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34833-L34841) · [Before (L8411-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8411-L8415)

```diff
-       }), [pU, UU]);
-       const wU = (0, qU.useMemo)((() => {
-         const UU = RU.trim();
-         if (!UU) return {
-           status: "none"
+         this.update(!0, uU)
+       }
+       cloneZeroAlloc() {
+         const {
+           inventory: UU,
+           items: uU
+         } = this.temporaryClone ??= {
+           inventory: new qU(this.XW, vU(this.state.GV, null), 0),
+           items: []
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8417-L8419` → after: `L34843-L34861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34843-L34861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34843-L34861) · [Before (L8417-L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8417-L8419)

```diff
-         if (!MU || MU.name !== UU || (null === nU || void 0 === nU ? void 0 : nU.name) !== MU.name) return {
-           status: "pending",
-           name: UU
+         UU.XW = this.XW, UU.state.GV = this.state.GV, UU.numSlots = this.numSlots, UU._selectedSlotI = this._selectedSlotI, UU.items.length = this.items.length, uU.length > this.items.length && (uU.length = this.items.length);
+         for (let FU = 0; FU < this.items.length; FU++)
+           if (uU.length <= FU && uU.push({
+               name: void 0,
+               amount: void 0,
+               attributes: void 0,
+               typeObj: void 0
+             }), null === this.items[FU]) UU.items[FU] = null;
+           else {
+             const tU = uU[FU];
+             tU.name = this.items[FU].name, tU.amount = this.items[FU].amount, tU.attributes = void 0, tU.typeObj = this.items[FU].typeObj, UU.items[FU] = tU
+           } return UU
+       }
+       pickUpItem(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.c.length;
+         const FU = {
+ ... (3 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8421-L8477` → after: `L34863-L34883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34863-L34883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34863-L34883) · [Before (L8421-L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8421-L8477)

```diff
-         const oU = nU.result;
-         return !1 === oU.giftRecipientFound ? {
-           status: "error",
-           name: MU.name,
-           error: oU.giftRecipientError
-         } : {
-           status: "found",
-           name: oU.giftRecipientName,
-           ownedPacks: oU.giftRecipientOwnedPacks,
-           hasSuperRank: oU.giftRecipientHasSuperRank,
-           isSubscriber: oU.giftRecipientIsSubscriber
-         }
-       }), [RU, MU, nU]);
-       (0, qU.useEffect)((() => {
-         "found" === wU.status && "typed" === (null === MU || void 0 === MU ? void 0 : MU.source) && PU.current !== wU.name && (PU.current = wU.name, (0, Io.reportAnalyticsClick)({
-           id: "store.gift_recipient",
- ... (41 more removed lines; see GitHub link above)
+         if (UU.typeObj.stackable) {
+           if (UU.typeObj.stackable && (0 === UU.amount || null === UU.amount)) return console.error(new Error(`Stackable object ${UU.name} is being picked up with amount ${UU.amount}. Nothing will be added to inventory.`).stack), FU;
+           if (UU.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${UU.name} ${UU.amount}`).stack), FU
+         } else UU.amount = null;
+         UU.attributes = bU(UU.name, UU.attributes);
+         let aU = UU.amount,
+           gU = null,
+           pU = 0;
+         if (null !== UU.amount)
+           for (let tU = 0; tU < this.items.length; tU++) {
+             const uU = this.items[tU];
+             if (uU && (0, KU.e)(uU, UU)) {
+               if (uU.amount <= 0 || null === uU.amount) return console.error(new Error(`Found item with different amount type to current item ${UU.name} ${uU.name} ${UU.amount} ${uU.amount}`).stack), FU;
+               if (uU.amount + aU <= xU.e.maxItemStackSize) return uU.amount += aU, this.update(!0), {
+                 amountPickedUp: UU.amount,
+                 slotIdx: tU,
+ ... (5 more added lines; see GitHub link above)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8480-L8481` → after: `L34886-L34911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34886-L34911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34886-L34911) · [Before (L8480-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8480-L8481)

```diff
-           }))
-         }
+           }
+         do {
+           const FU = this.getFreeInventoryPosition(uU);
+           if (null === FU) break;
+           const tU = null === aU ? null : Math.min(aU, xU.e.maxItemStackSize);
+           if (this.items[FU] = {
+               name: UU.name,
+               amount: tU,
+               typeObj: UU.typeObj,
+               attributes: eU(UU.attributes)
+             }, this.update(!0), null === gU && (gU = FU, pU = null === tU ? 1 : tU), null === aU) return {
+             amountPickedUp: 1,
+             slotIdx: FU,
+             amountAddedToSlot: 1
+           };
+           aU -= Math.min(aU, xU.e.maxItemStackSize)
+ ... (10 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8483-L8515` → after: `L34913-L34930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34913-L34930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34913-L34930) · [Before (L8483-L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8483-L8515)

```diff
-     }
-     var OZ = yU(3467),
-       JZ = yU(6082),
-       GZ = yU(276),
-       YZ = yU(4306);
-     const QZ = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
-     var AZ = yU(3396),
-       HZ = yU(718),
-       bZ = yU(3673),
-       xZ = yU(4087);
- 
-     function NZ(UU) {
-       let {
-         cosmetics: oU
-       } = UU;
-       return (0, hU.jsx)("span", {
- ... (17 more removed lines; see GitHub link above)
+       removeItem(UU, uU) {
+         return null !== this.items[UU] && (null === this.items[UU].amount ? this.items[UU] = null : (this.items[UU].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[UU].name} ${this.items[UU].amount}`)), this.items[UU].amount  … [truncated]
+       }
+       removeItemName(UU, uU) {
+         const FU = uU;
+         for (let tU = 0; tU < this.items.length; tU++) {
+           const aU = this.items[tU];
+           if ((null === aU || void 0 === aU ? void 0 : aU.name) === UU) {
+             if (null === aU.amount) {
+               if (this.items[tU] = null, --uU > 0) continue;
+               return this.update(!0), FU
+             }
+             if (aU.amount <= 0) this.items[tU] = null;
+             else {
+               if (aU.amount >= uU) return aU.amount -= uU, 0 === aU.amount && (this.items[tU] = null), this.update(!0), FU;
+               uU -= aU.amount, this.items[tU] = null
+ ... (2 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8517-L8571` → after: `L34932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34932) · [Before (L8517-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8517-L8571)

```diff
-       };
-       return oU ? {
-         ...RU,
-         cosmetics: oU
-       } : RU
-     }
- 
-     function vZ(UU) {
-       let {
-         pending: oU
-       } = UU;
-       return (0, hU.jsx)("span", {
-         className: "StoreRecipientLoader",
-         children: oU && (0, hU.jsx)(JU.b, {})
-       })
-     }
- ... (39 more removed lines; see GitHub link above)
+         return this.update(!0), FU - uU
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8573-L8757` → after: `L34934-L34950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34934-L34950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34934-L34950) · [Before (L8573-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8573-L8757)

```diff
- 
-       function xU(UU) {
-         var oU, yU;
-         if (TU) return;
-         if (" " === UU.key || "Enter" === UU.key) return UU.preventDefault(), void UU.currentTarget.click();
-         const qU = Array.from(null !== (oU = null === (yU = CU.current) || void 0 === yU ? void 0 : yU.querySelectorAll("[role=radio]")) && void 0 !== oU ? oU : []),
-           RU = qU.indexOf(UU.currentTarget);
-         let DU;
-         "ArrowRight" === UU.key || "ArrowDown" === UU.key ? DU = qU[(RU + 1) % qU.length] : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? DU = qU[(RU - 1 + qU.length) % qU.length] : "Home" === UU.key ? DU = qU[0] : "End" === UU.key && (DU = qU[qU.length - 1]), DU && (UU.preven … [truncated]
-       }(0, qU.useEffect)((() => {
-         var UU;
-         ZU > HU.current && !TU && (HU.current = ZU, null === (UU = mU.current) || void 0 === UU || UU.focus())
-       }), [ZU, TU]);
-       const NU = "self" === sU,
-         zU = null !== (oU = null === JU || void 0 === JU ? void 0 : JU.name) && void 0 !== oU ? oU : null,
-         vU = "error" === FU.status ? FU.error : null,
- ... (169 more removed lines; see GitHub link above)
+       findItem(UU) {
+         for (let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0; uU < this.items.length; uU++) {
+           const FU = this.items[uU];
+           if ((null === FU || void 0 === FU ? void 0 : FU.name) === UU) return uU
+         }
+         return null
+       }
+       setItemSlot(UU, uU, FU, tU) {
+         if (this.items[UU] = null, "Air" !== uU) {
+           const aU = this.XW.bloxd.getItemTypeObj(uU);
+           if (aU.stackable || null === FU || (FU = null), aU.stackable && (FU <= 0 || null === FU)) return void this.update(!0);
+           tU = bU(uU, tU), this.items[UU] = {
+             name: uU,
+             amount: FU,
+             typeObj: aU,
+             attributes: tU
+ ... (1 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8759-L8760` → after: `L34952-L35024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR34952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L34952-L35024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L34952-L35024) · [Before (L8759-L8760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8759-L8760)

```diff
-         return ZU(), UU.addEventListener("ended", yU), () => {
-           clearTimeout(oU), UU.removeEventListener("ended", yU)
+         this.update(!0)
+       }
+       getFreeInventoryPosition() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tU.c.length;
+         return this.getFreeSlotBoundIdxs(0, this.items.length - UU)
+       }
+       getNumFreeSlots() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tU.c.length,
+           uU = 0;
+         for (let FU = 0; FU < this.items.length - UU; FU++) null === this.items[FU] && uU++;
+         return uU
+       }
+       getFreeSlotBoundIdxs(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - tU.c.length;
+         for (let FU = UU; FU < Math.min(uU, this.items.length); FU++)
+           if (null === this.items[FU]) return FU;
+ ... (57 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8762-L8791` → after: `L35026-L35032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35026-L35032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35026-L35032) · [Before (L8762-L8791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8762-L8791)

```diff
-       }), [ZU]), (0, hU.jsxs)("div", {
-         className: "StoreSuperRankVideo",
-         children: [(0, hU.jsx)("video", {
-           ref: RU,
-           src: `${Eo.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
-           poster: XZ,
-           muted: !0,
-           playsInline: !0,
-           controls: "playing" === oU,
-           onPlaying: () => {
-             yU("playing")
-           },
-           onError: () => {
-             yU("failed")
-           }
-         }), ("failed" === oU || "loading" === oU) && (0, hU.jsx)("div", {
- ... (14 more removed lines; see GitHub link above)
+         return uU
+       }
+       checkItem(UU) {
+         if (!this.XW.bloxd.Co.metadatas[UU.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${UU.name}`).stack), !1;
+         const uU = this.XW.bloxd.getItemTypeObj(UU.name);
+         return uU.stackable && null === UU.amount ? (console.error(new Error(`Checked stackable item ${UU.name} with null amount`).stack), !1) : uU.stackable || null === UU.amount ? uU.stackable && UU.amount <= 0 ? (console.error(new Error(`Checked stackable item ${UU.name} with  … [truncated]
+       }
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8795-L8871` → after: `L35036-L35041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35036-L35041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35036-L35041) · [Before (L8795-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8795-L8871)

```diff
-       let {
-         tierId: oU,
-         wearer: yU,
-         onBack: qU,
-         cta: RU,
-         recipient: DU,
-         afterCta: kU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, MU.J)(), TU = "hyper" === (0, XU.m)(oU).look;
-       return (0, hU.jsxs)("div", {
-         className: VU()("StoreSuperRankDetail", {
-           StoreHyperRankDetail: TU
-         }),
-         children: [(0, hU.jsxs)("div", {
- ... (61 more removed lines; see GitHub link above)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aU.i;
+       return new qU(UU, vU(uU, (UU => {
+         null === FU || void 0 === FU || FU(UU)
+       })), tU)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8875-L8877` → after: `L35045-L35051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35045-L35051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35045-L35051) · [Before (L8875-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8875-L8877)

```diff
-       return 1 === oU ? UU("store:oneDayLeft") : UU("store:daysLeft", {
-         days: oU
-       })
+       return {
+         GV: UU,
+         selectedItem: null,
+         inventory: null,
+         opWrapper: null,
+         onInventoryUpdate: uU
+       }
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8879-L8900` → after: `L35053-L35146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35053-L35146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35053-L35146) · [Before (L8879-L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8879-L8900)

```diff
- 
-     function yn(UU) {
-       let {
-         daysLeft: oU,
-         totalDays: yU,
-         urgent: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)(), DU = yU > 0 ? Math.min(1, Math.max(.03, oU / yU)) : 1;
-       return (0, hU.jsxs)("div", {
-         className: VU()("StoreSuperRankMeterArea", {
-           StoreSuperRankMeterUrgent: qU
-         }),
-         children: [(0, hU.jsx)("span", {
-           className: "StoreSuperRankDaysLeft",
- ... (6 more removed lines; see GitHub link above)
+   },
+   41540: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => AU
+     });
+     var tU = FU(708),
+       aU = FU(221),
+       gU = FU(41547),
+       pU = FU(721),
+       nU = FU(41336),
+       NU = FU(40125),
+       dU = FU(384);
+     class AU {
+       constructor(UU, uU, FU) {
+         this.callbacks = FU, this.XW = void 0, this.playerInventory = void 0, this.zg = null, this.Jg = null, this.Sg = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.XW = UU, this.playerInventory = uU
+       }
+ ... (78 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8952-L9047` → after: `L35149-L35259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35149-L35259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35149-L35259) · [Before (L8952-L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L8952-L9047)

```diff
-         }), aU && (0, hU.jsx)("div", {
-           className: "StoreGiftRibbon"
-         }), (0, hU.jsxs)("div", {
-           className: "StoreTileContent",
-           children: [ZU && (0, hU.jsx)("span", {
-             className: "StoreChip StoreChipGift",
-             title: GU,
-             children: GU
-           }), (0, hU.jsx)("div", {
-             className: "StoreTileTitle StoreSuperRankTitle",
-             children: (0, hU.jsx)(XU.f, {
-               tierId: (0, EU.k)(FU).id
-             })
-           }), aU && (0, hU.jsx)("div", {
-             className: "StoreTilePitch",
-             children: KU("store:giftPitch", {
- ... (80 more removed lines; see GitHub link above)
+         const WU = this.getFreeSlotBoundIdxs(UU, uU);
+         if (null !== WU) {
+           const UU = pU.amount;
+           return this.setItemAtIdx(WU, {
+             name: pU.name,
+             amount: AU,
+             typeObj: pU.typeObj,
+             attributes: (0, nU.f)(pU.attributes)
+           }), pU.amount -= AU, pU.amount <= 0 && (this.setItemAtIdx(FU, null), pU.amount < 0 && !(this.inCreative && !this.zg && FU >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${AU} ${pU.name} from slot ${FU} that had ${UU} ${p … [truncated]
+             actualMovedAmt: dU,
+             primarySlotIdx: WU
+           }
+         }
+         return this.update(), null === dU ? gU : {
+           actualMovedAmt: dU - AU,
+           primarySlotIdx: oU
+ ... (95 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9049-L9058` → after: `L35261-L35292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35261-L35292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35261-L35292) · [Before (L9049-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9049-L9058)

```diff
-     var pn = yU(4919),
-       mn = yU(4862),
-       Cn = yU(4869);
-     const wn = {
-         common: "StoreCharacterCardCommon",
-         uncommon: "StoreCharacterCardUncommon",
-         rare: "StoreCharacterCardRare",
-         epic: "StoreCharacterCardEpic",
-         legendary: "StoreCharacterCardLegendary",
-         mythic: "StoreCharacterCardMythic"
+   },
+   41780: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => eU,
+       c: () => xU,
+       d: () => KU,
+       g: () => AU,
+       i: () => WU,
+       l: () => oU,
+       n: () => pU
+     });
+     var tU = FU(2358),
+       aU = FU(5185),
+       gU = FU(3516);
+     const pU = 430,
+       nU = .5,
+ ... (16 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9060-L9114` → after: `L35294-L35309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35294-L35309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35294-L35309) · [Before (L9060-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9060-L9114)

```diff
-       Kn = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);
- 
-     function Fn(UU) {
-       var oU;
-       let {
-         tile: yU,
-         design: RU,
-         seasonPass: DU,
-         canGoLive: ZU,
-         live: nU,
-         busy: TU,
-         highlight: PU,
-         onLiveStart: pU,
-         onLiveEnd: mU,
-         onOpen: CU,
-         onAct: wU,
- ... (39 more removed lines; see GitHub link above)
+       eU = {
+         Player: {
+           handler: "Lifeform",
+           meshMetadata: {
+             type: "humanoidMesh",
+             isClientAuth: !0,
+             walkingLegSwingDuration: pU,
+             defaultRotationsPerSecond: .5,
+             childrenNodeParams: [{
+               nodeName: "HeadMesh",
+               softTolerance: AU,
+               hardTolerance: AU,
+               rotationsPerSecond: 1e3
+             }],
+             meshNamesWithVisibleBackFaces: ["HairMesh"],
+             meshNamesWithHairLayer: ["HeadMesh"]
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9116-L9125` → after: `L35311-L35343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35311-L35343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35311-L35343) · [Before (L9116-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9116-L9125)

```diff
-           children: [(0, hU.jsxs)("div", {
-             className: "StoreCharacterStage",
-             children: [(0, hU.jsx)("div", {
-               className: "StoreCharacterHalo"
-             }), (0, hU.jsx)("div", {
-               className: VU()("StoreCharacterFigure", {
-                 StoreCharacterFigureCovered: HU
-               }),
-               style: {
-                 backgroundImage: `url(${(0,AZ.v)(eU)})`
+           armour: LU
+         },
+         Pig: {
+           handler: "Mob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 160,
+             defaultRotationsPerSecond: nU,
+             childrenNodeParams: dU
+           }
+         },
+         Cow: {
+           handler: "Mob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+ ... (17 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9127-L9131` → after: `L35345-L35358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35345-L35358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35345-L35358) · [Before (L9127-L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9127-L9131)

```diff
-             }), nU && void 0 !== rU && (0, hU.jsx)(Pn, {
-               character: rU,
-               drawn: HU,
-               onDrawn: () => {
-                 bU(!0)
+             }
+           }
+         },
+         Horse: {
+           handler: "SaddledMob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 390,
+             defaultRotationsPerSecond: nU,
+             childrenNodeParams: dU,
+             meshGroupsWithDifferentAtlases: {
+               Saddle: {
+                 numTexturesInAtlas: 4
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9133-L9219` → after: `L35360-L35437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35360-L35437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35360-L35437) · [Before (L9133-L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9133-L9219)

```diff
-             })]
-           }), (0, hU.jsx)("div", {
-             className: "StoreCharacterName",
-             children: null !== (oU = sU.displayName) && void 0 !== oU ? oU : eU
-           }), (0, hU.jsxs)("div", {
-             className: "StoreCharacterTierLine",
-             children: [(0, hU.jsx)(pn.d, {
-               tier: GU
-             }), YU && (0, hU.jsxs)("span", {
-               className: "StoreTierLabel StoreCharacterAnimated",
-               children: [(0, hU.jsx)(kU.c, {
-                 name: "film"
-               }), FU("packPerks:badgeAnimated")]
-             }), null !== DU && (0, Vn.D)(DU, eU) && (0, hU.jsx)("span", {
-               className: "StoreTierLabel StoreCharacterInSeasonPass",
-               children: FU("store:inBlockPass", {
- ... (71 more removed lines; see GitHub link above)
+             }
+           }
+         },
+         Camel: {
+           handler: "SaddledMob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 420,
+             defaultRotationsPerSecond: nU,
+             childrenNodeParams: dU,
+             meshGroupsWithDifferentAtlases: {
+               Saddle: {
+                 numTexturesInAtlas: 1
+               }
+             }
+ ... (62 more added lines; see GitHub link above)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9221-L9222` → after: `L35439-L35541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35439-L35541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35439-L35541) · [Before (L9221-L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9221-L9222)

```diff
-           onAct: () => {
-             VU(UU.pack)
+           armour: {
+             atlasTexture: "Gold Watermelon Stag_Armour",
+             numTexturesInAtlas: 1,
+             textureOffsets: {
+               "BackLeftLeg|Armour": 1,
+               "BackRightLeg|Armour": 1,
+               "FrontLeftLeg|Armour": 1,
+               "FrontRightLeg|Armour": 1,
+               "Body|Armour": 0,
+               "Helmet|Armour": 0
+             },
+             isArmourVisibleByDefault: !0
+           }
+         },
+         Gorilla: PU(),
+         Wildcat: {
+ ... (87 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9224-L9228` → after: `L35543-L35795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35543-L35795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35543-L35795) · [Before (L9224-L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9224-L9228)

```diff
-           onNeedRecipient: kU
-         }, UU.pack)))
-       })
-     }
-     var sn = yU(36514);
+           armour: LU
+         },
+         67: {
+           handler: "Mob",
+           meshMetadata: {
+             type: "humanoidMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 400,
+             defaultRotationsPerSecond: nU,
+             childrenNodeParams: [{
+               nodeName: "HeadMesh",
+               softTolerance: NU,
+               hardTolerance: NU
+             }]
+           }
+         },
+ ... (237 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9231-L9240` → after: `L35798-L35813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35798-L35813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35798-L35813) · [Before (L9231-L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9231-L9240)

```diff
-       let {
-         title: oU
-       } = UU;
-       return (0, hU.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, hU.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: oU
-         })
-       })
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 430,
+           defaultRotationsPerSecond: .35,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: AU,
+             hardTolerance: null,
+             rotationsPerSecond: nU
+           }],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9244-L9258` → after: `L35817-L35837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35817-L35837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35817-L35837) · [Before (L9244-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9244-L9258)

```diff
-       let {
-         mountAtOnce: oU,
-         children: yU
-       } = UU;
-       const RU = (0, qU.useRef)(null),
-         [DU, VU] = (0, qU.useState)(oU),
-         kU = (0, sn.e)();
-       return (0, qU.useLayoutEffect)((() => {
-         const UU = RU.current;
-         UU && UU.getBoundingClientRect().top < UU.parentElement.getBoundingClientRect().bottom && VU(!0)
-       }), []), DU || kU ? (0, hU.jsx)(hU.Fragment, {
-         children: yU
-       }) : (0, hU.jsx)("div", {
-         ref: RU
-       })
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 430,
+           defaultRotationsPerSecond: .35,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: (0, tU.p)(60),
+             hardTolerance: null,
+             rotationsPerSecond: nU
+           }, {
+             nodeName: "LowerBody",
+             softTolerance: (0, tU.p)(60),
+             hardTolerance: null,
+ ... (5 more added lines; see GitHub link above)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9262-L9354` → after: `L35841-L35856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35841-L35856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35841-L35856) · [Before (L9262-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9262-L9354)

```diff
-       let {
-         layout: oU,
-         mountAtOnce: yU,
-         bundleGift: RU,
-         superRankTotalDays: DU,
-         busy: VU,
-         highlightItem: kU,
-         onOpen: ZU,
-         onAct: nU,
-         onNeedRecipient: TU,
-         dailyDropTile: PU,
-         dealBanner: pU,
-         rankWearer: mU
-       } = UU;
-       const {
-         t: CU
- ... (77 more removed lines; see GitHub link above)
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 490,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: AU,
+             hardTolerance: null
+           }],
+           meshNamesWithVisibleBackFaces: ["BodyMesh"],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9358-L9378` → after: `L35860-L35875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35860-L35875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35860-L35875) · [Before (L9358-L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9358-L9378)

```diff
-       let {
-         giftName: oU,
-         onChooseRecipient: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return oU ? (0, hU.jsxs)("span", {
-         className: "StoreDetailRecipient",
-         title: qU("store:giftFor", {
-           name: oU
-         }),
-         children: [eZ.e, " ", qU("store:giftFor", {
-           name: oU
-         })]
-       }) : (0, hU.jsxs)("div", {
- ... (5 more removed lines; see GitHub link above)
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 490,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: AU,
+             hardTolerance: null
+           }],
+           meshNamesWithVisibleBackFaces: ["BodyMesh"],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9382-L9386` → after: `L35879-L35897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35879-L35897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35879-L35897) · [Before (L9382-L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9382-L9386)

```diff
-       return (0, EU.e)(Date.now()) ? (0, hU.jsx)(Qn, {
-         ...UU
-       }) : (0, hU.jsx)(Yn, {
-         ...UU
-       })
+       return {
+         handler: "CollaredMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: dU,
+           meshGroupsWithDifferentAtlases: {
+             Collar: {
+               numTexturesInAtlas: "default"
+             }
+           },
+           lifeformTypeForModelOverride: UU,
+           heldItemPositionParams: {
+             itemOffset: [0, -.1, 0]
+ ... (3 more added lines; see GitHub link above)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9390-L9437` → after: `L35901-L35919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35901-L35919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35901-L35919) · [Before (L9390-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9390-L9437)

```diff
-       let {
-         state: oU,
-         wearer: yU,
-         mode: qU,
-         giftName: RU,
-         busy: DU,
-         highlight: VU,
-         purchaseError: kU,
-         onBack: ZU,
-         onChooseRecipient: nU,
-         onAct: TU
-       } = UU;
-       const {
-         t: PU
-       } = (0, MU.J)(), pU = to("gift" !== qU);
-       return (0, hU.jsx)(cZ, {
- ... (32 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: dU,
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

#### 258. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9441-L9488` → after: `L35923-L35938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35923-L35938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35923-L35938) · [Before (L9441-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9441-L9488)

```diff
-       let {
-         state: oU,
-         daysLeft: yU,
-         wearer: RU,
-         mode: DU,
-         giftName: VU,
-         busy: kU,
-         highlight: ZU,
-         purchaseError: nU,
-         onBack: TU,
-         onChooseRecipient: PU,
-         onAct: pU
-       } = UU;
-       const {
-         t: mU
-       } = (0, MU.J)(), CU = Date.now(), wU = "gift" !== DU, KU = wU && "subscribed" === oU, FU = wU && !KU && "pending" !== oU && (0, no.subscriptionsSold)(), [eU, lU] = (0, qU.useState)(!0);
- ... (32 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: dU,
+           lifeformTypeForModelOverride: UU,
+           meshGroupsWithDifferentAtlases: {
+             Saddle: {
+               numTexturesInAtlas: 1
+             }
+           }
+         }
+       }
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9494-L9540` → after: `L35942-L35964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35942-L35964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35942-L35964) · [Before (L9494-L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9494-L9540)

```diff
-       let {
-         state: oU,
-         view: yU,
-         claiming: RU,
-         onOpen: DU
-       } = UU;
-       const {
-         t: kU
-       } = (0, MU.J)(), TU = (0, qU.useRef)(null), PU = "ready" === yU.kind;
-       return (0, Zn.b)(TU, PU), (0, hU.jsxs)("div", {
-         ref: TU,
-         className: VU()("DailyDropTile", {
-           DailyDropTileReady: PU
-         }),
-         children: [PU && (0, hU.jsx)(ZU.e, {
-           top: "0.25rem",
- ... (31 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 390,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: AU,
+             hardTolerance: null
+           }],
+           heldItemPositionParams: {
+             itemOffset: [0, .3, 0]
+           },
+           lifeformTypeForModelOverride: UU,
+ ... (7 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9542-L9544` → after: `L35966-L36570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR35966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L35966-L36570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L35966-L36570) · [Before (L9542-L9544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9542-L9544)

```diff
-     var xn = yU(3444),
-       Nn = yU(2649);
-     const zn = Math.PI / 180;
+   },
+   41784: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => xU
+     });
+     var tU = FU(221),
+       aU = FU(40967);
+     const gU = 1.2,
+       pU = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 2.2,
+ ... (589 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9547-L9569` → after: `L36573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L36573) · [Before (L9547-L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9547-L9569)

```diff
-       return UU / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
-     }
- 
-     function tn(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
-       const qU = (UU / (2 * Math.PI / yU) % yU + yU) % yU;
-       let RU = null,
-         DU = 1 / 0;
-       for (let VU = 0; VU < yU; VU++) {
-         if (!oU[VU]) continue;
-         const UU = Math.abs(VU - qU),
-           kU = Math.min(UU, yU - UU);
-         kU < DU && (RU = VU, DU = kU)
-       }
-       return RU
-     }
- ... (7 more removed lines; see GitHub link above)
+       return KU[UU]
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9571` → after: `L36575-L36598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36575-L36598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L36575-L36598) · [Before (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9571)

```diff
-     const Ln = 32;
+   },
+   40475: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => aU
+     });
+     const tU = [{
+       nodeName: "TorsoNode",
+       children: ["BodyMesh", {
+         nodeName: "Head",
+         collapsesTo: "HeadMesh"
+       }, {
+         nodeName: "LeftArm",
+         collapsesTo: "ArmLeftMesh"
+       }, {
+         nodeName: "RightArm",
+         collapsesTo: "ArmRightMesh"
+ ... (8 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9574-L9587` → after: `L36601-L36602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36601-L36602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L36601-L36602) · [Before (L9574-L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9574-L9587)

```diff
-       if (0 === UU.width || 0 === UU.height) return !0;
-       const oU = document.createElement("canvas");
-       oU.width = Ln, oU.height = Ln;
-       const yU = oU.getContext("2d", {
-         willReadFrequently: !0
-       });
-       if (!yU) return !0;
-       yU.drawImage(UU, 0, 0, Ln, Ln);
-       const {
-         data: qU
-       } = yU.getImageData(0, 0, Ln, Ln);
-       for (let RU = 3; RU < qU.length; RU += 4)
-         if (qU[RU] > 0) return !1;
-       return !0
+       var uU;
+       return null !== (uU = pU[UU]) && void 0 !== uU ? uU : null
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9591-L9630` → after: `L36657-L36659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36657-L36659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L36657-L36659) · [Before (L9591-L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9591-L9630)

```diff
-       UU.width = 0, UU.height = 0
-     }
- 
-     function jn() {
-       return "hidden" === document.visibilityState
-     }
-     async function Sn(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
-       for (;;) {
-         await (jn() ? new Promise((UU => {
-           const oU = () => {
-             jn() || (document.removeEventListener("visibilitychange", oU), UU())
-           };
-           document.addEventListener("visibilitychange", oU)
-         })) : Promise.resolve());
-         const yU = Math.min(oU(), 1e3);
- ... (24 more removed lines; see GitHub link above)
+       const uU = {};
+       for (const FU of UU) NU(FU, uU);
+       return uU
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9634-L9635` → after: `L36663-L36668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36663-L36668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L36663-L36668) · [Before (L9634-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9634-L9635)

```diff
-       let {
-         cosmetics: oU
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       if ("string" === typeof UU) return;
+       const {
+         nodeName: FU,
+         collapsesTo: tU,
+         children: aU
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9637-L9642` → after: `L36670-L36671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36670-L36671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L36670-L36671) · [Before (L9637-L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9637-L9642)

```diff
-       return (0, hU.jsx)("div", {
-         className: "DailyDropRevealHead",
-         children: (0, hU.jsx)(bZ.b, {
-           cosmetics: oU
-         })
-       })
+       if (tU && (uU[FU] = tU), aU)
+         for (const gU of aU) NU(gU, uU)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9644-L9684` → after: `L36673-L37376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR36673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L36673-L37376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L36673-L37376) · [Before (L9644-L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9644-L9684)

```diff
- 
-     function Xn(UU) {
-       let {
-         worn: oU,
-         hR: yU,
-         PR: RU,
-         prompting: DU,
-         className: ZU
-       } = UU;
-       const {
-         t: nU
-       } = (0, MU.J)(), TU = (0, qU.useRef)(null), [PU, pU] = (0, qU.useState)(null), [mU, CU] = (0, qU.useState)(!1), [wU, KU] = (0, qU.useState)(!1), FU = (0, qU.useRef)([]), eU = (0, qU.useRef)(null), lU = (0, qU.useRef)(0), sU = (0, qU.useRef)(null), rU = (0, qU.useRef)(!0), a … [truncated]
-         const UU = eU.current,
-           oU = FU.current,
-           yU = tn(lU.current, oU),
-           qU = null === yU ? null : oU[yU],
- ... (25 more removed lines; see GitHub link above)
+   },
+   41777: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => aU
+     });
+     const tU = {
+       Pig: {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         }
+       },
+       Cow: {
+         default: {
+           atlasIdx1: 0,
+ ... (688 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9811-L9870` → after: `L37379-L37383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37379-L37383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37379-L37383) · [Before (L9811-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9811-L9870)

```diff
-       Wn = {
-         opening: 900,
-         shrinking: 700
-       };
- 
-     function cn(UU) {
-       let {
-         drop: oU,
-         onClose: yU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)(), {
-         userContext: DU
-       } = (0, KU.c)(), {
-         state: ZU,
- ... (44 more removed lines; see GitHub link above)
+       "Lil Knight": {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9872-L10073` → after: `L37385-L37453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37385-L37453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37385-L37453) · [Before (L9872-L10073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L9872-L10073)

```diff
-       }), [PU]);
-       const AU = RU(`dailyDrop:kind_${CU.hR}`),
-         HU = ZU && RU("dailyDrop:collected", {
-           count: ZU.collected.length,
-           total: ZU.total
-         }),
-         bU = "revealed" === PU || "shrinking" === PU,
-         xU = "equip" !== PU && "remind" !== PU;
-       return (0, hU.jsx)(lV.e, {
-         className: "DailyDropRevealScreen",
-         close: "remind" === PU ? () => {
-           QU(!1)
-         } : yU,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         children: (0, hU.jsxs)("div", {
- ... (186 more removed lines; see GitHub link above)
+       },
+       "Glass Gremlin": {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         }
+       },
+       "Glass Bro": {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         }
+       },
+       "Lord Vulcan": {
+ ... (53 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10093` → after: `L37456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37456) · [Before (L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10093)

```diff
-     }
+     };
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10095-L10108` → after: `L37458-L37459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37458-L37459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37458-L37459) · [Before (L10095-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10095-L10108)

```diff
-     function UT(UU) {
-       let {
-         show: oU
-       } = UU;
-       const yU = fn(oU, oU);
-       return (0, zo.H)(oU && yU.shown, (0, zo.K)(), (UU => {
-         (0, Yy.q)("daily_drop.store_only_open", UU)
-       })), oU && yU.shown ? (0, hU.jsxs)("div", {
-         className: "Store StoreDailyDropOnly",
-         children: [yU.claimFailed, yU.tile && (0, hU.jsx)("div", {
-           className: "StoreDailyDropOnlyTile",
-           children: yU.tile
-         }), yU.reveal]
-       }) : null
+     function aU(UU, uU) {
+       return tU[UU][uU]
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10110-L10113` → after: `L37461-L37478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37461-L37478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37461-L37478) · [Before (L10110-L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10110-L10113)

```diff
-     var oT = yU(4003),
-       yT = yU(4786),
-       qT = yU(36516),
-       RT = yU(36523);
+   },
+   41480: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     const tU = ["head", "body", "shoes", "legs", "eyebrows", "eyes", "skin"]
+   },
+   40984: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => NU,
+       h: () => wU,
+       i: () => MU
+     });
+     var tU = FU(221),
+       aU = FU(11314),
+       gU = FU(11335),
+ ... (2 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10115-L10164` → after: `L37480-L37539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37480-L37539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37480-L37539) · [Before (L10115-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10115-L10164)

```diff
-     function DT(UU) {
-       let {
-         view: oU,
-         highlight: yU,
-         scrollSignal: RU,
-         onScrolledIntoView: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, MU.J)(), {
-         purchaseUnderWay: kU,
-         notice: ZU,
-         needsLogin: nU,
-         buyPack: TU
-       } = (0, RT.c)("banner");
-       (0, oT.S)(oU.arm, "banner");
- ... (34 more removed lines; see GitHub link above)
+     function NU(UU, uU) {
+       const FU = [0, 0, 0];
+       return (0, pU.f)((tU => {
+         const aU = uU(),
+           gU = UU();
+         return tU === gU.Gy.I6(gU.pY) ? function(UU, uU) {
+           const FU = RU(UU, uU);
+           for (let tU = 0; tU < FU.length; tU++) {
+             const uU = FU[tU];
+             if (!UU.nUU(uU[0], uU[1], uU[2])) return !0
+           }
+           return !1
+         }(aU, tU) : (FU[0] = Math.floor((tU.ZW.base[0] + tU.ZW.max[0]) / 2), FU[1] = Math.floor(tU.ZW.base[1]), FU[2] = Math.floor((tU.ZW.base[2] + tU.ZW.max[2]) / 2), aU.TUU(FU, FU), !aU.nUU(FU[0], FU[1], FU[2]))
+       }), "client")
+     }
+     const dU = .05,
+ ... (44 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10167-L10195` → after: `L37542-L37543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37542-L37543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37542-L37543) · [Before (L10167-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10167-L10195)

```diff
-       let {
-         wallet: oU,
-         close: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return (0, hU.jsxs)("div", {
-         className: "NewPlayerDealGiftNotice",
-         children: [(0, hU.jsxs)("div", {
-           className: "NewPlayerDealGiftNoticeRows",
-           children: [(0, hU.jsx)("span", {
-             children: qU("newPlayerDeal:giftable")
-           }), (0, hU.jsx)(VT.c, {
-             amount: (0, qo.c)(oU)
-           }), (0, hU.jsx)("span", {
- ... (13 more removed lines; see GitHub link above)
+       const uU = JU[UU];
+       return 1 === uU || 2 === uU ? 1 === uU : "trapdoor" === aU.j[UU].model
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10199-L10206` → after: `L37547-L37556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37547-L37556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37547-L37556) · [Before (L10199-L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10199-L10206)

```diff
-       yo.NotificationProvider.showCustomPopup({
-         body: oU => (0, hU.jsx)(MT, {
-           wallet: UU,
-           close: oU
-         }),
-         middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
-         disableExitButton: !0
-       })
+       const uU = UU.Co;
+       hU = uU;
+       const FU = PU.length;
+       EU = new Uint8Array(FU), yU = new Int32Array(FU), cU = new Int8Array(FU), zU = new Uint8Array(FU);
+       for (let tU = 0; tU < FU; tU++) {
+         if (0 !== tU && void 0 === uU.metadatas[tU]) continue;
+         const FU = UU.getMetaInfo(tU),
+           aU = null === FU || void 0 === FU ? void 0 : FU.rot;
+         FU && Number.isInteger(FU.rootId) && !(Math.abs(FU.rootId) > 2147483647) && (null == aU || Number.isInteger(aU) && aU >= 0 && aU <= 127) && (EU[tU] = 1, yU[tU] = FU.rootId, cU[tU] = null !== aU && void 0 !== aU ? aU : 0, zU[tU] = FU.open ? 1 : 0)
+       }
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10208-L10211` → after: `L37558-L37575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37558-L37575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37558-L37575) · [Before (L10208-L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10208-L10211)

```diff
-     const nT = {
-       kind: "board"
-     };
-     let TT = !1;
+     const jU = [!1, !1, !1],
+       QU = [0, 0, 0],
+       rU = [0, 0, 0],
+       IU = [0, 0, 0],
+       kU = [0, 0, 0],
+       BU = {
+         onLadder: !1,
+         goingUpLadderOnAxis: rU,
+         currentCeilingClimbable: 0,
+         collidingOnAxis: jU,
+         bounceOnAxisIds: QU,
+         inCobweb: !1,
+         inFluid: !1,
+         inJumpPad: !1,
+         jumpPadLaunchVelocity: 0,
+         onConveyor: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10213-L10338` → after: `L37577-L37617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37577-L37617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37577-L37617) · [Before (L10213-L10338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10213-L10338)

```diff
-     function hT(UU) {
-       return "found" === UU.status || "error" === UU.status && "store:giftRecipientLookupFailed" === UU.error ? UU.name : null
-     }(0, zo.x)(Go.prefetchBillingOfferings);
-     const PT = (0, qU.memo)((function(UU) {
-       var oU;
-       let {
-         show: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, MU.J)(), {
-         userContext: kU
-       } = (0, KU.c)(), ZU = (0, no.usePurchasesAllowed)(), nU = kU !== xU.NULL_USER_CONTEXT, TU = aZ(kU, RU), [PU, pU] = (0, eU.c)(), {
-         page: mU,
-         urlMode: CU,
-         goTo: wU
- ... (110 more removed lines; see GitHub link above)
+     function MU(UU, uU, FU) {
+       UU.Co !== hU && ZU(UU);
+       const aU = UU.XW.Gy.sUU(uU).TtU,
+         gU = UU.getPlayerReader(uU),
+         pU = RU(UU, FU, AU, dU),
+         nU = UU.TUU(aU, IU),
+         NU = nU[0],
+         oU = nU[1],
+         WU = nU[2],
+         KU = oU + tU.e.Eb,
+         xU = .5 * (FU.ZW.max[0] - FU.ZW.base[0]),
+         LU = 1e-4,
+         qU = xU - LU,
+         JU = xU + .25,
+         MU = xU + AU;
+       let XU = 0,
+ ... (25 more added lines; see GitHub link above)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10340-L10512` → after: `L37619-L37624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37619-L37624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37619-L37624) · [Before (L10340-L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10340-L10512)

```diff
-       }), [bU]);
-       const iU = kU.superRankInfo,
-         fU = kU.getOwnedCosmeticPacks(),
-         Uo = (0, eZ.o)(TU.query),
-         oo = (0, eZ.f)({
-           mode: Uo,
-           playerKnown: nU,
-           superRankInfo: iU,
-           soldTierId: (0, XU.t)(Date.now()).product.tierId,
-           now: Date.now(),
-           ownedPacks: fU,
-           packs: PZ.p,
-           recipient: TU.recipient
-         }),
-         yo = kU.isLoggedIn();
-       (0, qU.useEffect)((() => {
- ... (157 more removed lines; see GitHub link above)
+         if (hU & GU.jumpPad) {
+           YU = !0;
+           const UU = oU - AU;
+           if (UU >= 0 && UU < bU) {
+             const UU = eU[vU];
+             UU > VU && (VU = UU)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10514-L10604` → after: `L37626-L37655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37626-L37655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37626-L37655) · [Before (L10514-L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10514-L10604)

```diff
-         })
-       }) : (0, hU.jsxs)("div", {
-         ref: IU,
-         className: ro,
-         onScroll: UU => {
-           jU.current = UU.currentTarget.scrollTop
-         },
-         children: [(0, hU.jsx)("div", {
-           className: "StoreTopRow",
-           children: (0, hU.jsx)(tZ, {
-             selfName: nU ? kU.getPlayerName() : "",
-             giftRecipient: TU,
-             suggestionsVersion: null !== (oU = null === bU || void 0 === bU ? void 0 : bU.seq) && void 0 !== oU ? oU : 0,
-             pulseSignal: OU,
-             disabled: wo || !nU
-           })
- ... (75 more removed lines; see GitHub link above)
+         }
+         if (hU & GU.conveyor && !Uu) {
+           Math.abs(oU - (AU + iU[vU])) < sU && !(NU - qU > dU + 1 || NU + qU < dU || WU - qU > CU + 1 || WU + qU < CU) && (DU = vU, Uu = Math.floor(NU) === dU && Math.floor(WU) === CU)
+         }
+         if (ZU) {
+           let uU, tU, aU;
+           if (1 === EU[vU]) uU = yU[vU], tU = cU[vU], aU = 1 === zU[vU];
+           else {
+             const FU = UU.getMetaInfo(vU);
+             uU = FU.rootId, tU = FU.rot, aU = !!FU.open
+           }
+           const gU = PU[uU];
+           if (hU & GU.ceilingClimbable || gU & GU.ceilingClimbable) {
+             const UU = Math.abs(NU - (dU + .5)),
+               FU = Math.abs(oU - (AU + .5)),
+               tU = Math.abs(WU - (CU + .5));
+ ... (14 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10606-L10610` → after: `L37657-L37663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37657-L37663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37657-L37663) · [Before (L10606-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10606-L10610)

```diff
-     function NT(UU) {
-       let {
-         show: oU
-       } = UU;
-       return oU ? (0, hU.jsx)(zT, {}) : null
+     function RU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const aU = uU.ZW.base,
+         gU = uU.ZW.max,
+         pU = XU;
+       return pU[0] = aU[0] - FU, pU[1] = aU[1] - tU, pU[2] = aU[2] - FU, pU[3] = gU[0] + FU, pU[4] = gU[1] + tU, pU[5] = gU[2] + FU, HU(UU.XW, pU)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10613-L10862` → after: `L37670-L37692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37670-L37692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37670-L37692) · [Before (L10613-L10862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10613-L10862)

```diff
-     function zT() {
-       const {
-         t: UU
-       } = (0, MU.J)(), {
-         followsLeader: oU
-       } = (0, KT.f)(), {
-         loading: yU,
-         friends: RU,
-         requests: DU,
-         invites: ZU,
-         sameNetwork: TU
-       } = (0, ro.m)(), {
-         userContext: PU
-       } = (0, KU.c)(), {
-         hideSocialLocationFrom: pU
-       } = (0, YU.q)(["hideSocialLocationFrom"]), mU = xT.j && (0, go.o)(pU), [CU, wU] = (0, qU.useState)(bT.l);
- ... (234 more removed lines; see GitHub link above)
+     function HU(UU, uU) {
+       const FU = UU.aK;
+       let tU = 0;
+       const aU = uu(uU),
+         gU = FU[0],
+         pU = FU[1],
+         nU = FU[2],
+         NU = Math.floor(uU[1] + pU),
+         dU = Math.floor(uU[4] + pU),
+         AU = Math.floor(uU[1] + .5 * (uU[4] - uU[1]) + pU),
+         oU = AU !== NU && AU !== dU;
+       for (let WU = 0; WU < 4; WU++) {
+         const UU = aU[WU],
+           uU = UU[0],
+           FU = UU[1],
+           pU = fU[WU],
+ ... (7 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10864-L10870` → after: `L37694-L37746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37694-L37746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37694-L37746) · [Before (L10864-L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10864-L10870)

```diff
-     var vT = yU(3953),
-       tT = yU(5549),
-       gT = yU(5495),
-       LT = yU(36526),
-       IT = yU(1429),
-       BT = yU(4338),
-       jT = yU(5497);
+     const mU = [];
+ 
+     function wU(UU, uU, FU) {
+       const tU = FU ? [] : mU;
+       return function(UU, uU, FU, tU) {
+         var aU;
+         const gU = UU.Gy.sUU(uU),
+           pU = UU.Gy.I6(uU);
+         if (!pU || pU.resting[1] >= 0) return tU && (tU.length = 0), FU ? [] : (VU.length = 0, VU);
+         const nU = gU.vgU,
+           NU = null !== (aU = gU.aK) && void 0 !== aU ? aU : UU.aK,
+           dU = FU ? [] : VU;
+         let AU = 0;
+         const oU = uu(nU);
+         for (let xU = 0; xU < 4; xU++) {
+           const uU = FU ? [] : YU[xU],
+ ... (37 more added lines; see GitHub link above)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10873-L10891` → after: `L37749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37749) · [Before (L10873-L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10873-L10891)

```diff
-       let {
-         count: oU,
-         claiming: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return 0 === oU ? null : (0, hU.jsx)(nU.l, {
-         className: "SeasonPassClaimAllButton",
-         loading: yU,
-         onClick: () => {
-           gT.d.claimAll().catch((UU => {
-             console.error("Failed to claim all season pass rewards", UU)
-           }))
-         },
-         children: qU("seasonPass:claimAll", {
- ... (3 more removed lines; see GitHub link above)
+       return Uu[0][0] = UU[3], Uu[0][1] = UU[2], Uu[1][0] = UU[0], Uu[1][1] = UU[2], Uu[2][0] = UU[3], Uu[2][1] = UU[5], Uu[3][0] = UU[0], Uu[3][1] = UU[5], Uu
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10895-L11005` → after: `L37774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37774) · [Before (L10895-L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L10895-L11005)

```diff
-       let {
-         view: oU,
-         claiming: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)(), {
-         userContext: RU
-       } = (0, KU.c)(), {
-         config: DU,
-         state: VU,
-         tier: ZU,
-         xpIntoTier: nU,
-         xpForNextTier: TU
-       } = oU, PU = Date.now(), pU = (0, jT.j)(oU, PU), mU = ZU >= DU.tierCount, CU = pU && !mU && TU > 0, wU = TU > 0 && !mU ? Math.min(100, nU / TU * 100) : 100, FU = null !== oU.xpBoost && oU.xpBoost.endsAtMs > PU ? oU.xpBoost : null;
-       return (0, hU.jsxs)("header", {
- ... (95 more removed lines; see GitHub link above)
+       return Math.floor(UU).toLocaleString("en-US")
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11007-L11015` → after: `L37776-L37782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37776-L37782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37776-L37782) · [Before (L11007-L11015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11007-L11015)

```diff
-     var uT = yU(5551),
-       XT = yU(4292),
-       ET = yU(4361),
-       WT = yU(5414),
-       cT = yU(4900),
-       iT = yU(4904),
-       fT = yU(36534),
-       Uh = yU(36540),
-       oh = yU(36546);
+     const gU = 2e3,
+       pU = .005,
+       nU = .001,
+       NU = 2,
+       dU = "Fluid Tank",
+       AU = "Coolant Mixer",
+       oU = 144;
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11018-L11041` → after: `L37785-L37796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37785-L37796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37785-L37796) · [Before (L11018-L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11018-L11041)

```diff
-       let {
-         reward: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)(), {
-         userContext: qU
-       } = (0, KU.c)(), RU = (0, wU.c)(), DU = qU.getOwnedCosmeticPacks(), VU = (0, Vn.v)(oU);
-       if ("cosmetic" !== oU.kind || null === oU.pack || !DU.includes(oU.pack) || null === VU) return null;
-       if (0 === Object.keys(VU.cosmetics).length) return null;
-       const ZU = (0, oh.f)(qU.dailyDrop, DU),
-         TU = (0, Uh.j)(VU.cosmetics, qU.getPlayerCosmetics(), DU, ((UU, oU) => (0, oh.j)(ZU, UU, oU))),
-         PU = 0 === TU.length;
-       return (0, hU.jsxs)(nU.e, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: PU,
- ... (8 more removed lines; see GitHub link above)
+       const uU = UU.split("|")[0];
+       return (0, tU.j)(uU) ? uU === tU.c ? "cryo" : "water" : null
+     }
+     const KU = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       xU = 63;
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11043-L11070` → after: `L37798-L37816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37798-L37816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37798-L37816) · [Before (L11043-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11043-L11070)

```diff
-     function qh(UU, oU, yU, qU) {
-       const RU = (0, hU.jsxs)(hU.Fragment, {
-         children: [(0, hU.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, hU.jsx)(uT.b, {
-             reward: oU
-           })
-         }), (0, hU.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, hU.jsx)("b", {
-             children: UU("seasonPass:skipCardTitle", {
-               tier: yU
-             })
-           }), (0, hU.jsx)("span", {
-             children: UU("seasonPass:skipCardDetail", {
-               reward: (0, Vn.n)(oU, UU)
- ... (12 more removed lines; see GitHub link above)
+     function LU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const FU = uU ? function(UU, uU, FU) {
+         const tU = KU.findIndex((tU => {
+           let [aU, gU, pU] = tU;
+           return aU === UU && gU === uU && pU === FU
+         }));
+         return tU < 0 ? 0 : 1 << tU
+       }(uU[0], uU[1], uU[2]) : 0;
+       return "maker" === UU ? {
+         kind: UU,
+         faces: FU
+       } : "user" === UU ? {
+         kind: UU,
+         faces: xU & ~FU
+       } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11074-L11156` → after: `L37820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37820) · [Before (L11074-L11156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11074-L11156)

```diff
-       let {
-         reward: oU,
-         rewardKey: yU,
-         tileState: RU,
-         claiming: DU,
-         hasHyperRank: VU,
-         skipPrice: ZU,
-         confirmedSkipPrice: TU,
-         onClaim: PU,
-         closePreview: pU,
-         reopenPreview: mU
-       } = UU;
-       const {
-         t: CU
-       } = (0, MU.J)(), wU = (0, no.usePurchasesAllowed)(), [KU, FU] = (0, qU.useState)(!1), [eU, lU] = (0, qU.useState)(null), sU = (0, qU.useRef)(!1), rU = (0, qU.useRef)(!0), {
-         tier: aU
- ... (67 more removed lines; see GitHub link above)
+       return "pipe" === UU || "tank" === UU || "maker" === UU
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11158` → after: `L37822-L37879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37822-L37879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37822-L37879) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11158)

```diff
-     let Vh = null;
+ 
+     function bU(UU, uU, FU) {
+       return 0 !== (UU.faces & 1 << FU) && 0 !== (uU.faces & 1 << (1 ^ FU)) && (eU(UU.kind) || eU(uU.kind))
+     }
+     const qU = (UU, uU, FU, tU) => ({
+         input: UU,
+         inputAmount: tU,
+         output: uU,
+         outputAmount: FU
+       }),
+       CU = {
+         Condenser: {
+           kind: "Condenser",
+           opMs: 2e3,
+           inputSlot: null,
+           fuelSlot: null,
+ ... (42 more added lines; see GitHub link above)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11161-L11171` → after: `L37882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37882) · [Before (L11161-L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11161-L11171)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const qU = yo.NotificationProvider.showCustomPopup({
-         body: (0, hU.jsx)(nh, {
-           reward: UU,
-           rewardKey: oU,
-           confirmedSkipPrice: yU
-         })
-       });
-       Vh = qU, qU.getResult().finally((() => {
-         Vh === qU && (Vh = null)
-       }))
+       return 1e3 * (null !== uU && void 0 !== uU ? uU : 0) / UU.opMs
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11174-L11176` → after: `L37885-L37888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37885-L37888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37885-L37888) · [Before (L11174-L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11174-L11176)

```diff
-     function Mh() {
-       var UU;
-       null === (UU = Vh) || void 0 === UU || UU.tearDownNotification()
+     function iU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const FU = vU(CU["Coolant Mixer"], oU) * uU;
+       return UU <= 0 ? 0 : Math.ceil(UU / FU - 1e-9)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11179-L11268` → after: `L37898-L38054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR37898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L37898-L38054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L37898-L38054) · [Before (L11179-L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11179-L11268)

```diff
-       claimed: "check",
-       claimable: "gift",
-       needsHyper: "lock",
-       locked: "lock"
-     };
- 
-     function nh(UU) {
-       var oU;
-       let {
-         reward: yU,
-         rewardKey: qU,
-         confirmedSkipPrice: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, MU.J)(), {
- ... (74 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (141 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11271-L11287` → after: `L38064-L38080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38064-L38080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38064-L38080) · [Before (L11271-L11287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11271-L11287)

```diff
-     function Th(UU, oU, yU, qU) {
-       let {
-         tier: RU,
-         track: DU
-       } = yU;
-       const VU = "hyper" === DU && !oU.state.hasHyperRank;
-       switch (qU) {
-         case "claimed":
-           return UU("seasonPass:claimed");
-         case "claimable":
-           return UU("seasonPass:previewClaimable");
-         case "needsHyper":
-           return UU("seasonPass:previewNeedsHyper");
-         default:
-           return (0, jT.j)(oU) ? UU(VU ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
-             tier: RU
- ... (1 more removed lines; see GitHub link above)
+     function aU(UU, uU) {
+       const FU = {
+           rock: "stone",
+           wood: "wood",
+           granule: "gravel",
+           cuttable: "grass",
+           none1: "glass",
+           none2: "sand",
+           none3: "snow",
+           none4: "cloth"
+         },
+         aU = tU.j[UU].soundType,
+         gU = uU ? "break" : "place";
+       if (void 0 !== (null === aU || void 0 === aU ? void 0 : aU[gU])) return aU[gU];
+       {
+         const aU = tU.j[UU].harvestType;
+ ... (1 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11290-L11320` → after: `L38083-L38145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38083-L38145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38083-L38145) · [Before (L11290-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11290-L11320)

```diff
- 
-     function hh(UU) {
-       let {
-         reward: oU
-       } = UU;
-       const {
-         userContext: yU
-       } = (0, KU.c)(), RU = (0, qU.useRef)(null), {
-         previewEmote: DU,
-         playEmote: VU
-       } = (0, iT.d)(), kU = (0, qU.useMemo)((() => (0, Vn.v)(oU)), [oU]), MU = kU.emote;
-       return (0, hU.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, hU.jsx)(qU.Suspense, {
-           fallback: (0, hU.jsx)(JU.b, {}),
-           children: (0, hU.jsx)(hn.e, {
- ... (15 more removed lines; see GitHub link above)
+     const gU = {
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
+     }
+   },
+   40868: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU,
+       d: () => aU,
+       f: () => NU,
+       i: () => nU,
+       m: () => pU,
+       n: () => gU
+ ... (47 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11323-L11354` → after: `L38148-L38153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38148-L38153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38148-L38153) · [Before (L11323-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11323-L11354)

```diff
-     function Ph(UU) {
-       let {
-         waitingCount: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)();
-       return (0, no.usePurchasesAllowed)(), (0, Zo.j)(), (0, Sk.m)() ? (0, hU.jsxs)("div", {
-         className: "SeasonPassHyperUpsell",
-         children: [oU > 0 && (0, hU.jsx)("span", {
-           className: "SeasonPassHyperUpsellText",
-           children: 1 === oU ? yU("seasonPass:hyperRewardWaiting") : yU("seasonPass:hyperRewardsWaiting", {
-             count: oU
-           })
-         }), (0, hU.jsxs)("span", {
-           className: "SeasonPassHyperUpsellButtonWrapper",
- ... (16 more removed lines; see GitHub link above)
+     function pU(UU, uU) {
+       return {
+         still: nU(UU),
+         timeless: NU(UU),
+         standsAfterSeconds: dU(UU, uU)
+       }
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11358-L11408` → after: `L38157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38157) · [Before (L11358-L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11358-L11408)

```diff
-       let {
-         view: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)(), {
-         config: RU,
-         state: DU
-       } = oU, VU = RU.tierCount, kU = (0, jT.j)(oU) ? (0, ET.f)(RU, DU.xp, VU) : null, [ZU, TU] = (0, qU.useState)(null), PU = (0, qU.useRef)(!0);
-       if ((0, qU.useEffect)((() => (PU.current = !0, () => {
-           PU.current = !1
-         })), []), null === kU && null === ZU) return null;
-       return (0, hU.jsx)("div", {
-         className: "SeasonPassTrackUnlockAll",
-         children: (0, hU.jsx)(FT.h, {
-           tooltipInner: (0, hU.jsx)("div", {
- ... (35 more removed lines; see GitHub link above)
+       return 0 === UU.startDelaySeconds && null === UU.animTimeUpdate && null !== WU(UU.blendWeight) && UU.bones.every((UU => oU(UU.rotation) && oU(UU.position) && oU(UU.scale)))
```
